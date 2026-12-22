# ShebaNest
**ShebaNest**  is a full-stack home services marketplace designed to make finding and booking reliable home services easier and more convenient. The platform connects customers with service providers through a user-friendly interface, allowing customers to explore services, schedule appointments, and manage bookings.

### ✨ Key Features

## 👤 Customer Feature
- 📝 Customer registration and login
- 🔐 Secure authentication and session management
- 🏠 Browse available home services
- 🔍 Search and filter services by category
- 👨‍🔧 Explore service provider information
- 📅 Book home services with preferred date and time
- 📍 Provide service location and address details
- 📋 View booking history and booking details
- 🔄 Track booking status
- ❌ Cancel eligible service bookings

## 🧑‍🔧 Service Provider Module
- 🔐 Secure provider authentication
- 📊 Dedicated service provider dashboard
- 📥 View incoming service requests
- ✅ Accept or reject service requests (where supported)
- 🔄 Update booking status
- 🛠️ Manage assigned service requests
- 📋 View booking and customer details
- 📈 Monitor service activities

## 🛡️ Admin Module
- 🔐 Secure administrator authentication
- 📊 Admin dashboard with platform statistics
- 👥 Manage customer and provider information
- 🏠 Add and manage home service listings
- ✏️ Update service information
- 🗑️ Manage service availability and visibility
- 📋 Monitor customer bookings
- 📈 View booking and platform statistics

## 🏠 Service Browsing Module
- 🏡 Browse available home service categories
- 🔍 Search services by name and category
- 🗂️ Filter services by category
- 🖼️ View service images and descriptions
- 💰 View service pricing
- ⏱️ Check estimated service duration
- 👨‍🔧 Explore illustrative service provider profiles
- 📋 View detailed service information

📅 Booking Management Module
- 📝 Create new service bookings
- 📆 Select preferred appointment date and time
- 📍 Enter customer service address
- 🗒️ Add additional booking instructions
- 💰 Automatically calculate and save quoted service price
- 🔄 Manage booking status
- 📋 View booking details and history
- 🔒 Validate booking requests on the server
- ⚡ Prevent multiple providers from accepting the same pending booking

## 🔄 Booking Status Management
- ⏳ Pending – Newly submitted booking requests
- ✅ Accepted – Booking accepted by a service provider
- 🔧 In Progress – Service currently being performed
- 🎉 Completed – Service successfully completed
- ❌ Cancelled – Booking cancelled by an authorized user

## 🔐 Authentication & Security Module
- 📝 Customer account registration
- 🔑 User login and logout functionality
- 🔒 Password hashing using bcrypt
- 🍪 HTTP-only JWT authentication cookies
- 🛡️ Role-based access control
- 👤 Customer, Provider, and Admin roles
- ✅ Server-side input validation using Zod
- 🔐 Protected API endpoints
- 🛡️ Secure cookie configuration for production

## 🗄️ Database Management Module
- 🐘 PostgreSQL relational database integration
- 🔗 Database management using Prisma ORM
- 👥 Store customer and provider information
- 🏠 Manage service information and categories
- 📋 Store customer booking records
- 🔄 Maintain booking status and timestamps
- 🔗 Manage relationships between users, services, and bookings
- 🌱 Seed the database with sample service data
- ⚙️ Database migration management


### 🎨 Frontend & User Interface Module
-💻 Responsive React-based web application
-⚡ Fast development environment using Vite
- 🔷 TypeScript-based frontend development
- 🎨 Modern and user-friendly interface
- 📱 Responsive layouts for different screen sizes
- 🧭 Interactive navigation and dashboard
- 🖼️ Service images and category-based layouts
- 🔔 Booking success and error notifications
- 🔄 Dynamic content updates

---


## 🏠 Available Service Categories

ShebaNest includes a variety of home services, such as:

| Category         | Services                                 |
| ---------------- | ---------------------------------------- |
| Cleaning         | Deep Cleaning, Housekeeping              |
| Cooking          | Home Cooking                             |
| Childcare        | Babysitting                              |
| Repairs          | Electrical, Plumbing, AC Maintenance     |
| Home Improvement | Painting, Carpentry                      |
| Outdoor Services | Gardening                                |
| Education        | Home Tutoring                            |
| Laundry          | Laundry Services                         |
| Transportation   | Driver Services                          |
| Appliance Repair | Washing Machine, Refrigerator, Microwave |
| Other            | Lighting Repair                          |

---

## 🧰 Technology Stack

### Frontend

- React.js
- TypeScript
- Vite
- CSS3
- Lucide React Icons

### Backend

- Node.js
- Express.js
- TypeScript
- REST API

### Database & ORM

- PostgreSQL
- Prisma ORM

### Authentication & Security

- JSON Web Tokens (JWT)
- bcryptjs for password hashing
- HTTP-only cookies
- Helmet
- CORS
- Zod for input validation
- Role-based authorization



## 📁 Project Structure

```text
ShebaNest/
│
├── client/
│   ├── public/
│   │   └── images/
│   │
│   ├── src/
│   │   ├── main.tsx
│   │   └── style.css
│   │
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
│
├── server/
│   ├── prisma/
│   │   ├── migrations/
│   │   ├── schema.prisma
│   │   └── seed.ts
│   │
│   ├── src/
│   │   └── index.ts
│   │
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
│
├── .gitignore
├── IMAGE_AND_DESIGN_GUIDE.md
└── README.md
```

---

## ⚙️ Installation & Setup

Follow these steps to run ShebaNest on your local machine.

### 1. Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/) (Node.js 22 LTS recommended)
- [PostgreSQL](https://www.postgresql.org/)
- [pgAdmin](https://www.pgadmin.org/)
- [Git](https://git-scm.com/)
- [Visual Studio Code](https://code.visualstudio.com/)

### 2. Clone the Repository

```bash
git clone https://github.com/YOUR-USERNAME/ShebaNest.git
```

Navigate to the project directory:

```bash
cd ShebaNest
```

### 3. Database Configuration

1. Open PostgreSQL using pgAdmin.
2. Create a new database named:

```text
shebanest_pro
```

3. Keep the PostgreSQL server running.

### 4. Configure Environment Variables

Navigate to the `server` directory:

```bash
cd server
```

Create your environment file by copying the example:

**Windows PowerShell:**

```powershell
Copy-Item .env.example .env
```

Open `server/.env` and configure the following variables:

```env
DATABASE_URL="postgresql://postgres:YOUR_POSTGRES_PASSWORD@localhost:5432/shebanest_pro?schema=public"

JWT_SECRET="YOUR_LONG_RANDOM_SECRET"

CLIENT_ORIGIN="http://localhost:5173"

PORT=4000

NODE_ENV="development"
```

Replace the PostgreSQL password with your actual database password.

Generate a secure JWT secret using:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

**Important:** Never upload your `.env` file or expose database credentials and JWT secrets on GitHub.

### 5. Install Backend Dependencies

Make sure you are inside the `server` directory.

```bash
npm install
```

Generate the Prisma client and create database tables:

```bash
npx prisma generate
npx prisma migrate dev --name init
```

Insert sample service data:

```bash
npm run db:seed
```

Start the backend server:

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:4000
```

Check the API health endpoint:

```text
http://localhost:4000/api/health
```

Expected response:

```json
{
  "ok": true
}
```

### 6. Install Frontend Dependencies

Open a new terminal and navigate to the `client` directory:

```bash
cd client
```

Install dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Open your browser:

```text
http://localhost:5173
```

**Note:** Both frontend and backend servers must remain running while using the application.

---

## 🔐 User Roles

ShebaNest supports three user roles:

| Role     | Responsibilities                                                |
| -------- | --------------------------------------------------------------- |
| Customer | Browse services, create bookings, and manage appointments       |
| Provider | Accept requests and update job progress                         |
| Admin    | Manage services, monitor bookings, and view platform statistics |

For local development and testing, provider and administrator roles can be assigned manually through Prisma Studio.

To open Prisma Studio:

```bash
cd server
npx prisma studio
```

---






