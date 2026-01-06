# Dokter Oh - Creative Event Organizer Website

"We Cure Boring Events!" - A modern, playful multi-page website for Dokter Oh event organizer.

## Tech Stack

- React 18
- Vite
- TailwindCSS v4
- React Router DOM v6
- Framer Motion
- Lucide React Icons

## Features

- Multi-page website with smooth page transitions
- Playful Memphis-inspired design
- Responsive mobile-first design
- Animated components with Framer Motion
- Portfolio masonry grid with filtering
- Contact form
- Package comparison cards

## Pages

- **Home** (`/`) - Hero, services, portfolio highlights, testimonials
- **Services** (`/services`) - Detailed service offerings with process flow
- **Portfolio** (`/portfolio`) - Masonry grid with filtering and modal details
- **Packages** (`/packages`) - Pricing packages with comparison table
- **About** (`/about`) - Company story, team, values, timeline
- **Testimonials** (`/testimonials`) - Client testimonials and ratings
- **Contact** (`/contact`) - Contact form and quick contact options

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment to Vercel

### Option 1: Vercel Dashboard
1. Go to [vercel.com](https://vercel.com)
2. Import this repository
3. Vercel will auto-detect Vite and configure the build settings
4. Click "Deploy"

### Option 2: Vercel CLI
```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy to production
vercel --prod
```

## Project Structure

```
src/
├── components/       # Reusable components (Navbar, Footer)
├── data/            # Static data (portfolio, services, etc.)
├── pages/           # Page components
├── index.css        # Global styles + TailwindCSS
├── App.jsx          # Main app with routing
└── main.jsx         # Entry point
```

## Brand Colors

- Primary Red: `#EF4444`
- Secondary Yellow: `#FBBF24`
- Accent Blue: `#3B82F6`
- Background Cream: `#FFFBEB`

## Fonts

- Heading: Bangers (Google Fonts)
- Body: Poppins (Google Fonts)

---

Created with care by [Creativism](https://creativism.id)
