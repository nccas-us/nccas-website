# NCCAS Landing Page

React SPA (Vite) for NCCAS (北卡华人大联盟). Repo: https://github.com/nccas-us/nccas-website.git

## Workflow (MANDATORY for all changes)

1. **Propose** — describe what changes, why, and what files are affected
2. **Plan** — list execution steps, edge cases, and potential regressions
3. **Approve** — STOP and wait for user approval before writing any code
4. **Implement** — make the changes
5. **Test** — run `npm run lint` and `npm run build`; verify in browser if UI changed
6. **Commit** — conventional commit (`feat|fix|docs|style|refactor|chore`), push only if user approves

## Commands

`npm run dev` (localhost:5173) | `npm run build` | `npm run lint` | `npm run preview`

## Key Files

- `src/utils/constants.js` — org info, brand colors, nav links (single source of truth)
- `src/assets/data/galleryImages.js` — gallery photo config
- `src/components/sections/ContactForm.jsx:27` — FormSpree endpoint (replace `YOUR_FORM_ID`)
- `src/styles/index.css` — CSS variables (colors, spacing, breakpoints)
- `src/App.jsx` — section order: Hero > About > Events > Gallery > Contact

## Legal

- 501(c)(3) approved (EIN 41-2848915) — still do NOT mention tax-deductibility unless the user asks
- Footer must say "NCCAS is a nonprofit organization"
- Contact: info.nccas@gmail.com · 113 Brookbank Hill Pl, Cary, NC 27519 (`ORG_INFO` in constants.js)

## Reference

See [docs/reference.md](docs/reference.md) for architecture decisions, how-to recipes, and troubleshooting.
