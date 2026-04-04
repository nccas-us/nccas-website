# How-To Guide

## Add a New Section

1. Create `src/components/sections/Programs.jsx` and `src/styles/Programs.module.css`
2. Import and add to `App.jsx`:
   ```jsx
   import Programs from './components/sections/Programs';
   // Inside <Layout>: <Hero /><About /><Programs /><Gallery /><ContactForm />
   ```
3. If it needs a nav link, add to `NAV_LINKS` in `src/utils/constants.js`

---

## Update Gallery Images

1. Add photos to `src/assets/images/gallery/`
2. Update `src/assets/data/galleryImages.js`:
   ```js
   { id: 1, src: '/src/assets/images/gallery/event.jpg', alt: 'Description', caption: 'Event - Jan 25, 2024' }
   ```
   Tips: compress first (TinyPNG), 800×600px, JPG for photos / PNG for graphics

---

## Change Brand Colors

Edit `src/styles/index.css`:
```css
:root {
  --color-primary: #C8102E;
  --color-secondary: #002868;
  --color-accent: #FFD700;
}
```

---

## Add a Contact Form Field

In `src/components/sections/ContactForm.jsx`:
```jsx
<div className={styles.formGroup}>
  <label htmlFor="company">Company</label>
  <input type="text" id="company" {...register('company', { required: 'Required' })} />
</div>
```
Field submits automatically with the rest of the form data to FormSpree.

---

## Activate FormSpree (form currently in demo mode)

1. Sign up at formspree.io, create a form, copy the endpoint
2. In `ContactForm.jsx` line 27: replace `YOUR_FORM_ID`
3. Uncomment fetch code (lines 30–39)
4. Remove demo `setTimeout` (line 25)
