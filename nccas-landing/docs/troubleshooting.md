# Troubleshooting & Operations

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Dev server won't start | `rm -rf node_modules package-lock.json && npm install` |
| Images not loading | Paths must start with `/src/assets/...`; clear browser cache |
| Flyer image cropped | Check `object-fit: contain` and no `max-height` on `.flyerWrapper` in `Events.module.css` |
| Form not submitting | Check FormSpree endpoint; see browser console |
| CSS not applying | Verify CSS Module import + `styles.` prefix + variable defined in `index.css` |
| Hooks not firing | Open `/hooks` menu or restart session — hooks only activate if `.claude/` existed at session start |

---

## Git Workflow

```bash
git add .
git commit -m "feat: description

- change 1
- change 2

Co-Authored-By: Claude Sonnet 4.6 <noreply@anthropic.com>"
git push origin main
```

Commit types: `feat` `fix` `docs` `style` `refactor` `test` `chore`

---

## Deployment

```bash
npm run build
# Upload dist/ to Netlify or Vercel
```

See [DEPLOYMENT.md](../DEPLOYMENT.md) for full instructions.

---

## Accessibility Requirements

All components must:
- Use semantic HTML (`<header>`, `<nav>`, `<main>`, `<footer>`)
- Include ARIA labels, keyboard navigation, focus indicators
- Include alt text; maintain WCAG AA color contrast

Performance targets: `loading="lazy"` on below-fold images, bundle <500KB, Lighthouse 90+ across all metrics.
