import React, {useEffect,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowRight,ArrowUpRight,CalendarDays,CheckCircle2,Clock3,Heart,House,LogOut,Menu,Search,ShieldCheck,Sparkles,Star,Users,X,Plus,MapPin,Wallet,ClipboardList} from 'lucide-react';
import './style.css';
type Role='CUSTOMER'|'PROVIDER'|'ADMIN';
type User={id:string;name:string;email:string;role:Role};
type Service={id:string;title:string;category:string;description:string;price:number;imageUrl?:string|null;duration:string;active:boolean};
type Booking={id:string;service:Service;address:string;notes:string;scheduledAt:string;status:string;quotedPrice:number;customer?:User;provider?:User|null};
const fallback='/images/housekeeping.webp';

// Main image for each service card
const serviceImageMap: Record<string, string> = {
  "Home Deep Cleaning": "/images/deep-cleaning.webp",
  "Professional Housekeeping": "/images/housekeeping.webp",
  "Home Cooking": "/images/home-cooking.webp",
  "Babysitting": "/images/babysitting.webp",
  "Electrical Repair": "/images/electrical.webp",
  "Plumbing Service": "/images/plumbing.webp",
  "AC Maintenance": "/images/ac-repair.webp",
  "Painter": "/images/painting.webp",
  "Carpenter": "/images/carpentry.webp",
  "Gardening": "/images/gardening.webp",
  "Home Tutoring": "/images/home-tutor.webp",
  "Laundry Service": "/images/laundry.jpg",
  "WashingMachine Repair": "/images/washing-machine.webp",
  "Refrigerator Repair": "/images/refrigerator-repair.webp",
  "Microwave Repair": "/images/microwave-repair.webp",
  "Driver Service": "/images/driver.webp",
  "Light Repair" :"/images/Lightrepair2.jpg"
};

// Names displayed on the website
const serviceDisplayNames: Record<string, string> = {
  "Home Deep Cleaning": "Home Deep Cleaner",
  "Professional Housekeeping": "Professional Housekeeper",
  "Home Cooking": "Professional Home Cook",
  "Babysitting": "Babysitter & Childcare",
  "Electrical Repair": "Expert Electrician",
  "Plumbing Service": "Professional Plumber",
  "AC Maintenance": "AC Service Specialist",
  "Painter": "Professional Home Painter",
  "Carpenter": "Expert Carpenter",
  "Gardening": "Home Gardening Expert",
  "Home Tutoring": "Personal Home Tutor",
  "Laundry Service": "Laundry & Fabric Care",
  "WashingMachine Repair": "Washing Machine Technician",
  "Refrigerator Repair": "Refrigerator Technician",
  "Microwave Repair": "Microwave Repair Expert",
  "Driver Service": "Professional Driver",
  "Light Repair": "Lighting Repair Specialist"
};
const getServiceName = (service: Service): string => serviceDisplayNames[service.title] || service.title;

type ProviderInfo = {
  id: string;
  name: string;
  age: number;
  experience: number;
  price: number;
  location: string;
  photo: string;
};

const providerMap: Record<string, ProviderInfo[]> = {
  "Home Deep Cleaning": [
    {
      id: "clean-1",
      name: "Jamila Akter",
      age: 34,
      experience: 6,
      price: 1500,
      location: "Dhaka",
      photo: "/images/deep-cleaning.webp",
    },
    {
      id: "clean-2",
      name: "Rahima",
      age: 30,
      experience: 4,
      price: 1500,
      location: "Savar",
      photo: "/images/washroomcleaner2.jpg",
    },
     {
      id: "clean-3",
      name: "Abdul Rahman",
      age: 34,
      experience: 6,
      price: 1500,
      location: "Dhaka",
      photo: "/images/washroomcleaner3.jpg",
    },
    {
    id: "clean-4",
      name: "Abdul karim",
      age: 34,
      experience: 6,
      price: 1500,
      location: "Rangpur",
      photo: "/images/washroomcleaner4.jpg",
    },
  ],

  "Professional Housekeeping": [
    {
      id: "house-1",
      name: "Rina Begum",
      age: 36,
      experience: 8,
      price: 1000,
      location: "Dhaka",
      photo: "/images/housekeeping.webp",
    },
    
  ],

  "Home Cooking": [
    {
      id: "cook-1",
      name: "Rahim Ahmed",
      age: 32,
      experience: 5,
      price: 800,
      location: "Khulna",
      photo: "/images/home-cooking.webp",
    },
    {
      id: "cook-2",
      name: "Maria Hasan",
      age: 40,
      experience: 9,
      price: 2000,
      location: "Dhaka",
      photo: "/images/Homecook2.jpg",
    },
    {
      id: "cook-3",
      name: "Dannyel",
      age: 38,
      experience: 6,
      price: 2200,
      location: "Chittagong",
      photo: "/images/Homecook3.jpg",
    },
    {
      id: "cook-4",
      name: "John Ali",
      age: 42,
      experience: 1,
      price: 1200,
      location: "Dhaka",
      photo: "/images/Homecook4.jpg",
    },
  ],

  "Babysitting": [
    {
      id: "baby-1",
      name: "Nusrat Akter",
      age: 29,
      experience: 4,
      price: 1000,
      location: "Dhaka",
      photo: "/images/babysitting.webp",
    },
    {
      id: "baby-2",
      name: "Farzana Begum",
      age: 35,
      experience: 8,
      price: 1500,
      location: "Dhaka",
      photo: "/images/babysitter2.jpg",
    },
    {
      id: "baby-3",
      name: "Arpa",
      age: 35,
      experience: 1,
      price: 1500,
      location: "Dhaka",
      photo: "/images/babysitter3.jpg",
    },
  ],

  "Electrical Repair": [
    {
      id: "electric-1",
      name: "Hasan Mahmud",
      age: 33,
      experience: 7,
      price: 700,
      location: "Dhaka",
      photo: "/images/electrical.webp",
    },
    
  ],

  "Plumbing Service": [
    {
      id: "plumb-1",
      name: "Kamal Uddin",
      age: 40,
      experience: 12,
      price: 900,
      location: "Dhaka",
      photo: "/images/plumbing.webp",
    },
    {
      id: "plumb-2",
      name: "Rasel Mia",
      age: 31,
      experience: 6,
      price: 750,
      location: "Gazipur",
      photo: "/images/plumber2.jpg",
    },
    {
      id: "plumb-3",
      name: "Jonny",
      age: 30,
      experience: 2,
      price: 750,
      location: "Gazipur",
      photo: "/images/plumber3.jpg",
    },
    {
      id: "plumb-4",
      name: "Ratul Mia",
      age: 50,
      experience: 9,
      price: 1000,
      location: "Gazipur",
      photo: "/images/Plumber4.jpg",
    },
    
  ],

  "AC Maintenance": [
    {
      id: "ac-1",
      name: "Arif Hossain",
      age: 35,
      experience: 9,
      price: 1200,
      location: "Dhaka",
      photo: "/images/ac-repair.webp",
    },
    {
      id: "ac-2",
      name: "Shakib Ahmed",
      age: 27,
      experience: 4,
      price: 1000,
      location: "Savar",
      photo: "/images/Ac2.jpg",
    },
  ],

  "Painter": [
    {
      id: "paint-1",
      name: "Jamal Sheikh",
      age: 42,
      experience: 15,
      price: 2800,
      location: "Dhaka",
      photo: "/images/painting.webp",
    },
    
  ],

  "Carpenter": [
    {
      id: "carp-1",
      name: "Abdul Karim",
      age: 45,
      experience: 18,
      price: 1500,
      location: "Dhaka",
      photo: "/images/carpentry.webp",
    },
    {
      id: "carp-2",
      name: "Sohel Rana",
      age: 33,
      experience: 8,
      price: 1200,
      location: "Gazipur",
      photo: "/images/carpentry2.jpg",
    },
    {
      id: "carp-3",
      name: "Rubel Hossain",
      age: 30,
      experience: 6,
      price: 1400,
      location: "Narayanganj",
      photo: "/images/carpenter3.jpg",
    },
  ],

  "Gardening": [
    {
      id: "garden-1",
      name: "Mizanur Rahman",
      age: 38,
      experience: 10,
      price: 900,
      location: "Dhaka",
      photo: "/images/gardening.webp",
    },
    {
      id: "garden-2",
      name: "Shamim Rahman",
      age: 31,
      experience: 5,
      price: 800,
      location: "Savar",
      photo: "/images/Gardener2.webp",
    },
  ],

  "Home Tutoring": [
    {
      id: "tutor-1",
      name: "Tanvir Ahmed",
      age: 26,
      experience: 4,
      price: 2500,
      location: "Dhaka",
      photo: "/images/hometutor4.jpg",
    },
    {
      id: "tutor-2",
      name: "Nabila Islam",
      age: 24,
      experience: 3,
      price: 2200,
      location: "Dhaka",
      photo: "/images/Hometutor2.jpg",
    },
   
      {
      id: "tutor-3",
      name: "Roza",
      age: 24,
      experience: 0,
      price: 2200,
      location: "Dhaka",
      photo: "/images/Hometutor3.jpg",
    },
    
   ],
    
    "Laundry Service": [
      {
      id: "laundry-1",
      name: "Akangsha Roy",
      age: 29,
      experience: 4,
      price: 450,
      location: "Savar",
      photo: "/images/laundry.webp",
    },
    {
      id: "laundry-2",
      name: "Rafiq Islam",
      age: 34,
      experience: 7,
      price: 500,
      location: "Dhaka",
      photo: "/images/Laundry2.jpg",
    },
    {
      id: "laundry-3",
      name: "Mousumi Akter",
      age: 29,
      experience: 4,
      price: 450,
      location: "Savar",
      photo: "/images/Laundry3.jpg",
    },
  ],

  "WashingMachine Repair": [
    {
      id: "wash-1",
      name: "Sabbir Hossain",
      age: 32,
      experience: 8,
      price: 1000,
      location: "Dhaka",
      photo: "/images/washing-machine.webp",
    },
    {
      id: "wash-2",
      name: "Naim Ahmed",
      age: 28,
      experience: 5,
      price: 850,
      location: "Gazipur",
      photo: "/images/washingmachine2.jpg",
    },
    {
      id: "wash-3",
      name: "Naima ",
      age: 28,
      experience: 5,
      price: 850,
      location: "Gazipur",
      photo: "/images/washingmachine3.jpg",
    },
  ],

  "Refrigerator Repair": [
    {
      id: "fridge-1",
      name: "Shahidul Islam",
      age: 39,
      experience: 12,
      price: 1200,
      location: "Dhaka",
      photo: "/images/refrigerator-repair.webp",
    },
    {
      id: "fridge-2",
      name: "Mehedi Hasan",
      age: 30,
      experience: 6,
      price: 950,
      location: "Savar",
      photo: "/images/Refrigerator2.jpg",
    },
  ],

  "Microwave Repair": [
    {
      id: "micro-1",
      name: "Fahima Sultana",
      age: 31,
      experience: 7,
      price: 800,
      location: "Dhaka",
      photo: "/images/microwave-repair.webp",
    },
    {
      id: "micro-2",
      name: "Rakib Hasan",
      age: 27,
      experience: 4,
      price: 650,
      location: "Gazipur",
      photo: "/images/microwaverepair2.jpg",
    },
    {
     id: "micro-3",
      name: "Dipto",
      age: 26,
      experience: 2,
      price: 500,
      location: "Gazipur",
      photo: "/images/microwave2.jpg",
    },
  ],

  "Driver Service": [
    {
      id: "driver-1",
      name: "Monir ",
      age: 40,
      experience: 14,
      price: 1500,
      location: "Dhaka",
      photo: "/images/driver.webp",
    },
    {
      id: "driver-2",
      name: "Biplob Ahmed",
      age: 35,
      experience: 9,
      price: 1300,
      location: "Savar",
      photo: "/images/Driver2.jpg",
    },
  ],

  "Light Repair": [
    
    {
      id: "light-2",
      name: "Rony Ahmed",
      age: 26,
      experience: 3,
      price: 400,
      location: "Savar",
      photo: "/images/Lightrepair2.jpg",
    },
  ],
};



// Helper function to resolve the service image using a title map, custom URL, or fallback image
const getServiceImage=(s:Service)=>serviceImageMap[s.title] || s.imageUrl || fallback;

// Generic asynchronous helper function to handle API HTTP requests with JSON responses and error throwing
async function api<T>(path:string,opts:RequestInit={}):Promise<T>{const response=await fetch('/api'+path,{...opts,credentials:'include',headers:{'Content-Type':'application/json',...opts.headers}});const body=await response.json().catch(()=>({}));if(!response.ok)throw new Error(body.error||'Request failed');return body as T;}

// Helper function to format numbers into Bangladeshi Taka currency format (৳)
const money=(n:number)=>'৳'+n.toLocaleString('en-BD');

// Helper function to format ISO date strings into localized medium date and short time format for Bangladesh
const dateLabel=(d:string)=>new Date(d).toLocaleString('en-BD',{dateStyle:'medium',timeStyle:'short'});

// Predefined array of service categories for filtering options
const categories=['All services','Cleaning','Housekeeping','Cooking','Childcare','Repairs','Gardening','Tutoring','Laundry','Transport','Other'];

// Main React Functional Component definition for the application
function App(){
  // Declare component state variables for user authentication, services, bookings, active page, category filter, and search query
  const [user,setUser]=useState<User|null>(null),[services,setServices]=useState<Service[]>([]),[bookings,setBookings]=useState<Booking[]>([]),[page,setPage]=useState('home'),[category,setCategory]=useState('All services'),[search,setSearch]=useState(''),[selected,setSelected]=useState<Service|null>(null),[preferredProvider,setPreferredProvider]=useState<ProviderInfo|null>(null),[busy,setBusy]=useState(false),[error,setError]=useState(''),[notice,setNotice]=useState(''),[menu,setMenu]=useState(false),[summary,setSummary]=useState<{users:number;providers:number;bookings:number;services:number}|null>(null);

  // State variables for auth mode ('login'/'register') and form inputs for authentication
  const [authMode,setAuthMode]=useState<'login'|'register'>('login'),[authForm,setAuthForm]=useState({name:'',email:'',password:''});

  // State variables for booking creation form fields
  const [bookingForm,setBookingForm]=useState({address:'',scheduledAt:'',notes:''});

  // State variables for service creation form fields (used by admin)
  const [serviceForm,setServiceForm]=useState({title:'',category:'Cooking',description:'',price:'',imageUrl:''});

  // Helper function to display success notification messages and clear any error message
  const flash=(message:string)=>{setNotice(message);setError('');};

  // Async function to fetch public service listings from API and update state
  const loadServices=async()=>{const d=await api<{services:Service[]}>('/services');setServices(d.services);};

  // Async function to fetch user bookings from API if authenticated
  const loadBookings=async()=>{if(!user)return;const d=await api<{bookings:Booking[]}>('/bookings');setBookings(d.bookings);};

  // Initial render hook: loads public services and attempts to restore user session via /auth/me
  useEffect(()=>{loadServices().catch(e=>setError(e.message));api<{user:User}>('/auth/me').then(d=>setUser(d.user)).catch(()=>{});},[]);

  // User effect hook: loads bookings and admin summary statistics when the authenticated user state changes
  useEffect(()=>{if(user){loadBookings().catch(e=>setError(e.message));if(user.role==='ADMIN')api<typeof summary>('/admin/summary').then(setSummary).catch(()=>{});}},[user]);

  // Navigation handler function to switch views, close mobile menu, clear alerts, and scroll to top
  const go=(p:string)=>{setPage(p);setMenu(false);setError('');setNotice('');window.scrollTo({top:0,behavior:'smooth'});};

  // Form submit handler for logging in or registering a user
  const submitAuth=async(e:React.FormEvent)=>{e.preventDefault();setBusy(true);setError('');try{const d=await api<{user:User}>('/auth/'+(authMode==='login'?'login':'register'),{method:'POST',body:JSON.stringify(authMode==='login'?{email:authForm.email,password:authForm.password}:authForm)});setUser(d.user);setAuthForm({name:'',email:'',password:''});flash('Welcome to ShebaNest!');go('dashboard');}catch(e){setError((e as Error).message);}finally{setBusy(false);}};

  // Logout function to call authentication API, reset user state/bookings, and route to homepage
  const logout=async()=>{await api('/auth/logout',{method:'POST'}).catch(()=>{});setUser(null);setBookings([]);go('home');};

  // Booking submit handler to post booking payload for a selected service
  const book=async(e:React.FormEvent)=>{e.preventDefault();if(!selected)return;setBusy(true);setError('');try{await api('/bookings',{method:'POST',body:JSON.stringify({...bookingForm,serviceId:selected.id,scheduledAt:new Date(bookingForm.scheduledAt).toISOString()})});setSelected(null);setPreferredProvider(null);setBookingForm({address:'',scheduledAt:'',notes:''});await loadBookings();go('dashboard');flash('Booking confirmed! Your request is pending.');}catch(e){setError((e as Error).message);}finally{setBusy(false);}};

  // Booking status update handler (e.g. Accept, Start, Complete, Cancel)
  const status=async(id:string,value:string)=>{setBusy(true);setError('');try{await api('/bookings/'+id+'/status',{method:'PATCH',body:JSON.stringify({status:value})});await loadBookings();flash('Booking updated.');}catch(e){setError((e as Error).message);}finally{setBusy(false);}};

  // Admin function to publish a new service listing to the backend
  const createService=async(e:React.FormEvent)=>{e.preventDefault();setBusy(true);setError('');try{await api('/admin/services',{method:'POST',body:JSON.stringify({...serviceForm,price:Number(serviceForm.price)})});await loadServices();setServiceForm({title:'',category:'Cooking',description:'',price:'',imageUrl:''});flash('New service published.');}catch(e){setError((e as Error).message);}finally{setBusy(false);}};

  // Admin toggle function to update service visibility status
  const toggleService=async(s:Service)=>{setBusy(true);try{await api('/admin/services/'+s.id,{method:'PATCH',body:JSON.stringify({active:!s.active})});await loadServices();flash('Service visibility updated.');}catch(e){setError((e as Error).message);}finally{setBusy(false);}};

  // Computed array of services filtered by selected category and text search query
  const filtered = services.filter(s =>
    (category === 'All services' || s.category === category)
  );
  const visibleProviders = filtered.flatMap(service =>
    (providerMap[service.title] || [])
      .filter(provider => `${provider.name} ${provider.location} ${service.title} ${getServiceName(service)} ${service.category}`.toLowerCase().includes(search.trim().toLowerCase()))
      .map(provider => ({...provider, service}))
  );

  // Service selection logic: prompts authentication if logged out or customer check before booking
  const choose=(s:Service, provider:ProviderInfo|null=null)=>{setPreferredProvider(provider);if(!user){setSelected(s);setAuthMode('register');go('auth');return;}if(user.role!=='CUSTOMER'){setError('Please sign in as a customer to book services.');return;}setSelected(s);setError('');};

  return <>
    {/* Announcement top bar element */}
    <div className="announcement"><Sparkles size={14}/> Everyday help, made effortless. <span>Trusted care for your home.</span></div>

    {/* Navigation bar header containing logo, page links, user actions, and mobile menu trigger */}
    <header className="nav wrap">
      <button className="brand" onClick={()=>go('home')}><span className="brandmark"><House size={22}/></span><span>Sheba<span className="brand-accent">Nest</span><small>HOME SERVICES</small></span></button>
      <nav className={menu?'navlinks open':'navlinks'}>
        <button onClick={()=>go('home')}>Home</button>
        <button onClick={()=>go('services')}>Explore services</button>
        <button onClick={()=>go('how')}>How it works</button>
        {user&&<button onClick={()=>go('dashboard')}>My dashboard</button>}
      </nav>
      <div className="nav-actions">
        {user ? (
          <><span className="welcome">Hi, {user.name.split(' ')[0]}</span><button className="outline sm" onClick={logout}><LogOut size={15}/> Logout</button></>
        ) : (
          <><button className="textbtn" onClick={()=>{setAuthMode('login');go('auth');}}>Log in</button><button className="primary sm" onClick={()=>{setAuthMode('register');go('auth');}}>Get started <ArrowUpRight size={16}/></button></>
        )}
        <button className="mobile-menu" onClick={()=>setMenu(!menu)} aria-label="Toggle navigation">{menu?<X/>:<Menu/>}</button>
      </div>
    </header>

    {/* Toast notification components for error and success alerts */}
    {error&&<div className="toast error" role="alert">{error}<button onClick={()=>setError('')}><X size={16}/></button></div>}
    {notice&&<div className="toast success" role="status">{notice}<button onClick={()=>setNotice('')}><X size={16}/></button></div>}

    {/* Homepage view containing hero banner, benefits, why choose us, featured categories, services preview, steps, and call to action */}
    {page==='home'&&<>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="dot"/> YOUR HOME, OUR PRIORITY</div>
            <h1>Reliable home<br/>services at your<br/><em>doorstep.</em></h1>
            <p>From everyday cooking and childcare to housekeeping and home repairs — find the right help for your home, all in one place.</p>
            <div className="hero-actions">
          
              <button className="join-green" onClick={()=>{setAuthMode('register');go('auth');}}>Join ShebaNest <ArrowRight size={17}/></button>
            </div>
            <div className="hero-proof">
              
            
            </div>
          </div>
          <div className="hero-collage" aria-label="Photos of ShebaNest home services">
            <div className="collage-photo collage-cook"><img src="/images/home-cooking.webp" alt="Home cook preparing a meal"/></div>
            <div className="collage-photo collage-electric"><img src="/images/electrical.webp" alt="Electrician working on home lighting"/></div>
            <div className="collage-photo collage-clean"><img src="/images/housekeeping.webp" alt="Housekeeping professional"/></div>
            <div className="collage-photo collage-care"><img src="/images/babysitting.webp" alt="Babysitting service"/></div>
            
          </div>
        </div>
      </section>

      {/* Benefits section highlights */}
      <section className="benefits wrap">
        <div><ShieldCheck/><span><b>Clear service details</b><small>Know what you're booking</small></span></div>
        <div><CalendarDays/><span><b>Flexible scheduling</b><small>Choose a time that works</small></span></div>
        <div><Heart/><span><b>Made with care</b><small>A better everyday experience</small></span></div>
      </section>

      {/* Why Choose ShebaNest section */}
      <section className="why-section wrap">
        <div className="section-heading">
          <div><span className="kicker">THE SHEBANEST EXPERIENCE</span><h2>Why choose <span className="blue-text">ShebaNest?</span></h2><p>Thoughtful features to make finding home help easier.</p></div>
        
        </div>
        <div className="why-grid">
          <article><ShieldCheck/><h3>Easy to explore</h3><p>Compare service details and starting prices before booking.</p></article>
          <article><CalendarDays/><h3>Flexible bookings</h3><p>Choose your preferred appointment date and time.</p></article>
          <article><Wallet/><h3>Clear pricing</h3><p>See estimated starting prices before sending a request.</p></article>
          <article><ClipboardList/><h3>Track your requests</h3><p>Follow booking progress in your customer dashboard.</p></article>
        </div>
      </section>

      

      {/* Curated service cards component rendering */}
      <section className="section soft">
        <div className="wrap">
          <div className="section-heading">
            <div><span className="kicker">CURATED FOR YOU</span><h2>Services you'll love.</h2><p>Find trusted help for every corner of your home.</p></div>
            <button
   className="explore-all-green"
   onClick={()=>go('services')}
>
    Explore All Services <ArrowUpRight size={17}/>
    </button>
          </div>
          <div className="home-service-grid">
            {services.slice(0,4).map(service => (
              <button type="button" className="home-service-tile" key={service.id}
                onClick={() => {setCategory(service.category);setSearch('');go('services');}}>
                <span className="home-service-icon"><House size={25}/></span>
                <span className="home-service-name">{getServiceName(service)}</span>
                <span className="home-service-subtitle">Explore available professionals</span>
                <span className="home-service-link">Find providers <ArrowUpRight size={17}/></span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* How it works 3-step process section */}
      <section className="section wrap" id="how">
        <div className="center-heading"><span className="kicker">EASY AS ONE, TWO, THREE</span><h2>Help is just a few clicks away.</h2></div>
        <div className="steps">
          <div><span>01</span><Search/><h3>Find your service</h3><p>Explore our categories and choose exactly what you need.</p></div>
          <div><span>02</span><CalendarDays/><h3>Pick a time</h3><p>Tell us where and when you'd like your service.</p></div>
          <div><span>03</span><CheckCircle2/><h3>You're all set</h3><p>Track your booking as a provider accepts and completes it.</p></div>
        </div>
      </section>

      {/* Bottom call to action banner */}
      <section className="wrap bottom-cta">
        <div>
          <span className="kicker light">WELCOME HOME</span>
          <h2>More living. Less worrying.</h2>
          <p>Make room for what matters. We'll help with the rest.</p>
          <button className="lightbtn" onClick={()=>go('services')}>Find a service <ArrowUpRight size={17}/></button>
        </div>
        <img src="/images/housekeeping.webp" alt="Comfortable living room"/>
      </section>
    </>}

    {/* Dedicated "How it works" view page */}
    {page==='how'&&<main className="wrap inner">
      <span className="kicker">HOW IT WORKS</span>
      <h1>Home help without the hassle.</h1>
      <p className="lead">Browse services, choose a convenient appointment, and follow your request from your dashboard.</p>
      <div className="steps standalone">
        <div><span>01</span><Search/><h3>Choose a service</h3><p>Review details and starting prices.</p></div>
        <div><span>02</span><CalendarDays/><h3>Book an appointment</h3><p>Enter your address, preferred date and notes.</p></div>
        <div><span>03</span><CheckCircle2/><h3>Track your booking</h3><p>Follow progress as a provider accepts your request.</p></div>
      </div>
      <button className="primary" onClick={()=>go('services')}>Explore services <ArrowRight size={18}/></button>
    </main>}

    {/* Explore Services catalog view page with search and category filtering */}
    {page==='services'&&<main className="wrap inner">
      <span className="kicker">EXPLORE SHEBANEST</span>
      <h1>Find the perfect help for your home.</h1>
      <p className="lead">Browse our growing collection of home services.</p>
      <div className="filters">
        <div className="searchbox">
          <Search size={19}/>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search cleaning, cooking, repairs..."/>
        </div>
        <div className="pills">
          {categories.map(c=><button key={c} className={category===c?'pill active':'pill'} onClick={()=>setCategory(c)}>{c}</button>)}
        </div>
      </div>
      <div className="provider-directory-grid">
        {visibleProviders.map(provider => (
          <article className="directory-provider-card" key={`${provider.service.id}-${provider.id}`}>
            <div className="directory-provider-image">
              <img src={provider.photo} alt={provider.name} loading="lazy"
                onError={e => {e.currentTarget.onerror = null; e.currentTarget.src = fallback;}} />
              <span className="directory-category">{getServiceName(provider.service)}</span>
            </div>
            <div className="directory-provider-content">
              <h3>{provider.name}</h3>
              <div className="directory-provider-details">
                <span><Users size={16}/> Age: {provider.age}</span>
                <span><Clock3 size={16}/> {provider.experience} years experience</span>
                <span><MapPin size={16}/> {provider.location}</span>
              </div>
              <div className="directory-provider-bottom">
                <div><small>Demo rate</small><strong>{money(provider.price)}</strong></div>
                <button type="button" className="primary sm" onClick={() => choose(provider.service,provider)}>
                  Book Now <ArrowUpRight size={16}/>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
      {visibleProviders.length === 0 && <p className="empty">No demo providers found for this category or search.</p>}
    </main>}

    {/* Dedicated provider listing page: demo profiles for a selected service */}
    {/* User authentication view (Login & Sign Up form) */}
    {page==='auth'&&<main className="auth-layout wrap">
      <div className="auth-image">
        <img src="/images/housekeeping.webp" alt="Cozy living room"/>
        <div><h2>Feel at home.<br/>We'll handle the rest.</h2><p>Thoughtful services for easier days.</p></div>
      </div>
      <div className="auth-panel">
        <span className="kicker">WELCOME TO SHEBANEST</span>
        <h1>{authMode==='login'?'Welcome back.':'Create your account.'}</h1>
        <p>{authMode==='login'?'Sign in to manage your home services.':'Join us and book your first home service.'}</p>
        <form onSubmit={submitAuth} className="form">
          {authMode==='register'&&<label>Full name<input required minLength={2} value={authForm.name} onChange={e=>setAuthForm({...authForm,name:e.target.value})} placeholder="Your full name"/></label>}
          <label>Email address<input type="email" required value={authForm.email} onChange={e=>setAuthForm({...authForm,email:e.target.value})} placeholder="you@example.com"/></label>
          <label>Password<input type="password" required minLength={4} value={authForm.password} onChange={e=>setAuthForm({...authForm,password:e.target.value})} placeholder="Minimum 4 characters"/></label>
          <button className="primary full" disabled={busy}>{busy?'Please wait...':authMode==='login'?'Sign in':'Create account'} <ArrowRight size={18}/></button>
        </form>
        <p className="switch">
          {authMode==='login'?"Don't have an account? ":'Already registered? '}
          <button onClick={()=>{setAuthMode(authMode==='login'?'register':'login');setError('');}}>{authMode==='login'?'Sign up':'Log in'}</button>
        </p>
        <small className="hint">New accounts are customers. Provider and admin access is granted separately by an administrator.</small>
      </div>
    </main>}

    {/* Dashboard view handling Customer, Provider, and Admin roles */}
    {page==='dashboard'&&<main className="wrap inner dashboard">
      {!user ? (
        <div className="empty"><h2>Please sign in</h2><button className="primary" onClick={()=>go('auth')}>Sign in</button></div>
      ) : (
        <>
          <div className="dashboard-head">
            <div>
              <span className="kicker">{user.role} PORTAL</span>
              <h1>Good to see you, {user.name.split(' ')[0]}.</h1>
              <p className="lead">{user.role==='CUSTOMER'?'Your home services, all in one place.':user.role==='PROVIDER'?'Manage incoming requests and ongoing work.':'Manage your marketplace at a glance.'}</p>
            </div>
            <button className="outline" onClick={()=>{loadBookings().catch(e=>setError(e.message));loadServices().catch(e=>setError(e.message));}}>Refresh <ArrowRight size={16}/></button>
          </div>

          {/* Key metrics / summary stats row */}
          <div className="stat-grid">
            <Stat icon={<ClipboardList/>} label="Bookings visible" value={bookings.length}/>
            <Stat icon={<CheckCircle2/>} label="Completed" value={bookings.filter(b=>b.status==='COMPLETED').length}/>
            <Stat icon={<Clock3/>} label="Pending" value={bookings.filter(b=>b.status==='PENDING').length}/>
            {user.role==='ADMIN'&&<Stat icon={<Users/>} label="Total users" value={summary?.users??'—'}/>}
          </div>

          {/* Main layout container split between bookings list and quick actions sidebar */}
          <div className="dashboard-columns">
            <section className="panel main-panel">
              <div className="panel-heading"><h2>{user.role==='PROVIDER'?'Job requests':'Bookings'}</h2><span>{bookings.length} records</span></div>
              {!bookings.length ? (
                <div className="empty"><CalendarDays size={35}/><h3>No bookings yet</h3><p>When requests arrive, they'll appear here.</p>{user.role==='CUSTOMER'&&<button className="primary sm" onClick={()=>go('services')}>Explore services</button>}</div>
              ) : (
                <div className="booking-list">
                  {bookings.map(b=>(
                    <article className="booking" key={b.id}>
                      <img src={getServiceImage(b.service)} alt=""/>
                      <div className="booking-details">
                        <div className="booking-title">
                          <h3>{b.service.title}</h3>
                          <span className={'status '+b.status.toLowerCase()}>{b.status.replace('_',' ')}</span>
                        </div>
                        <p><CalendarDays size={14}/>{dateLabel(b.scheduledAt)}</p>
                        <p><MapPin size={14}/>{b.address}</p>
                        <p><Wallet size={14}/>{money(b.quotedPrice)} estimated</p>
                        {user.role!=='CUSTOMER'&&<p>Customer: {b.customer?.name}</p>}
                        
                        {/* Dynamic action buttons tailored to specific role permissions and booking states */}
                        <div className="booking-actions">
                          {user.role==='CUSTOMER'&&['PENDING','ACCEPTED'].includes(b.status)&&<button className="outline sm" disabled={busy} onClick={()=>status(b.id,'CANCELLED')}>Cancel booking</button>}
                          {user.role==='PROVIDER'&&b.status==='PENDING'&&!b.provider&&<button className="primary sm" disabled={busy} onClick={()=>status(b.id,'ACCEPTED')}>Accept job</button>}
                          {user.role==='PROVIDER'&&b.provider?.id===user.id&&b.status==='ACCEPTED'&&<button className="primary sm" disabled={busy} onClick={()=>status(b.id,'IN_PROGRESS')}>Start job</button>}
                          {user.role==='PROVIDER'&&b.provider?.id===user.id&&b.status==='IN_PROGRESS'&&<button className="primary sm" disabled={busy} onClick={()=>status(b.id,'COMPLETED')}>Complete job</button>}
                          {user.role==='ADMIN'&&!['CANCELLED','COMPLETED'].includes(b.status)&&<button className="outline sm" disabled={busy} onClick={()=>status(b.id,'CANCELLED')}>Cancel</button>}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>

            {/* Dashboard Sidebar */}
            <aside className="panel sidebar-panel">
              <div className="panel-heading"><h2>Quick actions</h2></div>
              <div className="quick-actions">
                <button onClick={()=>go('services')}><Search size={18}/> Browse services <ArrowRight size={16}/></button>
                <button onClick={()=>go('how')}><ShieldCheck size={18}/> How it works <ArrowRight size={16}/></button>
              </div>
              <div className="aside-note">
                <Sparkles size={20}/>
                <h3>Care made simple</h3>
                <p>Manage your requests from one calm, organized space.</p>
              </div>
            </aside>
          </div>

          {/* Admin panel section for publishing and toggling visibility of catalog services */}
          {user.role==='ADMIN'&&<section className="panel admin-services">
            <div className="panel-heading"><h2>Service management</h2><span>Create and publish services</span></div>
            <div className="admin-layout">
              <form className="form" onSubmit={createService}>
                <h3>Add a new service</h3>
                <label>Service title<input required minLength={3} value={serviceForm.title} onChange={e=>setServiceForm({...serviceForm,title:e.target.value})} placeholder="e.g. Laundry service"/></label>
                <label>Category<select value={serviceForm.category} onChange={e=>setServiceForm({...serviceForm,category:e.target.value})}>{['Cleaning','Housekeeping','Cooking','Childcare','Repairs','Gardening','Tutoring','Laundry','Transport','Other'].map(c=><option key={c}>{c}</option>)}</select></label>
                <label>Description<textarea required minLength={10} value={serviceForm.description} onChange={e=>setServiceForm({...serviceForm,description:e.target.value})} placeholder="Describe what is included"/></label>
                <label>Starting price (BDT)<input type="number" required min="0" value={serviceForm.price} onChange={e=>setServiceForm({...serviceForm,price:e.target.value})}/></label>
                <label>Photo URL or local image path<input type="text" value={serviceForm.imageUrl} onChange={e=>setServiceForm({...serviceForm,imageUrl:e.target.value})} placeholder="/images/carpentry.webp or https://..."/></label>
                <button className="primary full" disabled={busy}><Plus size={17}/> Publish service</button>
              </form>
              <div>
                <h3>Published services</h3>
                <p className="muted">Visibility controls are available for admin users.</p>
                {services.map(s=>(
                  <div className="manage-service" key={s.id}>
                    <img src={getServiceImage(s)} alt=""/>
                    <div><strong>{s.title}</strong><small>{money(s.price)}</small></div>
                    <button className="outline sm" disabled={busy} onClick={()=>toggleService(s)}>Hide</button>
                  </div>
                ))}
                <p className="hint">Hidden services disappear from public listings. Reactivation and editing UI are planned.</p>
              </div>
            </div>
          </section>}
        </>
      )}
    </main>}

    {/* Booking Modal dialogue box for customers */}
    {selected&&user?.role==='CUSTOMER'&&<div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null);}}>
      <div className="modal" role="dialog" aria-modal="true" aria-label="Book a service">
        <button className="modal-close" onClick={()=>setSelected(null)} aria-label="Close"><X/></button>
        <span className="kicker">BOOK A SERVICE</span>
        <h2>{selected.title}</h2>
        {preferredProvider&&<p className="provider-preference">Preferred demo provider: <strong>{preferredProvider.name}</strong>. This is a preference only; provider assignment is not supported by the current booking API.</p>}
        <p className="muted">Starting from {money(selected.price)} · Final charges may vary with job scope.</p>
        <form className="form" onSubmit={book}>
          <label>Full service address<input required minLength={10} value={bookingForm.address} onChange={e=>setBookingForm({...bookingForm,address:e.target.value})} placeholder="House, road, area, city"/></label>
          <label>Preferred appointment date & time<input required type="datetime-local" value={bookingForm.scheduledAt} onChange={e=>setBookingForm({...bookingForm,scheduledAt:e.target.value})}/></label>
          <label>Additional details<textarea value={bookingForm.notes} onChange={e=>setBookingForm({...bookingForm,notes:e.target.value})} placeholder="Tell us what you need..."/></label>
          <button className="primary full" disabled={busy}>{busy?'Booking...':'Confirm booking'} <ArrowRight size={18}/></button>
        </form>
      </div>
    </div>}

    {/* Universal Footer containing quick navigation, disclaimer notice, and copyright details */}
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <div className="footer-brand"><House size={24}/> ShebaNest</div>
          <p>Making everyday home care feel effortless, one thoughtful service at a time.</p>
        </div>
        <div>
          <strong>Explore</strong>
          <button onClick={()=>go('services')}>Our services</button>
          <button onClick={()=>go('how')}>How it works</button>
        </div>
        <div>
          <strong>Account</strong>
          <button onClick={()=>go(user?'dashboard':'auth')}>My dashboard</button>
          <button onClick={()=>go('auth')}>Sign in</button>
        </div>
        <div>
        
  
        </div>
      </div>
      <div className="wrap copyright">© {new Date().getFullYear()} ShebaNest. Built with care. · Demo application</div>
    </footer>
  </>;
}
function Stat({icon,label,value}:{icon:React.ReactNode;label:string;value:number|string}){return <div className="stat"><div className="stat-icon">{icon}</div><span>{label}</span><strong>{value}</strong></div>}
createRoot(document.getElementById('root')!).render(<App/>);
