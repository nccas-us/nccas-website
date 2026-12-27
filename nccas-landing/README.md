# NCCAS Landing Page

A modern, responsive React landing page for the North Carolina Chinese American Society (NCCAS / 北卡华人大联盟).

## Features

- Responsive design optimized for mobile, tablet, and desktop (320px - 1920px)
- Sticky header with smooth scrolling navigation
- Interactive photo gallery with modal lightbox
- Sponsor section and email contact links
- Mobile-first with hamburger menu
- NCCAS brand colors: Red #C8102E, Navy #002868, Gold #FFD700
- Semantic HTML, keyboard navigation, ARIA labels

## Quick Start

```bash
npm install
npm run dev
```

Visit http://localhost:5173/

## Tech Stack

- **Build**: Vite
- **Framework**: React 18
- **Styling**: CSS Modules
- **Navigation**: hash routes (`src/App.jsx`)

## Project Structure

```
src/
├── components/
│   ├── layout/      # Header, Footer, Layout
│   ├── sections/    # Hero, Sponsors, About, Leadership, Events, Gallery
│   └── ui/          # Button, Modal, Section
├── styles/          # CSS Modules (one per component)
├── assets/          # Images and data
├── utils/           # constants.js (brand config)
├── App.jsx          # Main app
└── main.jsx         # Entry point
```

## Configuration

- **Org info & colors**: `src/utils/constants.js`
- **Gallery photos**: `src/assets/data/galleryImages.js`
- **Sponsors**: `src/assets/data/sponsors.js`
- **CSS variables**: `src/styles/index.css`

## Deployment

```bash
npm run build
# Deploy dist/ to Netlify or Vercel
```

## License

Created for the North Carolina Chinese American Society (NCCAS). NCCAS is a nonprofit organization.

## Support

Email: info.nccas@gmail.com | Location: Raleigh, North Carolina
