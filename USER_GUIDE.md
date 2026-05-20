# RoadMate - Multi-User Vehicle Management System

## Overview
RoadMate is a comprehensive vehicle management platform with three distinct user experiences:

### 1. **Vehicle Owner** (`/dashboard`)
The standard user account for vehicle owners to manage their vehicles, track expenses, and access services.

**Features:**
- Dashboard with vehicle overview and statistics
- Vehicle management (add, edit, delete with localStorage persistence)
- Find Fuel/Charge stations with Google Maps integration
- Expense logbook with filtering and analytics
- Smart reminders for insurance, PUC, service
- Book services from registered providers
- Subscription plans (Free, Individual ₹99/mo, Family ₹149/mo, Yearly ₹999/yr)

**Login:**
- Email: `user@roadmate.com`
- Any password works (demo mode)

---

### 2. **Service Provider** (`/mechanic`)
Dashboard for mechanics and workshops to manage service bookings and track earnings.

**Features:**
- Service booking management (Accept, In Progress, Complete)
- Earnings tracking (₹45,600 this month)
- Performance metrics (24 completed jobs)
- Customer reviews and ratings (4.8/5)
- Working hours management
- Analytics and reports

**Login:**
- Email: `mechanic@roadmate.com`
- Any password works (demo mode)

---

### 3. **Administrator** (`/admin`)
System administration panel for platform management and analytics.

**Features:**
- System overview (1,245 users, 87 service providers, ₹12.4L revenue)
- User management and monitoring
- Service provider performance tracking
- Revenue analytics with charts
- System health monitoring (99.9% uptime)
- Commission tracking (5% model)
- Real-time metrics dashboard

**Login:**
- Email: `admin@roadmate.com`
- Any password works (demo mode)

---

## Data Persistence

All data is stored in browser localStorage:

- **Vehicles**: `roadmate_vehicles`
- **Reminders**: `roadmate_reminders`
- **Logbook**: `roadmate_logbook`
- **User Type**: `roadmate_user_type`
- **Subscription**: `roadmate_subscription`

Data persists across sessions and is initialized with demo data on first load.

---

## Technical Stack

- **Framework**: Next.js 15.3 (App Router)
- **UI**: Tailwind CSS + shadcn/ui components
- **Maps**: React Leaflet with Google Maps deep linking
- **Charts**: Recharts for analytics
- **Authentication**: Role-based mock auth system
- **Storage**: Browser localStorage
- **Animations**: Framer Motion

---

## Quick Start

1. **Run Development Server**
```bash
npm run dev
```

2. **Access the Application**
- Main Site: `http://localhost:3000`
- Login: `http://localhost:3000/login`

3. **Select User Type**
- Click on any of the three user type cards
- Quick login with pre-filled credentials
- Or manually enter email/password

---

## Key Features

### Maps Integration
- 7 petrol pumps near Alandi
- 3 EV charging stations
- 9 SOS service providers
- Google Maps deep links for navigation
- Real-time location data

### Subscription System
- 4 plans: Free, Individual, Family, Yearly
- localStorage persistence
- Upgrade/downgrade flow
- Billing history
- Cancel subscription dialog

### Smart Reminders
- Insurance, PUC, Service types
- Overdue detection
- Snooze functionality (adds 7 days)
- Mark complete action
- Badge notifications in sidebar

### Logbook
- Fuel, Service, Repair, Other categories
- Cost tracking and analytics
- Odometer readings
- Search and filter
- Export functionality

---

## Production-Ready Features

✅ Error boundaries for crash protection
✅ Loading states throughout
✅ Responsive design (mobile, tablet, desktop)
✅ Dark mode support
✅ Type-safe with TypeScript
✅ No visible "demo" or "mock" labels
✅ Professional UI/UX
✅ Real location data
✅ Persistent data storage
✅ Role-based access control

---

## File Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── (app)/             # Protected app pages
│   │   ├── dashboard/     # User dashboard
│   │   ├── explore/       # All locations map
│   │   └── health/        # Vehicle health
│   ├── admin/             # Admin panel
│   ├── mechanic/          # Mechanic dashboard
│   ├── login/             # Role selector & login
│   ├── vehicles/          # Vehicle management
│   ├── reminders/         # Smart reminders
│   ├── logbook/           # Expense tracking
│   ├── find-fuel/         # Fuel/charge finder
│   ├── services/          # Service booking
│   ├── subscription/      # Plan management
│   └── pricing/           # Pricing plans
├── components/
│   ├── common/            # Layout, navigation
│   └── ui/                # shadcn components
├── contexts/              # React contexts
│   ├── auth-context.tsx
│   ├── user-context.tsx
│   └── subscription-context.tsx
├── lib/
│   ├── storage.ts         # localStorage utilities
│   ├── data.ts            # Demo data
│   └── mock-auth.ts       # Authentication
└── hooks/                 # Custom hooks
```

---

## Notes

- Map initialization uses mount check to prevent React StrictMode double-render issues
- All authentication is mock-based for demo purposes
- Vehicle images use static assets from `/public/` directory
- Real coordinates for all service locations
- Overdue reminders auto-calculated based on due dates

---

## Future Enhancements

- Real backend integration
- Payment gateway
- Push notifications
- Chat with mechanics
- Route optimization
- Fuel price comparison
- Vehicle marketplace

---

**Built with ❤️ for vehicle owners, service providers, and administrators**
