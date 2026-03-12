# Serenity — Yoga Studio Landing Page Template

A premium, single-page landing page template designed for independent yoga studios, solo instructors, and wellness practitioners.

## Features

- **Light & Dark Theme** — 3-option pill toggle (Light / Dark / System) with localStorage persistence
- **Responsive Design** — Looks beautiful on mobile (375px), tablet (768px), laptop (1024px), and wide (1440px)
- **8 Polished Sections** — Hero, About, Class Schedule, Instructors, Testimonials, Pricing, Contact, Footer
- **Micro-Interactions** — Scroll reveals, hero entrance animation, custom cursor, count-up stats, card hover lifts
- **Accessible** — WCAG AA contrast ratios, keyboard navigation, `prefers-reduced-motion` support, semantic HTML, ARIA roles
- **Filterable Schedule** — Category filter for Vinyasa, Hatha, and Yin classes
- **Contact Form** — Styled form ready to connect to your backend or Formspree/Netlify Forms

## Quick Start

1. Unzip this folder
2. Open `index.html` in your browser — that's it!
3. To customize, edit the HTML text content directly
4. Replace images in `assets/` with your own studio photos
5. Update colors in the `:root` CSS variables at the top of `styles.css`

## Customization Guide

### Change Colors
Open `styles.css` and edit the CSS custom properties in the `:root` block (first 50 lines). The main ones:
- `--color-accent` — your brand color (buttons, links, highlights)
- `--bg-primary` — page background
- `--text-primary` — main text color

### Change Fonts
Edit the Google Fonts link in `index.html` `<head>` and update `--font-display` and `--font-body` in `styles.css`.

### Add Your Images
Replace the images in the `assets/` folder:
- `hero-bg.png` — hero section background (recommended: 1200×1400px)
- `instructor-1.png` — first instructor photo (recommended: 800×800px)
- `instructor-2.png` — second instructor photo (recommended: 800×800px)

### Connect the Form
The contact form currently shows a "Thank you" message on submit. To connect it to a real backend:
- **Formspree:** Add `action="https://formspree.io/f/YOUR_ID"` to the `<form>` tag
- **Netlify Forms:** Add `netlify` attribute to the `<form>` tag
- **Custom backend:** Modify the `initForm()` function in `script.js`

## Browser Support

- Chrome 80+
- Firefox 78+
- Safari 14+
- Edge 80+

## License

You may use this template for personal and commercial projects. You may not resell or redistribute the template itself.
