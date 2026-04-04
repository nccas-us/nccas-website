# NCCAS Landing Page

React SPA (Vite) for North Carolina Chinese American Society (北卡华人大联盟). Production-ready. Repo: https://github.com/nccas-us/nccas-website.git

**Docs**: [architecture.md](docs/architecture.md) | [how-to.md](docs/how-to.md) | [troubleshooting.md](docs/troubleshooting.md) | [DEPLOYMENT.md](DEPLOYMENT.md)

---

## Project Structure

```
nccas-landing/
├── src/
│   ├── components/
│   │   ├── layout/         # Header, Footer, Layout
│   │   ├── sections/       # Hero, About, Gallery, ContactForm
│   │   └── ui/             # Button, Section, Modal
│   ├── styles/             # CSS Modules (one per component)
│   ├── assets/
│   │   ├── images/gallery/ # Event photos
│   │   └── data/galleryImages.js
│   ├── utils/constants.js  # Brand colors, org info, nav links
│   ├── App.jsx
│   └── main.jsx
└── public/
```

---

## Dev Commands

```bash
npm run dev      # → http://localhost:5173
npm run build    # → dist/
npm run preview
npm run lint
```

---

## Key Config Files

- **`src/utils/constants.js`** — single source of truth for org info, brand colors, nav links
- **`src/assets/data/galleryImages.js`** — gallery photo config
- **`src/components/sections/ContactForm.jsx` line 27** — FormSpree endpoint (`YOUR_FORM_ID` must be replaced before form works)
- **`src/styles/index.css`** — all CSS variables (colors, spacing, etc.)

---

## Legal

- NCCAS is a registered nonprofit; 501(c)(3) pending — do NOT mention tax-deductibility
- Footer must say "NCCAS is a nonprofit organization"
- Contact: info.nccas@gmail.com
