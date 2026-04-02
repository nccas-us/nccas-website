# NCCAS Landing Page

A modern, responsive React landing page for the North Carolina Chinese American Society (NCCAS / 北卡华人大联盟).

## 🌟 Features

- **Responsive Design** - Optimized for mobile, tablet, and desktop (320px - 1920px)
- **Smooth Navigation** - Sticky header with smooth scrolling to sections
- **Photo Gallery** - Interactive gallery with modal lightbox and navigation
- **Contact Form** - Validated form with React Hook Form (FormSpree ready)
- **Mobile-First** - Hamburger menu for mobile devices
- **Brand Styling** - NCCAS brand colors throughout (Red #C8102E, Navy #002868, Gold #FFD700)
- **Accessibility** - Semantic HTML, keyboard navigation, ARIA labels

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit http://localhost:5173/ to view the site.

## 📁 Project Structure

```
nccas-landing/
├── src/
│   ├── components/
│   │   ├── layout/          # Header, Footer, Layout
│   │   ├── sections/        # Hero, About, Gallery, ContactForm
│   │   └── ui/              # Reusable components (Button, Modal, Section)
│   ├── styles/              # CSS Modules
│   ├── assets/
│   │   ├── images/          # Logo and gallery images
│   │   └── data/            # Gallery data configuration
│   ├── utils/
│   │   └── constants.js     # Brand colors, org info, nav links
│   ├── App.jsx              # Main app component
│   └── main.jsx             # Entry point
├── public/                  # Static assets
└── package.json
```

## 🛠️ Tech Stack

- **Build Tool**: Vite
- **Framework**: React 18
- **Styling**: CSS Modules (scoped styles)
- **Forms**: React Hook Form (validation)
- **Navigation**: React Scroll (smooth scrolling)
- **Deployment**: Netlify/Vercel ready

## 📝 Configuration

### Update Organization Info

Edit `src/utils/constants.js`:

```javascript
export const ORG_INFO = {
  name: 'Your Organization Name',
  nameChinese: '您的组织名称',
  abbreviation: 'ABBR',
  tagline: 'Your tagline here',
  email: 'contact@example.org',
  phone: '(123) 456-7890',
  location: 'City, State',
  mission: 'Your mission statement...'
};
```

### Setup Contact Form (FormSpree)

1. Sign up at https://formspree.io/
2. Create a new form and get your endpoint
3. Update `src/components/sections/ContactForm.jsx` line 27:
   ```javascript
   const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';
   ```
4. Uncomment the fetch code (lines 30-39)
5. Remove the setTimeout demo code (line 25)

### Add Real Gallery Images

1. Add your event photos to `src/assets/images/gallery/`
2. Update `src/assets/data/galleryImages.js`:
   ```javascript
   export const galleryImages = [
     {
       id: 1,
       src: '/src/assets/images/gallery/your-image.jpg',
       alt: 'Event description',
       caption: 'Event name and date'
     },
     // Add more images...
   ];
   ```

### Customize Content

- **Hero Section**: Edit `src/components/sections/Hero.jsx`
- **About Section**: Edit `src/components/sections/About.jsx`
- **Footer**: Edit `src/components/layout/Footer.jsx`

## 🎨 Brand Colors

```css
Primary:   #C8102E  /* Red - Energy, cultural reference */
Secondary: #002868  /* Navy - Trust, professional */
Accent:    #FFD700  /* Gold - Celebration, warmth */
```

## 🚢 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

### Deploy to Netlify

**Option 1: Drag and Drop**
1. Run `npm run build`
2. Go to https://app.netlify.com/drop
3. Drag the `dist` folder to deploy

**Option 2: Git Integration (Recommended)**
1. Push your code to GitHub
2. Connect Netlify to your repository
3. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy!

### Deploy to Vercel

1. Push your code to GitHub
2. Go to https://vercel.com/
3. Import your repository
4. Vercel auto-detects Vite settings
5. Deploy!

## ✅ Testing Checklist

### Functional Testing
- [ ] All navigation links scroll to correct sections
- [ ] Mobile menu opens and closes properly
- [ ] Contact form validation works (try invalid inputs)
- [ ] Contact form submits successfully
- [ ] Gallery images open in modal
- [ ] Modal navigation (prev/next) works
- [ ] ESC key closes modal
- [ ] Click outside modal closes it

### Responsive Testing
Test on these viewports:
- [ ] Mobile: 375px (iPhone SE)
- [ ] Mobile: 390px (iPhone 12/13)
- [ ] Tablet: 768px (iPad)
- [ ] Desktop: 1024px
- [ ] Desktop: 1440px
- [ ] Large: 1920px

### Browser Testing
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)
- [ ] Mobile browsers (iOS Safari, Chrome Mobile)

### Accessibility Testing
- [ ] Tab through entire page with keyboard
- [ ] Focus indicators are visible
- [ ] Form errors are announced
- [ ] All images have alt text
- [ ] Color contrast meets WCAG AA

## 🔧 Maintenance

### Update Dependencies

```bash
# Check for outdated packages
npm outdated

# Update dependencies
npm update

# Update to latest versions (use with caution)
npx npm-check-updates -u
npm install
```

### Add New Sections

1. Create component in `src/components/sections/`
2. Create corresponding CSS module in `src/styles/`
3. Import and add to `src/App.jsx`
4. Add navigation link to `src/utils/constants.js` (NAV_LINKS)

## 📊 Performance

- Lazy loading for gallery images
- Optimized CSS (scoped modules)
- Fast Vite build process
- Target: Lighthouse score 90+

## 🐛 Troubleshooting

### Development server won't start
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Images not loading
- Check image paths are correct
- Ensure images are in `src/assets/images/`
- Use relative imports in components

### Form not submitting
- Check FormSpree endpoint is correct
- Verify CORS settings in FormSpree dashboard
- Check browser console for errors

## 📄 License

This project was created for the North Carolina Chinese American Society (NCCAS).

## 🤝 Contributing

For major changes, please discuss with the NCCAS team first.

## 📞 Support

For questions about this website, contact:
- Email: contact@nccas.org
- Location: Raleigh, North Carolina

---

Built with ❤️ for the NCCAS community
