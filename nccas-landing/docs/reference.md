# Reference

## Architecture Decisions

| Decision | Rationale |
|----------|-----------|
| Vite over CRA | Faster dev server, modern tooling |
| CSS Modules over Tailwind | No build overhead, simpler for small project |
| Email links, no contact form | No backend or form service to maintain |
| Hash routing | Works on any static host, no router dependency |
| No TypeScript | Faster dev, less complexity for small project |

Breakpoints: mobile-first, 768px (tablet), 1024px (desktop), 1280px (large).

## How-To Recipes

**Pages**: the home page (`src/pages/Home.jsx`) is a short overview. About, Leadership, Events and Gallery are full pages at `#/about`, `#/leadership`, `#/events`, `#/gallery` (`SECTION_PAGES` in `App.jsx`). `#/sponsors` and `#/contact` scroll to home-page sections; `#/past-events`, `#/upcoming-events` and upcoming-event ids scroll within the events page. Use `HashLink` for internal links.

**Add a page to the menu**: create `src/components/sections/Name.jsx` + `src/styles/Name.module.css`, add it to `SECTION_PAGES` in `App.jsx` and `NAV_IDS` in `Header.jsx`, and add its label under `nav` in `en.js`/`zh.js`.

**Add a sponsor**: add an entry to its level in `src/assets/data/sponsors.js` with the name in both languages, plus an optional `url` and `logo` (WebP). Empty levels are hidden.

**Update events**: edit JSX in `Events.jsx` directly. Swap flyer by replacing image file and updating import. The home hero shows the next event: text is under `hero` in `en.js`/`zh.js`, the poster and links are in `Hero.jsx`, and the countdown times are in `constants.js`. The photos under Highlights are listed in `Home.jsx`.

**Add an upcoming event**: add a card with an `id` under Upcoming Events in `Events.jsx`, an entry with that `id` in `UPCOMING_EVENTS` in `constants.js` (shows under Events ▸ Upcoming Events in the header; the group is hidden when the list is empty), and the label under `nav.upcomingEventItems` in `en.js`/`zh.js`. When the event is over, remove the `UPCOMING_EVENTS` entry and labels, move the card under Past Events, and update the home hero, countdown and Get Involved card; if no events are left, show `t.events.stayTuned` again.

**Add a past-event page**: pages are hash-routed (`#/events/<slug>`, see `src/utils/useHashRoute.js`) — no router dependency or host rewrites needed. Create `src/pages/Name.jsx` built from the shared blocks in `src/pages/RecapParts.jsx` (styles in `src/styles/EventRecap.module.css`, text under its own i18n key), add its path to `PAST_EVENT_PAGES` in `constants.js` (shows under Events ▸ Past Events in the header), map the path to the component in `RECAP_PAGES` in `App.jsx`, and add the label under `nav.pastEventPages` in `en.js`/`zh.js`.

**Update gallery**: photos are grouped by event in `galleryImages.js`. Add WebP files to `src/assets/images/gallery/` and add an event entry (or photos to an existing one) with bilingual titles/captions. Convert every photo to WebP first (~1600px long side, quality ~75); all site images use WebP.

**Change brand colors**: edit CSS variables in `src/styles/index.css`.

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Dev server won't start | `rm -rf node_modules package-lock.json && npm install` |
| Images not loading | Paths must start with `/src/assets/...`; clear browser cache |
| Flyer cropped | Check `object-fit: contain` in `Events.module.css` |
| CSS not applying | Verify CSS Module import + `styles.` prefix |
| Hooks not firing | Restart session — hooks activate if `.claude/` existed at start |

## Deployment

```bash
npm run build   # produces dist/
# Upload dist/ to Netlify (drag-drop or git integration) or Vercel
```

## Future Enhancements

- Bilingual support (English/Chinese)
- Multi-event calendar
- News/blog, membership registration
- Donation (Stripe), admin dashboard
- Migration path: Next.js for full features
