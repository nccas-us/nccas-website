# NCCAS Website — Claude Code Project Guide

## 🚀 Current Implementation Status

### React Landing Page (LIVE)

**Location**: `nccas-landing/` directory
**Status**: ✅ Built and running on http://localhost:5173/
**Stack**: Vite + React + CSS Modules
**Type**: Single-page landing site

#### What's Implemented

**Built Components:**
- ✅ Responsive header with navigation (sticky, mobile hamburger menu)
- ✅ Hero section with gradient background and CTA buttons
- ✅ About section with 4 feature cards (Cultural Events, Community Support, Youth Programs, Senior Services)
- ✅ Photo gallery with 9 images, modal lightbox, prev/next navigation
- ✅ Contact form with React Hook Form validation (ready for FormSpree)
- ✅ Footer with organization info and contact details
- ✅ Full mobile responsiveness (320px - 1920px)

**Tech Stack:**
- Build Tool: Vite
- Framework: React 18
- Styling: CSS Modules
- Forms: React Hook Form
- Smooth Scrolling: React Scroll
- Deployment Ready: Netlify/Vercel

**Brand Implementation:**
- Primary Color: #C8102E (Red)
- Secondary Color: #002868 (Navy)
- Accent Color: #FFD700 (Gold)
- Organization: NCCAS / 北卡华人大联盟
- Logo: Custom NCCAS logo in header

**File Structure:**
```
nccas-landing/
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.jsx (with logo image)
│   │   │   ├── Footer.jsx
│   │   │   └── Layout.jsx
│   │   ├── sections/
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Gallery.jsx (with modal)
│   │   │   └── ContactForm.jsx (FormSpree ready)
│   │   └── ui/
│   │       ├── Button.jsx
│   │       ├── Section.jsx
│   │       └── Modal.jsx
│   ├── styles/ (CSS Modules)
│   ├── assets/
│   │   ├── images/
│   │   │   ├── NCCAS logo Chinese.png
│   │   │   └── gallery/ (placeholder images)
│   │   └── data/
│   │       └── galleryImages.js
│   └── utils/
│       └── constants.js (brand colors, org info)
└── package.json
```

**Development Commands:**
```bash
cd nccas-landing
npm run dev          # Start dev server at localhost:5173
npm run build        # Production build
npm run preview      # Preview production build
```

**Next Steps for Landing Page:**
1. Setup FormSpree account and update endpoint in ContactForm.jsx:27
2. Replace placeholder gallery images with real event photos
3. Customize content in constants.js and section components
4. Build and deploy to Netlify or Vercel

---

## 📋 Future Enhancement: Next.js Full Website

**Status**: Planned for future implementation
**Organization**: North Carolina Chinese American Society (NCCAS) / 北卡华人协会
**Type**: Newly registered nonprofit (501(c)(3) application pending — do NOT claim tax-deductibility anywhere)
**Planned Stack**: Next.js 14 (App Router), TypeScript, Tailwind CSS
**Planned Deployment**: Vercel
**Language**: Bilingual — English (primary) + Simplified Chinese (secondary)
**i18n Library**: `next-intl`

---

## Site Structure

```
nccas-website/
├── app/
│   ├── [locale]/                    # en | zh
│   │   ├── layout.tsx
│   │   ├── page.tsx                 # Home
│   │   ├── about/
│   │   │   └── page.tsx             # About NCCAS
│   │   ├── events/
│   │   │   ├── page.tsx             # Events list
│   │   │   └── [slug]/page.tsx      # Event detail
│   │   ├── news/
│   │   │   ├── page.tsx             # News list
│   │   │   └── [slug]/page.tsx      # News article
│   │   ├── membership/
│   │   │   └── page.tsx             # Join / membership tiers
│   │   ├── donate/
│   │   │   └── page.tsx             # Donate (⚠️ no tax-deductibility claims)
│   │   ├── programs/
│   │   │   └── page.tsx             # Community programs overview
│   │   ├── gallery/
│   │   │   └── page.tsx             # Photo gallery
│   │   └── contact/
│   │       └── page.tsx             # Contact form
│   └── api/
│       └── contact/route.ts         # Contact form API endpoint
├── components/
│   ├── layout/
│   │   ├── Header.tsx               # Nav + language switcher
│   │   ├── Footer.tsx
│   │   └── MobileMenu.tsx
│   ├── home/
│   │   ├── Hero.tsx
│   │   ├── MissionStatement.tsx
│   │   ├── FeaturedEvents.tsx
│   │   ├── NewsHighlights.tsx
│   │   └── CallToAction.tsx         # Join / Donate CTA strip
│   ├── events/
│   │   ├── EventCard.tsx
│   │   └── EventList.tsx
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   └── LanguageSwitcher.tsx
│   └── forms/
│       └── ContactForm.tsx
├── content/                         # Markdown / JSON content files
│   ├── en/
│   │   ├── events/
│   │   └── news/
│   └── zh/
│       ├── events/
│       └── news/
├── messages/                        # i18n translation strings
│   ├── en.json
│   └── zh.json
├── public/
│   ├── images/
│   └── logos/
├── lib/
│   ├── content.ts                   # MDX / content helpers
│   └── utils.ts
├── middleware.ts                    # next-intl locale routing
├── next.config.ts
├── tailwind.config.ts
└── CLAUDE.md                        # ← this file
```

---

## Page-by-Page Specs

### `/` — Home
- Full-width hero with NCCAS name, tagline in both languages, and a background image
- Mission statement section (2–3 sentences, EN + ZH)
- Featured upcoming events (3 cards max)
- Recent news highlights (2–3 items)
- CTA strip: "Join Us" button + "Support Us" button (no tax language)

### `/about` — About NCCAS
- Organization history and founding story
- Mission & vision
- Board of directors / leadership team with photos and titles
- Nonprofit status note: "NCCAS is a registered nonprofit organization. We are in the process of applying for IRS 501(c)(3) tax-exempt status."
- Community partnerships

### `/events` — Events
- List of upcoming and past events with date, title, location, image
- Filter by: upcoming / past
- Each event links to a detail page with full description, registration info, and photo gallery

### `/news` — News & Announcements
- Blog-style news feed (MDX-based)
- Tags: Community, Events, Announcements, Press
- Article detail page with author, date, share buttons

### `/membership` — Join NCCAS
- Why become a member
- Membership tiers (e.g., Individual, Family, Student, Corporate)
- Benefits list per tier
- Online membership form (name, email, tier selection)
- Placeholder for payment processing (Stripe integration planned)

### `/donate` — Donate / Support Us
⚠️ **LEGAL REQUIREMENT**: Do NOT mention tax deductions, tax-exempt status, or "tax-deductible donation" anywhere on this page or in any related copy until the IRS 501(c)(3) determination letter is received.

- Headline: "Support Our Community"
- Description of how donations are used
- Donation amount selector (preset amounts + custom)
- Placeholder for payment processing (Stripe integration planned)
- Acceptable language: "Your generous contribution supports our programs and community initiatives."

### `/programs` — Community Programs
- Overview of NCCAS programs (e.g., Cultural Events, Language Classes, Youth Programs, Senior Support)
- Each program card: icon, title, short description, "Learn More" link

### `/gallery` — Photo Gallery
- Masonry or grid photo gallery
- Filterable by event/year
- Lightbox on click

### `/contact` — Contact
- Contact form (name, email, subject, message)
- NCCAS mailing address
- Email address
- Social media links (WeChat, Facebook, etc.)

---

## Design System

### Brand Colors
```css
--color-primary:   #C8102E;   /* Red — energy, Chinese cultural reference */
--color-secondary: #002868;   /* Navy — trustworthiness, NC flag nod */
--color-accent:    #FFD700;   /* Gold — celebration, warmth */
--color-bg:        #FAFAF8;   /* Off-white */
--color-text:      #1A1A2E;   /* Near-black */
```

### Typography
- **Display / Headings**: `Noto Serif` (supports both Latin and CJK characters beautifully)
- **Body**: `Noto Sans` (excellent bilingual readability)
- Both from Google Fonts; Noto family ensures consistent CJK rendering without font fallback issues

### Spacing & Layout
- Max content width: `1200px`
- Mobile-first responsive design
- Section vertical padding: `py-16` (desktop), `py-10` (mobile)

---

## i18n Implementation

Use `next-intl` with locale-based routing (`/en/...` and `/zh/...`).

```
messages/en.json   → all English UI strings
messages/zh.json   → all Chinese UI strings
```

- Default locale: `en`
- Language switcher in the header (globe icon + "EN | 中文")
- Content (events, news) stored as separate locale files under `content/en/` and `content/zh/`
- Dates formatted with locale-aware `Intl.DateTimeFormat`

---

## Content Strategy

Content is managed via **Markdown / MDX files** in `/content/`. No CMS needed at launch. Format:

```markdown
---
title: "Spring Festival Gala 2025"
titleZh: "2025春节晚会"
date: "2025-01-25"
location: "Raleigh Convention Center"
image: "/images/events/spring-gala-2025.jpg"
tags: ["gala", "cultural"]
---

Event description here...
```

This allows Claude Code to easily create and edit content without a database.

---

## Tech Stack Details

| Concern | Choice | Notes |
|---|---|---|
| Framework | Next.js 14 (App Router) | SSG for most pages |
| Language | TypeScript | Strict mode enabled |
| Styling | Tailwind CSS v3 | Custom theme in `tailwind.config.ts` |
| i18n | `next-intl` | Locale routing + translations |
| Content | MDX via `next-mdx-remote` | Events, news articles |
| Forms | React Hook Form + Zod | Validation |
| Email | Resend (or Nodemailer) | Contact form submissions |
| Images | `next/image` | Optimized images |
| Deployment | Vercel | Auto-deploy from GitHub main branch |
| Analytics | Vercel Analytics | Privacy-friendly, no cookie consent needed |
| Payments | Stripe (future) | Membership + donate pages — not in v1 |

---

## Development Commands

```bash
npm run dev          # Start dev server at localhost:3000
npm run build        # Production build
npm run lint         # ESLint
npm run type-check   # tsc --noEmit
```

---

## Phase Plan

### Phase 1 — MVP (Launch)
- [ ] Project scaffold: Next.js + TypeScript + Tailwind + next-intl
- [ ] Layout: Header (with language switcher) + Footer
- [ ] Home page
- [ ] About page
- [ ] Events list + detail pages (MDX)
- [ ] Contact page with working form (Resend)
- [ ] Deploy to Vercel, connect custom domain

### Phase 2 — Content & Community
- [ ] News / announcements section
- [ ] Photo gallery
- [ ] Programs overview page
- [ ] Membership page (form, no payment yet)
- [ ] Donate page (no tax-deductibility language)

### Phase 3 — Payments & Growth (after 501(c)(3) approval)
- [ ] Stripe integration for membership fees
- [ ] Stripe integration for donations
- [ ] Update donate page copy to include tax-deductibility statement ONLY after IRS determination letter received
- [ ] Member portal (optional)

---

## ⚠️ Legal & Compliance Reminders

1. **Tax-deductibility**: Do NOT add "tax-deductible" language to the donate page, any fundraising emails, or any other copy until NCCAS receives its IRS 501(c)(3) determination letter.
2. **Privacy**: If collecting emails or member data, add a simple Privacy Policy page.
3. **Nonprofit disclosure**: The footer should include: "NCCAS is a nonprofit organization. | 北卡华人协会是一家非营利组织。"

---

## File Naming Conventions

- Components: `PascalCase.tsx` (e.g., `EventCard.tsx`)
- Pages: `page.tsx` (Next.js App Router convention)
- Utilities: `camelCase.ts`
- Content files: `kebab-case.mdx` (e.g., `spring-gala-2025.mdx`)
- Images: `kebab-case.jpg` organized under `/public/images/<section>/`

---

## Key Contacts / Context

- Organization: North Carolina Chinese American Society (NCCAS) / 北卡华人协会
- Based in: Raleigh, NC
- Target audience: Chinese Americans in North Carolina; bilingual (English + Mandarin)
- Primary community activities: Cultural events, Chinese New Year galas, community advocacy, youth and senior programs
