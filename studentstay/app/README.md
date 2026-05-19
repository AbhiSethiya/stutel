<p align="center">
  <img src="public/images/og-image.jpg" alt="Stutel Banner" width="600" />
</p>

<h1 align="center">🏠 Stutel — Student Accommodation Platform</h1>

<p align="center">
  <strong>Find your perfect student home in Indore.</strong><br/>
  Verified listings · Secure booking · 24/7 support
</p>

<p align="center">
  <a href="https://stutel.vercel.app">Live Site</a> ·
  <a href="#getting-started">Getting Started</a> ·
  <a href="#tech-stack">Tech Stack</a> ·
  <a href="#api-reference">API Reference</a>
</p>

---

## 📌 Overview

**Stutel** is a full-stack student accommodation platform built to help students in **Indore, India** discover, compare, and book verified rooms, hostels, PGs, and apartments near major universities like **DAVV, SGSITS, Medicaps, IPS Academy, NMIMS, SAGE, Symbiosis,** and more.

### Key Highlights

- 🔍 **Smart Search & Filters** — Search by locality, university, room type, price range, and amenities
- 🗺️ **Interactive Maps** — Leaflet-powered map view with marker clustering for property discovery
- 🔐 **Auth System** — Email/password + Google OAuth with JWT-based session management
- 👤 **Role-Based Dashboards** — Separate interfaces for Students, Landlords, and Admins
- 📱 **Fully Responsive** — Mobile-first design with elegant scroll animations
- 📝 **Blog & Resources** — Student tips, budgeting guides, and renter's guides
- 📊 **Admin Panel** — User management, property verification, booking oversight, and contact submissions

---

## 🛠️ Tech Stack

### Frontend

| Technology | Purpose |
|---|---|
| **React 19** + TypeScript | UI framework |
| **Vite 7** | Build tool & dev server |
| **Tailwind CSS 3** | Utility-first styling |
| **shadcn/ui** + Radix UI | Accessible component library |
| **React Router v7** | Client-side routing |
| **Lucide React** | Icon system |
| **React Leaflet** | Interactive map views |
| **React Hook Form** + Zod | Form validation |
| **Recharts** | Admin analytics charts |
| **Vercel Analytics** | Production analytics |

### Backend

| Technology | Purpose |
|---|---|
| **Express 5** | REST API server |
| **PostgreSQL** (Supabase) | Primary database |
| **JSON Web Tokens** | Authentication |
| **bcryptjs** | Password hashing |
| **Google Auth Library** | OAuth 2.0 integration |
| **Helmet** | Security headers |
| **express-rate-limit** | Rate limiting |

### Infrastructure

| Service | Role |
|---|---|
| **Vercel** | Frontend hosting + SPA routing |
| **Render** | Backend API hosting |
| **Supabase** | Managed PostgreSQL with RLS |

---

## 📁 Project Structure

```
studentstay/
├── app/                          # Main application root
│   ├── src/
│   │   ├── components/           # Reusable UI components
│   │   │   ├── ui/               # shadcn/ui primitives
│   │   │   ├── BookingModal.tsx   # Room booking dialog
│   │   │   ├── GoogleMapView.tsx  # Google Maps integration
│   │   │   ├── MapView.tsx       # Leaflet map with clustering
│   │   │   ├── PropertyCard.tsx  # Property listing card
│   │   │   ├── SearchFilters.tsx # Advanced search filters
│   │   │   ├── SEO.tsx           # Dynamic meta tag manager
│   │   │   └── ...
│   │   ├── sections/             # Landing page sections
│   │   │   ├── Hero.tsx          # Hero banner with search
│   │   │   ├── RoomTypes.tsx     # Room type showcase
│   │   │   ├── LocationsCarousel.tsx  # University areas carousel
│   │   │   ├── Museum.tsx        # How It Works (3-step guide)
│   │   │   ├── News.tsx          # Blog, testimonials, about
│   │   │   ├── ContactForm.tsx   # Contact form with validation
│   │   │   ├── Navigation.tsx    # Navbar with mobile drawer
│   │   │   └── Footer.tsx        # Site footer with newsletter
│   │   ├── pages/                # Route-level page components
│   │   │   ├── PropertiesPage.tsx      # Property listings + map
│   │   │   ├── PropertyDetailPage.tsx  # Single property view
│   │   │   ├── UserDashboard.tsx       # Student dashboard
│   │   │   ├── LandlordDashboard.tsx   # Landlord management
│   │   │   ├── AdminDashboard.tsx      # Admin control panel
│   │   │   ├── BlogPage.tsx / BlogPostPage.tsx
│   │   │   ├── LoginPage.tsx / SignupPage.tsx
│   │   │   └── ...
│   │   ├── context/              # React context providers
│   │   │   ├── AuthContext.tsx   # Authentication state
│   │   │   └── SavedContext.tsx  # Saved/favorited properties
│   │   ├── data/
│   │   │   └── properties.ts    # Seed property data
│   │   ├── config.ts            # All landing page content
│   │   ├── App.tsx              # Root component + routing
│   │   └── main.tsx             # Entry point
│   ├── server/                   # Express backend
│   │   ├── routes/
│   │   │   ├── auth.ts          # Login, signup, Google OAuth
│   │   │   ├── properties.ts   # CRUD for properties
│   │   │   ├── bookings.ts     # Booking management
│   │   │   ├── admin.ts        # Admin endpoints
│   │   │   ├── contact.ts      # Contact form submissions
│   │   │   └── messages.ts     # User messaging
│   │   ├── middleware/
│   │   │   ├── auth.ts         # JWT verification middleware
│   │   │   └── sanitize.ts     # Input sanitization
│   │   ├── db.ts               # PostgreSQL connection pool
│   │   ├── server.ts           # Express app entry point
│   │   ├── seed.ts             # Database seeding script
│   │   └── supabase_schema.sql # Database schema
│   ├── index.html               # HTML entry with SEO meta
│   ├── package.json
│   ├── tailwind.config.js
│   ├── vite.config.ts
│   └── vercel.json              # Vercel SPA rewrites
├── render.yaml                   # Render deployment config
├── robots.txt
├── sitemap.xml
└── vercel.json                   # Root-level Vercel config
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9
- A **Supabase** project (for the database)
- A **Google Cloud** project (for OAuth — optional)

### 1. Clone & Install

```bash
git clone https://github.com/AbhiSethiya/stutel.git
cd stutel/app
npm install
```

### 2. Configure Environment

Create `app/.env` with the following variables:

```env
# ── Database ──────────────────────────────────────
DATABASE_URL=postgresql://postgres:<password>@<host>:5432/postgres

# ── Authentication ────────────────────────────────
JWT_SECRET=your-secret-key

# ── Google OAuth (optional) ───────────────────────
GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
VITE_GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com

# ── API URL (frontend → backend) ─────────────────
VITE_API_URL=http://localhost:3001

# ── Google Maps (optional) ────────────────────────
VITE_GOOGLE_MAPS_API_KEY=your-google-maps-key
```

### 3. Set Up the Database

Run the schema in your Supabase SQL Editor:

```bash
# The schema file is at:
app/server/supabase_schema.sql
```

Then seed sample data:

```bash
npm run seed
```

### 4. Run the App

```bash
# Frontend only (port 5173)
npm run dev

# Backend only (port 3001)
npm run dev:server

# Both simultaneously
npm run dev:full
```

Open **http://localhost:5173** in your browser.

---

## 🗄️ Database Schema

The app uses **5 PostgreSQL tables** hosted on Supabase:

| Table | Description |
|---|---|
| `users` | Student, landlord, and admin accounts (with role-based access) |
| `properties` | Accommodation listings with JSONB fields for location, amenities, pricing, reviews |
| `bookings` | Room booking records with status tracking (pending → confirmed → completed) |
| `contacts` | Contact form submissions with read/reply status |
| `property_claims` | Landlord claims on existing property listings |

Row-Level Security (RLS) is enforced on all tables. See [`server/fix_rls_security.sql`](server/fix_rls_security.sql) for the policy definitions.

---

## 📡 API Reference

All endpoints are prefixed with `/api`. The backend runs on **Express 5** with Helmet security headers and rate limiting.

### Authentication (`/api/auth`)

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/signup` | Register with email/password |
| `POST` | `/login` | Login with credentials |
| `POST` | `/google` | Google OAuth login |
| `POST` | `/google/complete` | Complete Google signup with role selection |
| `GET` | `/me` | Get current user (requires JWT) |
| `PUT` | `/profile` | Update user profile |

### Properties (`/api/properties`)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | List all properties (with search & filters) |
| `GET` | `/:id` | Get property details |
| `POST` | `/` | Create a new property (landlord/admin) |
| `PUT` | `/:id` | Update property |
| `DELETE` | `/:id` | Delete property |

### Bookings (`/api/bookings`)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/` | List user's bookings |
| `POST` | `/` | Create a booking |
| `PUT` | `/:id/status` | Update booking status |

### Admin (`/api/admin`)

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/stats` | Dashboard statistics |
| `GET` | `/users` | List all users |
| `PUT` | `/users/:id/role` | Change user role |
| `GET` | `/properties` | List all properties (admin view) |
| `PUT` | `/properties/:id/verify` | Verify/unverify a property |
| `GET` | `/contacts` | List contact submissions |
| `GET` | `/bookings` | List all bookings |

### Other

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/contact` | Submit a contact form |
| `GET` | `/api/health` | Health check |

---

## 🎨 Design System

### Color Palette

| Token | Hex | Usage |
|---|---|---|
| **Fresh Cream** | `#EFE9E1` | Page background |
| **Sage Green** | `#6E8658` | Primary accent / CTA |
| **Dark Taupe** | `#57473A` | Headings, dark text |
| **Steel Blue** | `#73A1B2` | Secondary accent |
| **Champagne** | `#e6c8b7` | Warm highlights |
| **Deep Burgundy** | `#290907` | Footer / dark sections |

### Typography

| Font | Usage |
|---|---|
| **Playfair Display** | Headings, display text, decorative accents |
| **Inter** | Body text, UI labels, form fields |

### Animations

- Scroll-triggered entrance animations via `IntersectionObserver` (fade-up, slide-in-left, slide-in-right, scale-in)
- Ken Burns zoom effect on hero and carousel images
- Count-up animated statistics in the hero section
- Staggered reveal sequence (background → title → CTA → stats)
- Preloader with brand reveal and loading line

---

## 🔐 Authentication Flow

```
┌─────────────┐    ┌──────────────┐    ┌─────────────┐
│  Login Page  │───▶│ Express API  │───▶│  Supabase   │
│  (React)     │    │ /api/auth/*  │    │  PostgreSQL │
└─────────────┘    └──────────────┘    └─────────────┘
       │                  │
       │ Google OAuth     │ JWT Token
       ▼                  ▼
┌─────────────┐    ┌──────────────┐
│ Google Sign  │    │ AuthContext  │
│ In Button    │    │ (React)     │
└─────────────┘    └──────────────┘
```

- **Email/Password** — bcrypt-hashed passwords stored in Supabase
- **Google OAuth** — Credential verified server-side via `google-auth-library`
- **JWT Sessions** — Tokens stored in `localStorage`, validated on every protected request
- **Role-Based Access** — `student`, `landlord`, `admin` roles determine dashboard access and API permissions
- **Mock Mode** — When `VITE_API_URL` is unset on production, the app falls back to mock authentication for demo purposes

---

## 🚢 Deployment

### Frontend (Vercel)

The frontend is deployed as a static SPA on Vercel with client-side routing rewrites configured in `vercel.json`.

**Required environment variables on Vercel:**
- `VITE_API_URL` — Your Render backend URL (e.g. `https://stutel-api.onrender.com`)
- `VITE_GOOGLE_CLIENT_ID` — Google OAuth client ID
- `VITE_GOOGLE_MAPS_API_KEY` — Google Maps API key (optional)

### Backend (Render)

The Express API server is deployed on Render as a Node.js web service.

**Configuration is defined in `render.yaml`:**
- Build: `npm install && tsc -p tsconfig.server.json`
- Start: `node dist-server/server.js`
- Required env vars: `DATABASE_URL`, `JWT_SECRET`, `GOOGLE_CLIENT_ID`

---

## 🧪 Scripts Reference

| Script | Command | Description |
|---|---|---|
| `npm run dev` | `vite` | Start Vite dev server (frontend) |
| `npm run dev:server` | `tsx watch server/server.ts` | Start Express with hot reload |
| `npm run dev:full` | `concurrently` | Run both frontend + backend |
| `npm run build` | `vite build` | Production build |
| `npm run preview` | `vite preview` | Preview production build |
| `npm run seed` | `tsx server/seed.ts` | Seed the database |
| `npm run ingest` | `tsx server/scripts/ingest-places.ts` | Ingest place data |
| `npm run deploy` | `gh-pages -d dist` | Deploy to GitHub Pages |

---

## 🗺️ Covered University Areas

Stutel currently covers student housing near these Indore institutions:

| University | Locality |
|---|---|
| DAVV Takshashila | Bhawarkua Hub |
| SGSITS | Yashwant Niwas Road |
| Medicaps University | Rau |
| NMIMS Indore | Super Corridor |
| IPS Academy | Rajendra Nagar |
| SAGE University | Kailod Katju |
| Symbiosis (SUAS) | Airport Road |
| Oriental University | Sanwer Road |

---

## 📄 License

This project is proprietary. All rights reserved.

---

<p align="center">
  Made with ❤️ for students in Indore<br/>
  <strong>Stutel</strong> — <em>Your Home Away From Home</em>
</p>
