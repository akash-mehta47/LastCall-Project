# LastCall - Smart Food Waste Reduction Platform

A production-grade UI prototype for a smart food waste reduction and last-minute food clearance platform for restaurants.

## Features

- **Landing Page**: Hero section, how it works flow, benefits, live clearance feed, trust & safety
- **Consumer Deals Page**: Interactive map UI, filterable deal listings, countdown timers, modal details
- **Restaurant Dashboard**: Metrics overview, AI surplus predictions, auto-discount controls, clearance listings, analytics charts
- **Dark/Light Mode**: Full theme toggle support
- **Fully Responsive**: Mobile-first design that works on all devices

## Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 3
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Routing**: React Router DOM

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit `http://localhost:5173` in your browser.

### Production Build

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Modal.tsx
│   ├── Navbar.tsx
│   └── ThemeToggle.tsx
├── contexts/        # React contexts
│   └── ThemeContext.tsx
├── pages/           # Page components
│   ├── LandingPage.tsx
│   ├── DealsPage.tsx
│   └── DashboardPage.tsx
├── types/           # TypeScript type definitions
│   └── index.ts
├── utils/           # Utility functions and mock data
│   └── mockData.ts
├── App.tsx          # Main app component
└── main.tsx         # Entry point
```

## Features Breakdown

### Landing Page (/)

- Hero section with gradient background
- 3-step "How It Works" section
- Restaurant benefits showcase
- Live clearance feed preview
- Trust & safety information
- Footer with links

### Consumer Deals (/deals)

- Mock map UI showing nearby deals
- Advanced filters (distance, price, dietary preferences)
- Deal cards with countdown timers
- Modal with detailed deal information
- Real-time availability updates

### Restaurant Dashboard (/dashboard)

- Sidebar navigation
- Metrics cards (revenue, food saved, active deals, waste reduction)
- AI surplus prediction panel with auto-discount toggle
- Clearance listings table with status indicators
- Weekly analytics charts (revenue, food saved, deals)
- Quick actions panel

## Design Principles

- Professional SaaS aesthetic (Stripe/Linear/Notion inspired)
- Soft shadows and rounded corners
- Smooth hover effects and transitions
- Mobile-first responsive design
- Accessible color contrast
- No placeholder text - all realistic mock data

## Deployment

This project is ready to deploy on:

- Vercel
- Netlify
- Any static hosting service

Simply run `npm run build` and upload the `dist` folder.

## Note

This is a static frontend prototype with no backend, authentication, or real APIs. All data is mock but realistic for demonstration purposes.
