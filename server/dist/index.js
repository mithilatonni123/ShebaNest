import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { PrismaClient, Role, BookingStatus } from '@prisma/client';
import { z, ZodError } from 'zod';
const app = express();
const db = new PrismaClient();
const origin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
const secret = process.env.JWT_SECRET;
if (!secret || secret.length < 32)
    throw new Error('JWT_SECRET must be set to a random value of at least 32 characters');
app.use(helmet());
app.use(cors({ origin, credentials: true }));
app.use(express.json({ limit: '100kb' }));
app.use(cookieParser());
const cookieName = 'shebanest_auth';
const cookieOptions = { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/' };
// Browser requests that change data must come from the configured frontend origin.
app.use((req, res, next) => { if (!['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
    const o = req.headers.origin;
    if (o && o !== origin) {
        res.status(403).json({ error: 'Invalid origin' });
        return;
    }
} next(); });
function auth(req, res, next) {
    try {
        const token = req.cookies?.[cookieName];
        if (!token) {
            res.status(401).json({ error: 'Please sign in' });
            return;
        }
        const decoded = jwt.verify(token, secret);
        if (typeof decoded.sub !== 'string' || !['CUSTOMER', 'PROVIDER', 'ADMIN'].includes(decoded.role)) {
            throw Error('Invalid token');
        }
        req.auth = { id: decoded.sub, role: decoded.role };
        next();
    }
    catch {
        res.status(401).json({ error: 'Session expired. Please sign in again.' });
    }
}
function permit(...roles) { return (req, res, next) => { if (!req.auth || !roles.includes(req.auth.role)) {
    res.status(403).json({ error: 'Access denied' });
    return;
} next(); }; }
function issue(res, user) { const token = jwt.sign({ role: user.role }, secret, { subject: user.id, expiresIn: '7d' }); res.cookie(cookieName, token, { ...cookieOptions, maxAge: 7 * 24 * 3600 * 1000 }); }
const safeUser = { id: true, name: true, email: true, role: true };
const credentials = z.object({ email: z.string().email().max(200), password: z.string().min(8).max(128) });
const register = credentials.extend({ name: z.string().trim().min(2).max(100) });
const asyncRoute = (fn) => (req, res, next) => { Promise.resolve(fn(req, res)).catch(next); };
app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.post('/api/auth/register', asyncRoute(async (req, res) => {
    const data = register.parse(req.body);
    const email = data.email.toLowerCase();
    if (await db.user.findUnique({ where: { email } })) {
        res.status(409).json({ error: 'Email already registered' });
        return;
    }
    const user = await db.user.create({ data: { name: data.name, email, passwordHash: await bcrypt.hash(data.password, 12) }, select: safeUser });
    issue(res, user);
    res.status(201).json({ user });
}));
app.post('/api/auth/login', asyncRoute(async (req, res) => { const data = credentials.parse(req.body); const user = await db.user.findUnique({ where: { email: data.email.toLowerCase() } }); if (!user || !(await bcrypt.compare(data.password, user.passwordHash))) {
    res.status(401).json({ error: 'Invalid email or password' });
    return;
} issue(res, user); res.json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } }); }));
app.post('/api/auth/logout', (_req, res) => { res.clearCookie(cookieName, cookieOptions); res.json({ ok: true }); });
app.get('/api/auth/me', auth, asyncRoute(async (req, res) => { const user = await db.user.findUnique({ where: { id: req.auth.id }, select: safeUser }); if (!user) {
    res.status(401).json({ error: 'User not found' });
    return;
} res.json({ user }); }));
app.get('/api/services', asyncRoute(async (req, res) => { const search = typeof req.query.search === 'string' ? req.query.search.slice(0, 100) : ''; const services = await db.service.findMany({ where: { active: true, OR: [{ title: { contains: search, mode: 'insensitive' } }, { category: { contains: search, mode: 'insensitive' } }] }, orderBy: { createdAt: 'asc' } }); res.json({ services }); }));
const bookingSchema = z.object({ serviceId: z.string().min(1), address: z.string().trim().min(10).max(350), notes: z.string().max(1000).default(''), scheduledAt: z.string().datetime() });
app.post('/api/bookings', auth, permit(Role.CUSTOMER), asyncRoute(async (req, res) => {
    const data = bookingSchema.parse(req.body);
    const date = new Date(data.scheduledAt);
    if (date <= new Date()) {
        res.status(400).json({ error: 'Choose a future appointment' });
        return;
    }
    const service = await db.service.findFirst({ where: { id: data.serviceId, active: true } });
    if (!service) {
        res.status(404).json({ error: 'Service unavailable' });
        return;
    }
    const booking = await db.booking.create({ data: { customerId: req.auth.id, serviceId: service.id, address: data.address, notes: data.notes, scheduledAt: date, quotedPrice: service.price }, include: { service: true } });
    res.status(201).json({ booking });
}));
app.get('/api/bookings', auth, asyncRoute(async (req, res) => {
    const user = req.auth;
    const where = user.role === 'CUSTOMER' ? { customerId: user.id } : user.role === 'PROVIDER' ? { OR: [{ providerId: user.id }, { providerId: null, status: BookingStatus.PENDING }] } : {};
    const bookings = await db.booking.findMany({ where, include: { service: true, customer: { select: safeUser }, provider: { select: safeUser } }, orderBy: { createdAt: 'desc' }, take: 200 });
    res.json({ bookings });
}));
app.patch('/api/bookings/:id/status', auth, asyncRoute(async (req, res) => {
    const data = z.object({ status: z.nativeEnum(BookingStatus) }).parse(req.body);
    const booking = await db.booking.findUnique({ where: { id: req.params.id } });
    if (!booking) {
        res.status(404).json({ error: 'Booking not found' });
        return;
    }
    const user = req.auth;
    let update = { status: data.status };
    if (user.role === 'CUSTOMER') {
        if (booking.customerId !== user.id || !['PENDING', 'ACCEPTED'].includes(booking.status) || data.status !== 'CANCELLED') {
            res.status(403).json({ error: 'Cannot cancel this booking' });
            return;
        }
    }
    else if (user.role === 'PROVIDER') {
        if (data.status === 'ACCEPTED' && booking.status === 'PENDING' && !booking.providerId) {
            update.providerId = user.id;
        }
        else if (booking.providerId === user.id && ((booking.status === 'ACCEPTED' && data.status === 'IN_PROGRESS') || (booking.status === 'IN_PROGRESS' && data.status === 'COMPLETED'))) { }
        else {
            res.status(403).json({ error: 'Invalid provider transition' });
            return;
        }
    }
    else if (user.role === 'ADMIN') {
        if (data.status !== 'CANCELLED' || booking.status === 'COMPLETED') {
            res.status(400).json({ error: 'Admin may only cancel unfinished bookings' });
            return;
        }
    }
    // Optimistic condition prevents two providers from accepting the same job.
    const result = await db.booking.updateMany({ where: { id: booking.id, status: booking.status, providerId: booking.providerId }, data: update });
    if (!result.count) {
        res.status(409).json({ error: 'Booking changed; refresh and try again' });
        return;
    }
    res.json({ booking: await db.booking.findUnique({ where: { id: booking.id }, include: { service: true } }) });
}));
const serviceSchema = z.object({ title: z.string().trim().min(3).max(100), category: z.string().trim().min(2).max(60), description: z.string().trim().min(10).max(800), price: z.number().int().min(0).max(1000000), imageUrl: z.union([z.string().max(2000).refine(v => v.startsWith('/images/') || /^https:\/\//.test(v), 'Use /images/filename.webp or HTTPS URL'), z.literal('')]).optional(), active: z.boolean().optional() });
app.get('/api/admin/services', auth, permit(Role.ADMIN), asyncRoute(async (_req, res) => { res.json({ services: await db.service.findMany({ orderBy: { createdAt: 'desc' } }) }); }));
app.post('/api/admin/services', auth, permit(Role.ADMIN), asyncRoute(async (req, res) => { const data = serviceSchema.parse(req.body); res.status(201).json({ service: await db.service.create({ data: { ...data, imageUrl: data.imageUrl || null } }) }); }));
app.patch('/api/admin/services/:id', auth, permit(Role.ADMIN), asyncRoute(async (req, res) => { const data = serviceSchema.partial().parse(req.body); res.json({ service: await db.service.update({ where: { id: req.params.id }, data: { ...data, imageUrl: data.imageUrl === '' ? null : data.imageUrl } }) }); }));
app.get('/api/admin/summary', auth, permit(Role.ADMIN), asyncRoute(async (_req, res) => { const [users, providers, bookings, services] = await Promise.all([db.user.count(), db.user.count({ where: { role: 'PROVIDER' } }), db.booking.count(), db.service.count()]); res.json({ users, providers, bookings, services }); }));
app.use((err, _req, res, _next) => { if (err instanceof ZodError) {
    res.status(400).json({ error: err.issues.map(x => x.message).join('; ') });
    return;
} console.error(err); res.status(500).json({ error: 'Server error. Check backend logs.' }); });
const port = Number(process.env.PORT || 4000);
app.listen(port, () => console.log(`ShebaNest API running at http://localhost:${port}`));
