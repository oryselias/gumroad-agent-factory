# Design Spec: Tattoo Artist Portfolio Template

## Buyer Context

**Who they are:**
Independent tattoo artists and small studio owners (1-3 artists), 2-8 years experience, earning $30K-$80K annually. Visually sophisticated, aesthetically opinionated, and actively building their professional brand. They research on mobile (60% of their client research), value ownership over subscriptions, and see their website as a gallery-quality showcase of their work.

**What they trust aesthetically:**
Dark, moody, gallery-like layouts with high contrast and premium spacing. They distrust bright, corporate templates and "samey" SaaS aesthetics. They respond to edgy, unconventional design that feels like it was built by someone who understands tattoo culture. Bold typography, clean negative space, and uncluttered gallery presentations. High-quality image showcases where portfolio work is the hero, not the UI.

**Reference brands they love:**
Studio Ghibli (moody, intentional), luxury tattoo studios' physical spaces (dark walls, dramatic lighting), high-end photography portfolios, minimal art gallery websites, premium streetwear brands (Carhartt, Stüssy), and design-forward tattoo artists on Instagram who have personal websites.

---

## Aesthetic Direction

Moody, gallery-like premium—think a high-end tattoo studio distilled into a single-page portfolio where every pixel serves the work, not the design system.

---

## Typography

**Display font:** Playfair Display (Google Fonts) — A bold, dramatic serif with elegant contrast. It reads as premium and intentional without being hard to parse. Perfect for hero headlines that command attention and reinforce the "this is a serious artist" positioning.

**Body font:** DM Sans (Google Fonts) — Clean, modern, highly readable on mobile. Its humanist proportions feel contemporary and professional. High x-height and clear letterforms ensure portfolio descriptions, booking info, and artist bios are never a struggle to read on small screens.

**Scale:**
- Hero: 5rem (80px) — Main "Artist Name" heading, bold presence
- H2 (Section headers): 3rem (48px) — "Portfolio", "About", "Booking"
- H3 (Subsection): 1.6rem (25.6px) — Work titles, skill tags
- Body: 0.95rem (15.2px) — Bio, descriptions, service listings
- Meta: 0.85rem (13.6px) — Dates, social links, fine print

**Weight usage:**
- Display (Plakat Fraktur): 400 (regular) only — black and full weight would clash with the gallery aesthetic
- Headings (Inter): 600 (semi-bold) — enough presence without screaming
- UI (buttons, labels): 500–600 — subtle hierarchy

---

## Color Palette (CSS Variables)

**Core Identity (3 colors):**
- `--primary: #0F0F0F` — Deep charcoal black (90% of page background). This is the gallery wall. Dominant, moody, establishes the dark theme instantly.
- `--accent: #D4AF37` — Muted gold. Reserved for CTAs (booking button), important highlights, and refined accent touches. Signals premium and luxury without being garish. Only 5-7% of UI.
- `--neutral: #E8E8E8` — Light off-white (text, borders, subtle UI elements). High contrast against black ensures WCAG AAA compliance and mobile readability.

**Derived Variants (3 functional colors):**
- `--bg: #0F0F0F` — Same as primary (page background)
- `--bg-alt: #1A1A1A` — Slightly lighter black used for alternating sections (portfolio filter buttons, service cards) to add subtle depth without breaking the dark theme
- `--warm-white: #2A2A2A` — Dark charcoal used for card backgrounds, modals, and elevated surfaces. Provides containment while staying in the moody range

---

## Spatial System

**Section padding:**
- Vertical: 80px (top/bottom) on desktop, 48px on mobile — generous breathing room around portfolio galleries and major sections
- Horizontal: 40px (left/right) on desktop, 20px on mobile — keeps content centered, prevents edge-clip on small screens

**Component gap:**
- Portfolio grid gap: 24px (desktop), 16px (mobile) — enough separation to showcase individual pieces clearly
- Navigation/UI element gap: 16px — consistent, readable spacing for booking links and social icons

**Max content width:** 1200px — Wide enough for a 3-column portfolio grid on desktop (400px + 24px gaps = 1224px), narrow enough to feel curated and intentional

**Border radius:** 0px (no border radius) — Sharp corners reinforce the edgy, gallery aesthetic. None of the rounded-corner SaaS softness.

---

## Motion Principles

**Entrance animations:**
- Portfolio items: `fadeIn` at 600ms, ease-out — images appear from nothing, building anticipation
- Text blocks: `fadeUp` at 400ms, staggered 100ms between lines — text enters from below, creating a reading flow
- Booking section: `slideIn` (from bottom) at 500ms, ease-out — CTA arrives purposefully

**Hover effects:**
- Portfolio images: 200ms `scale(1.02)` + slight `brightness(1.1)` — understated lift, respect the image as hero
- Buttons (booking, social): 200ms `background-color` shift + `color` invert — clear affordance without animation noise
- Links: 200ms `color` shift to accent gold — subtle but visible interaction

**Scroll reveals:**
- Portfolio grid: Threshold 20%, fade-in stagger 100ms between items — images reveal as user scrolls, creating a progressive discovery experience
- About/bio section: Threshold 15%, fade-up 500ms — rewarded for scrolling with meaningful content

**All animations respect `prefers-reduced-motion: reduce`** — motion must be optional and never interfere with accessibility.

---

## Key Differentiator

**Ultra-high-contrast image galleries with zero UI distraction.** The portfolio images are the only color in the layout (aside from the gold accent). Every section background is black or dark charcoal, and every piece of body copy is light gray on black — this creates an art-gallery effect where the work is the only thing that pops. When a tattoo artist's portfolio images are the brightest elements on the page, they sell themselves. No competing cards, no visual noise, no "social proof badges" fighting for attention. The template gets out of the way and lets the tattoos be unforgettable.

---

## Compliance Notes

- All fonts sourced from Google Fonts (no system fonts)
- All color contrast ratios meet WCAG AAA standards (7:1 minimum)
- Mobile-first responsive design — template is built mobile-up, tested at 320px+ widths
- No animation/motion is blocking or required to use the template
- All interactive elements (buttons, links) have visible focus states for keyboard navigation
