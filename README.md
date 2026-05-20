# RoadMate - Smart Vehicle Companion 🚗

![RoadMate Logo](https://img.shields.io/badge/RoadMate-Production%20Ready-blue)
![Next.js](https://img.shields.io/badge/Next.js-15.3-black)
![Firebase](https://img.shields.io/badge/Firebase-11.9-orange)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)

## 🎯 Quick Demo Start

```bash
npm install
npm run dev
```

**Demo Login:** `demo@roadmate.com` / `demo123`

**See [DEMO.md](./DEMO.md) for complete prototype guide!**

---

## 🚗 Overview

RoadMate is a comprehensive vehicle management platform that helps users maintain their vehicles, track expenses, set reminders, find fuel/charging stations, and access emergency roadside assistance. Built with modern web technologies for a seamless user experience.

## ✨ Key Features

### 🔐 Authentication & User Management
- **Firebase Authentication** with email/password and Google Sign-In
- Secure user profiles with customizable preferences
- Password reset functionality
- Protected routes and authorization

### 🚙 Vehicle Management
- Add and manage multiple vehicles (2W, 4W, EV)
- Vehicle details with images and documentation
- Edit and delete vehicle information
- Vehicle-specific expense tracking

### 📊 Digital Logbook
- Track fuel, service, repair, and other expenses
- Automated cost analysis and insights
- Cost per kilometer calculations
- Distance tracking via odometer readings

### 🔔 Smart Reminders
- Insurance renewal reminders
- PUC (Pollution Under Control) certificate alerts
- Service due date notifications
- Customizable reminder settings

### ⛽ AI-Powered Fuel/Charge Locator
- Google Genkit AI integration
- Find nearby fuel stations and EV charging points
- Live availability information
- Optimal route suggestions
- Distance and estimated time calculations

### 🆘 SOS & Roadside Assistance
- Emergency mechanic requests
- Towing service locator
- Puncture repair assistance
- Medical emergency support
- Real-time location sharing

### 🏥 Vehicle Health Monitoring
- Live diagnostic dashboard
- Tire pressure monitoring
- Engine oil level tracking
- Coolant temperature checks
- Battery voltage status

### 🔧 Service Booking
- Book general service, denting & painting
- Car wash and detailing
- Battery replacement
- Insurance claim assistance

### 👨‍💼 Admin Dashboard
- Vendor management and approval
- SOS request monitoring
- Revenue analytics
- Service booking statistics

## 🛠️ Tech Stack

### Frontend
- **Next.js 15.3** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - High-quality UI components
- **Framer Motion** - Smooth animations
- **React Leaflet** - Interactive maps
- **Recharts** - Data visualization

### Backend & Services
- **Firebase Authentication** - User management
- **Cloud Firestore** - NoSQL database
- **Firebase Storage** - File uploads
- **Google Genkit AI** - AI-powered features
- **Google Gemini 1.5 Flash** - LLM integration

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm/yarn/pnpm
- Firebase project with Authentication, Firestore, and Storage enabled
- Google AI API key (for Genkit)

### Setup Steps

1. **Clone the repository**
```bash
git clone https://github.com/AadityaHande/roadmate.git
cd roadmate
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**

Create a `.env.local` file in the root directory (see `.env.example`):

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
GOOGLE_GENAI_API_KEY=your_google_ai_api_key
```

4. **Run the development server**

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) in your browser.

## 📝 Available Scripts

- `npm run dev` - Start development server on port 9002
- `npm run build` - Build production bundle
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run typecheck` - Type check TypeScript
- `npm run genkit:dev` - Start Genkit AI development server

## 🏗️ Project Structure

```
roadmate/
├── src/
│   ├── app/                    # Next.js app router pages
│   ├── ai/                     # AI/Genkit flows
│   ├── components/             # React components
│   ├── contexts/               # React contexts
│   ├── hooks/                  # Custom hooks
│   └── lib/                    # Utilities
├── docs/                       # Documentation
├── .env.example                # Environment template
└── package.json                # Dependencies
```

## 🚀 Deployment

See [DEPLOYMENT.md](docs/DEPLOYMENT.md) for detailed deployment instructions.

Quick deploy options:
- **Vercel** (Recommended)
- Firebase Hosting
- Docker
- AWS/DigitalOcean

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Aaditya Hande**
- GitHub: [@AadityaHande](https://github.com/AadityaHande)

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/)
- [Firebase](https://firebase.google.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Google Genkit](https://firebase.google.com/products/genkit)

---

Made with ❤️ for vehicle owners everywhere
