# Architecture

## Technical Decisions

| Decision | Rationale |
|----------|-----------|
| Vite over CRA | Faster dev server, modern tooling |
| CSS Modules over Tailwind | No build overhead, simpler for small project |
| React Hook Form | Best perf, minimal re-renders, built-in validation |
| FormSpree | No backend, free tier, spam protection |
| React Scroll | Smooth scrolling, no jQuery |
| No TypeScript | Faster dev, less complexity for small project |

---

## Component API

### `<Button>`
```jsx
<Button variant="primary|secondary|accent|outline|ghost" size="small|medium|large" type="button|submit" onClick={fn} disabled={false}>
  Label
</Button>
```

### `<Section>`
```jsx
<Section id="about" background="white|light|primary|secondary" size="small|medium|large">
  {children}
</Section>
```

### `<Modal>`
```jsx
<Modal isOpen={bool} onClose={fn}>
  <img src="..." alt="..." />
</Modal>
```

---

## Styling

**CSS Modules**: `Header.jsx` → `Header.module.css` → `import styles from '../../styles/Header.module.css'` → `className={styles.headerContainer}`

**Breakpoints**:
```css
/* Mobile default → Tablet 768px+ → Desktop 1024px+ → Large 1280px+ */
@media (min-width: 768px) { }
@media (min-width: 1024px) { }
@media (min-width: 1280px) { }
```

**CSS Variables** (defined in `src/styles/index.css`):
```css
var(--color-primary)    /* #C8102E red */
var(--color-secondary)  /* #002868 navy */
var(--color-accent)     /* #FFD700 gold */
var(--spacing-md)
var(--border-radius)
var(--transition-fast)
```

---

## Future Enhancements

- [ ] Bilingual support (English/Chinese)
- [ ] Event calendar, news/blog, membership registration
- [ ] Donation (Stripe), admin dashboard, analytics

Migration path: full features → Next.js version.
