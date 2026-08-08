# Sentinel Enterprise Trust Intelligence Platform

A production-ready Enterprise Trust Intelligence Platform built with Next.js 15, React 19, TypeScript, and Tailwind CSS.

## 🚀 Overview

Sentinel is an AI-powered Trust & Safety platform designed for modern digital marketplaces. It provides comprehensive counterfeit detection, review intelligence, and fraud investigation capabilities using explainable AI.

## ✨ Features

### Completed Phases

- **Phase 1:** Frontend Foundation & Design System
- **Phase 2:** Reusable Component Library
- **Phase 3:** Landing Page
- **Phase 4:** Authentication Module
- **Phase 5:** Enterprise Dashboard
- **Phase 6:** Product Analysis Workspace
- **Phase 7:** Review Intelligence Workspace
- **Phase 8:** Investigation Workspace
- **Phase 9:** Enterprise Analytics Center
- **Phase 10:** Settings & Administration
- **Phase 11:** User Profile & Account Center
- **Phase 12:** Production Polish & Optimization

### Key Capabilities

- **Dashboard:** Enterprise command center with real-time KPIs and STIL™ lifecycle visualization
- **Product Analysis:** AI-powered counterfeit detection with explainable evidence
- **Review Intelligence:** Fake review detection with behavioral analysis
- **Investigations:** Complete case management with AI assistance
- **Analytics:** Business intelligence platform with charts and reports
- **Settings:** Enterprise administration console
- **Profile:** User account management with activity tracking

## 🛠️ Tech Stack

- **Framework:** Next.js 15 (Turbopack)
- **UI Library:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Components:** shadcn/ui
- **Animations:** Framer Motion
- **Charts:** Recharts
- **Icons:** Lucide React
- **Forms:** React Hook Form
- **State:** React Context + Zustand
- **Theme:** next-themes

## 📁 Project Structure

```
frontend/
├── src/
│   ├── app/                          # Next.js app directory
│   │   ├── (auth)/                  # Authentication pages
│   │   ├── (landing)/               # Landing page
│   │   ├── dashboard/               # Dashboard pages
│   │   │   ├── analytics/
│   │   │   ├── investigations/
│   │   │   ├── products/
│   │   │   ├── profile/
│   │   │   ├── reviews/
│   │   │   └── settings/
│   │   ├── globals.css             # Global styles
│   │   ├── utilities.css           # Utility classes
│   │   └── layout.tsx              # Root layout
│   ├── components/
│   │   ├── dashboard/             # Dashboard components
│   │   ├── landing/               # Landing page components
│   │   ├── layout/                # Layout components
│   │   ├── providers/             # Context providers
│   │   ├── sentinel/              # Sentinel-specific components
│   │   └── ui/                    # shadcn/ui components
│   └── lib/                       # Utilities
├── public/                         # Static assets
└── package.json
```

## 🎨 Design System

### Color Philosophy

**Light Mode:** Clean whites with deep navy text, electric blue accents
**Dark Mode:** Deep navy base, luminous blue-cyan accents, glass surfaces

### Semantic Colors

- **Primary:** Electric Blue (oklch(0.55 0.19 255))
- **Success:** Green (oklch(0.6 0.18 145))
- **Warning:** Amber (oklch(0.75 0.16 70))
- **Destructive:** Red (oklch(0.58 0.22 25))

### Components

- **SentinelCard:** Glass-morphism card with backdrop blur
- **KPI Cards:** Premium metric cards with animations
- **Trust Indicators:** Visual trust/risk assessment
- **Evidence Cards:** Expandable evidence presentation
- **STIL Pipeline:** Animated lifecycle visualization

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

## 📱 Pages

### Public Pages

- **Landing Page:** `/` - Marketing homepage
- **Login:** `/login` - Authentication
- **Forgot Password:** `/forgot-password` - Password recovery
- **Reset Password:** `/reset-password` - Password reset
- **Email Verified:** `/email-verified` - Verification success
- **Account Locked:** `/account-locked` - Security page
- **Unauthorized:** `/unauthorized` - 403 error page

### Dashboard Pages

- **Dashboard:** `/dashboard` - Main command center
- **Product Analysis:** `/dashboard/products` - Product counterfeit detection
- **Review Analysis:** `/dashboard/reviews` - Review authenticity analysis
- **Investigations:** `/dashboard/investigations` - Case management
- **Analytics:** `/dashboard/analytics` - Business intelligence
- **Settings:** `/dashboard/settings` - Administration
- **Profile:** `/dashboard/profile` - User account

## 🎯 Key Features

### STIL™ Pipeline

Sentinel's Trust Intelligence Lifecycle:
1. **Observe** - Data collection
2. **Analyze** - Pattern recognition
3. **Correlate** - Evidence correlation
4. **Evaluate** - Trust assessment
5. **Explain** - AI reasoning
6. **Validate** - Human verification
7. **Learn** - Continuous improvement

### Explainable AI

- Transparent decision logic
- Evidence-driven recommendations
- Confidence metrics
- Visual reasoning chains

### Enterprise Features

- Role-based access control
- Audit logging
- Session management
- 2FA support
- Organization management
- API key management

## 🔒 Security Features

- Error boundary for graceful failure handling
- Input validation
- XSS protection
- CSRF protection
- Secure headers

## ♿ Accessibility

- WCAG compliant
- Keyboard navigation
- ARIA labels
- Focus states
- Screen reader support
- Reduced motion support
- High contrast mode

## 📊 Performance

- Code splitting
- Lazy loading
- Image optimization
- Static generation
- Server components
- Optimized bundle size

## 🧪 Testing

```bash
npm run test
```

## 📝 Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 🚀 Deployment

### Vercel

```bash
vercel deploy
```

### Docker

```bash
docker build -t sentinel .
docker run -p 3000:3000 sentinel
```

## 📄 License

Proprietary - All rights reserved

## 👥 Team

Trust & Safety Engineering Team

## 🙏 Acknowledgments

- shadcn/ui for the component library
- Tailwind CSS for the styling system
- Framer Motion for animations
- Recharts for data visualization
- Lucide for icons
