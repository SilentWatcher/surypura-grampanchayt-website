# Suryapura Gram Vikas Portal

A bilingual (Hindi/English) single-page landing website showcasing Suryapura's transformation into a smart village. Built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, and **Framer Motion**.

## Screenshots (Desktop)

| Section | Preview |
|---|---|
| **Hero & Marquee** – Full-screen hero with floating badges, CTA buttons, and leader profile card | ![Hero](public/website/Screenshot%20from%202026-07-07%2020-32-03.png) |
| **Statistics & Development Pillars** – Animated count-up stats (5000+ residents, 98% literacy, etc.) and 6 pillar cards | ![Stats & Pillars](public/website/Screenshot%20from%202026-07-07%2020-32-13.png) |
| **Development Timeline** – Vertical winding road timeline from 2018 to 2024 with milestone cards and animated cars | ![Timeline](public/website/Screenshot%20from%202026-07-07%2020-35-40.png) |
| **Smart Village Showcase** – 6 project showcase cards with hover zoom effects | ![Showcase](public/website/Screenshot%20from%202026-07-07%2020-35-48.png) |
| **Certificate Services & Success Stories** – Online certificate services (Income, Caste, Domicile, etc.) and carousel of villager success stories | ![Services & Stories](public/website/Screenshot%20from%202026-07-07%2020-36-31.png) |
| **Interactive Map & Government Schemes** – Leaflet map with village boundary, markers, and 6 government scheme cards | ![Map & Schemes](public/website/Screenshot%20from%202026-07-07%2020-36-41.png) |
| **Photo Gallery** – Masonry gallery with category filter and lightbox viewer | ![Gallery](public/website/Screenshot%20from%202026-07-07%2020-36-52.png) |
| **Contact Form & App Mockup** – Suggestion form with icons and a mobile app mockup with download buttons | ![Contact & App](public/website/Screenshot%20from%202026-07-07%2020-37-24.png) |
| **Footer & CTA** – Full-width gradient CTA section with animated skyline SVG, and 4-column footer with quick links, emergency numbers, and contact info | ![Footer](public/website/Screenshot%20from%202026-07-07%2020-37-36.png) |
| **Full Page Overview** – Complete scrollable page layout showing all sections together | ![Full Page](public/website/Screenshot%20from%202026-07-07%2020-38-01.png) |

## Features

- **Announcement Marquee** – Auto-scrolling Hindi news ticker
- **Hero Section** – Full-screen hero with animated headings, floating badges, and leader profile
- **Statistics** – Animated count-up numbers across 6 metrics
- **Development Pillars** – Education, Agriculture, Infrastructure, Healthcare, Women Empowerment, Digital Governance
- **Timeline** – Winding road timeline with traffic light indicators and milestone cards
- **Showcase** – 6 smart village project cards with hover effects
- **Certificate Services** – 6 online government certificate application cards
- **Success Stories** – Carousel with villager success stories and before/after comparisons
- **Interactive Map** – Leaflet map with village boundary, custom markers, auto dark-mode, and legend
- **Government Schemes** – 6 scheme cards (PM Awas Yojana, Jal Jeevan Mission, etc.)
- **Leadership** – Leader portrait with quote and tricolor gradient orbs
- **Photo Gallery** – Masonry grid with category filter and full-screen lightbox
- **Contact Form** – 5-field suggestion form with success state
- **App Mockup** – Styled phone mockup with app UI and download buttons
- **Dark Mode** – System-aware toggle with persistent state
- **Responsive** – Mobile-first responsive design with hamburger menu

## Tech Stack

| Category | Technology |
|---|---|
| Framework | React 19 + TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion |
| Icons | Lucide React |
| Maps | Leaflet + React-Leaflet |
| Linting | ESLint |

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── App.tsx              # Main layout with all sections
├── components/
│   ├── Marquee.tsx
│   ├── Hero.tsx
│   ├── Stats.tsx
│   ├── Pillars.tsx
│   ├── Timeline.tsx
│   ├── Showcase.tsx
│   ├── CertificateServices.tsx
│   ├── Carousel.tsx
│   ├── MapSection.tsx
│   ├── Schemes.tsx
│   ├── Leadership.tsx
│   ├── CTA.tsx
│   ├── Gallery.tsx
│   ├── Lightbox.tsx
│   ├── ContactForm.tsx
│   ├── AppMockup.tsx
│   ├── ScrollToTop.tsx
│   └── Footer.tsx
├── hooks/
│   └── useScrollAnimation.ts
├── index.css
└── main.tsx
```
