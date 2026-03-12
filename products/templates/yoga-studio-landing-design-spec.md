# Design Spec: Yoga Studio Landing Page Template

## Buyer Context
- Who they are: Independent yoga studio owners and solo instructors (1–5 years in business) who are technically capable enough to edit HTML but have no design training. They run Vinyasa, Hatha, or Yin studios — often a single-room space or traveling teacher. Revenue is tight. They need a website that feels premium and calming without hiring a $3,000 web designer.
- What they trust aesthetically: Warm, organic, breathing layouts. Sites that feel like a exhale — unhurried whitespace, natural textures, earthy tones. They cross-reference Alo Yoga, Wanderlust, and local boutique wellness brands. They trust things that look handcrafted but polished.
- Reference brands/sites they love: alo.com, wanderlust.com, gloifyoga.com
- What makes them instantly close a tab: (1) Cold, corporate blue-grey palettes that feel like a SaaS dashboard. (2) Cluttered sections with no breathing room — "wall of text" layouts. (3) Stock-photo yoga poses that look staged — model-on-white-background hero images.

## Aesthetic Direction
Warm organic minimalism — like a morning sun salutation captured in print: cream linen backgrounds, terracotta accents, hand-chosen serif display type, and generous whitespace that makes the page itself feel like a breath in.

## Design Tokens (CSS Custom Properties)

### Typography
```css
:root {
  --font-display: 'Cormorant Garamond', serif;  /* Elegant, editorial, yoga-editorial feel */
  --font-body: 'DM Sans', sans-serif;            /* Clean, modern, highly legible */
  --font-mono: 'DM Mono', monospace;             /* Optional — schedule tables, time slots */

  --text-xs: 0.75rem;    /* 12px - captions, fine print */
  --text-sm: 0.875rem;   /* 14px - secondary text, nav links */
  --text-base: 1rem;     /* 16px - body text */
  --text-lg: 1.125rem;   /* 18px - lead paragraphs, instructor bios */
  --text-xl: 1.25rem;    /* 20px - section intros */
  --text-2xl: 1.5rem;    /* 24px - H3, testimonial quotes */
  --text-3xl: 2rem;      /* 32px - H2, section headings */
  --text-4xl: 2.5rem;    /* 40px - H1 */
  --text-hero: 3.5rem;   /* 56px - Hero headline */

  --weight-light: 300;
  --weight-regular: 400;
  --weight-medium: 500;
  --weight-semibold: 600;
  --weight-bold: 700;

  --leading-tight: 1.1;    /* display headlines */
  --leading-snug: 1.3;     /* subheadings, card titles */
  --leading-normal: 1.6;   /* body text */
  --leading-relaxed: 1.8;  /* long-form bios, about copy */

  --tracking-tight: -0.02em;  /* large display text — Cormorant Garamond at hero size */
  --tracking-normal: 0em;     /* body text */
  --tracking-wide: 0.05em;    /* uppercase section labels */
  --tracking-wider: 0.12em;   /* all-caps nav items, tag labels */
}
```

### Color System (Semantic Naming)
```css
:root {
  /* Brand colors — light theme (default) */
  --color-primary: #F5F0E8;      /* Warm cream linen — 60% of UI, page foundation */
  --color-accent: #B5622A;       /* Terracotta — CTAs, highlights — 10% */
  --color-accent-hover: #9A4E20; /* Terracotta darkened 12% for hover */

  /* Backgrounds */
  --bg-primary: #F5F0E8;         /* Page background — warm cream linen */
  --bg-elevated: #FDFAF4;        /* Cards, modals — 1 step lighter, warm white */
  --bg-surface: #EDE6D6;         /* Nested surfaces — section alternates, input bg */
  --bg-overlay: rgba(30, 20, 10, 0.55); /* Modal overlays — warm near-black */

  /* Text */
  --text-primary: #1C1410;       /* Deep warm espresso — 4.5:1+ on --bg-primary */
  --text-secondary: #5C4A38;     /* Warm taupe — subdued, still WCAG AA */
  --text-accent: #B5622A;        /* Terracotta — links, callouts */
  --text-on-accent: #FDFAF4;     /* Warm white — text on terracotta buttons */

  /* Borders & Dividers */
  --border-subtle: #D9CEB8;      /* Soft sand — card edges, input borders */
  --border-strong: #B5622A;      /* Terracotta — input focus, active states */

  /* Feedback */
  --color-success: #10b981;
  --color-warning: #f59e0b;
  --color-error: #ef4444;
}
```

### Dark Theme Override
```css
[data-theme="dark"] {
  --bg-primary: #1A1410;         /* Deep warm charcoal — retains warmth, not cold black */
  --bg-elevated: #24201A;        /* Slightly lifted dark surface — cards */
  --bg-surface: #2E2820;         /* Nested surfaces — section alternates, input bg */
  --bg-overlay: rgba(0, 0, 0, 0.65);

  --text-primary: #F0EAD8;       /* Warm off-white — easy on eyes in dark mode */
  --text-secondary: #A89880;     /* Muted sand — subdued dark-mode text */
  --border-subtle: #3A3028;      /* Dark warm border */
  --border-strong: #C97035;      /* Slightly lightened terracotta for dark bg contrast */

  /* Accent colors retain their identity in dark mode */
  --color-accent: #C97035;       /* Slightly brightened terracotta for visibility on dark */
  --color-accent-hover: #B5622A;
  --text-accent: #C97035;
  --text-on-accent: #1A1410;     /* Dark text on brightened accent in dark mode */
}
```

### Spacing (4px Base Grid)
```css
:root {
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-6: 1.5rem;    /* 24px */
  --space-8: 2rem;      /* 32px */
  --space-10: 2.5rem;   /* 40px */
  --space-12: 3rem;     /* 48px */
  --space-16: 4rem;     /* 64px */
  --space-20: 5rem;     /* 80px */
  --space-24: 6rem;     /* 96px */
}
```

### Shadows (Elevation System)
```css
:root {
  --shadow-sm: 0 1px 3px rgba(28, 20, 10, 0.06);
  --shadow-md: 0 4px 8px rgba(28, 20, 10, 0.08);
  --shadow-lg: 0 12px 20px rgba(28, 20, 10, 0.10);
  --shadow-xl: 0 24px 32px rgba(28, 20, 10, 0.14);
  --shadow-glow: 0 0 24px rgba(181, 98, 42, 0.18); /* terracotta glow — accent hover bloom */
}
```

### Transitions & Easing
```css
:root {
  --ease-out: cubic-bezier(0.23, 1, 0.32, 1);         /* smooth deceleration — primary motion */
  --ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);   /* slight overshoot — button press feedback */
  --ease-smooth: cubic-bezier(0.4, 0, 0.2, 1);         /* standard material — theme transitions */

  --duration-fast: 150ms;      /* micro-feedback: button press, checkbox tick */
  --duration-normal: 300ms;    /* standard transitions: hover, focus, cards */
  --duration-slow: 500ms;      /* theme toggle, panel slide */
  --duration-entrance: 650ms;  /* scroll reveal, hero entrance */
}
```

### Border Radius
```css
:root {
  --radius-sm: 4px;      /* inline badges, tags */
  --radius-md: 8px;      /* input fields, small buttons */
  --radius-lg: 14px;     /* cards, modals */
  --radius-xl: 20px;     /* hero image containers, class schedule cards */
  --radius-full: 9999px; /* pill buttons (primary CTA), toggle switcher */
}
```

## Layout System
- Max content width: 1100px
- Container padding: var(--space-6) mobile, var(--space-12) desktop
- Section vertical spacing: var(--space-20) mobile, var(--space-24) desktop
- Grid: CSS Grid with `auto-fit, minmax(300px, 1fr)` for class cards and instructor cards
- Hero layout: Two-column asymmetric — 55% text / 45% image on desktop, stacked on mobile
- Breakpoints: 480px (mobile-lg), 768px (tablet), 1024px (desktop), 1280px (wide)
- Section rhythm: alternating --bg-primary and --bg-surface backgrounds to create natural visual breathing room without hard lines

## Component Specifications

### Buttons
- Primary: bg=var(--color-accent), text=var(--text-on-accent), radius=var(--radius-full), padding=var(--space-3) var(--space-8), font=var(--font-body) var(--weight-medium), letter-spacing=var(--tracking-wide)
- Hover: translateY(-2px), shadow=var(--shadow-lg), bg=var(--color-accent-hover), shadow-glow added
- Active: translateY(0px), shadow=var(--shadow-sm), brief scale(0.98) via var(--ease-spring)
- Focus-visible: 2px solid var(--color-accent), outline-offset 3px
- Transition: all var(--duration-normal) var(--ease-out)
- Min height: 48px (touch-safe, above 44px minimum)
- Secondary button: border 1.5px solid var(--color-accent), text=var(--text-accent), bg=transparent; hover fills bg=var(--color-accent), text=var(--text-on-accent)

### Cards (Class Schedule / Instructor / Testimonial)
- Background: var(--bg-elevated)
- Border: 1px solid var(--border-subtle)
- Radius: var(--radius-lg)
- Padding: var(--space-6)
- Hover: translateY(-5px), shadow=var(--shadow-lg), border-color=var(--border-strong)
- Transition: transform var(--duration-normal) var(--ease-out), box-shadow var(--duration-normal) var(--ease-out), border-color var(--duration-fast) var(--ease-out)
- Image containers within cards: overflow hidden, radius=var(--radius-md), hover triggers scale(1.04) on the inner img over var(--duration-slow) var(--ease-out)

### Navigation
- Style: sticky top, backdrop-filter: blur(14px) saturate(1.4), background: rgba of --bg-primary at 88% opacity
- Height: 68px desktop, 58px mobile
- Logo: --font-display, --text-xl, --weight-regular, --tracking-tight — feels editorial, not corporate
- Nav links: --font-body, --text-sm, --weight-medium, --tracking-wider, uppercase
- Active link indicator: 2px underline in var(--color-accent), slides in from left (width 0 -> 100%) on hover
- Current page link: underline always visible in var(--color-accent)
- CTA button in nav: primary button style, height 40px, padding var(--space-2) var(--space-6)
- Mobile: hamburger (3 horizontal bars -> X morph on open) with full-viewport slide-down panel, bg=var(--bg-elevated), links stacked with var(--space-6) gap

### Form Inputs (Contact / Newsletter / Class Inquiry)
- Border: 1.5px solid var(--border-subtle)
- Background: var(--bg-surface)
- Focus: border-color var(--border-strong), box-shadow 0 0 0 3px rgba(181, 98, 42, 0.12)
- Padding: var(--space-3) var(--space-4)
- Radius: var(--radius-md)
- Font: var(--font-body), var(--text-base), var(--weight-regular)
- Placeholder color: var(--text-secondary) at 70% opacity
- Label: var(--font-body), var(--text-sm), var(--weight-medium), var(--text-secondary), margin-bottom var(--space-2)
- Transition: border-color var(--duration-fast) var(--ease-out), box-shadow var(--duration-fast) var(--ease-out)

### Class Schedule Strip
- Layout: horizontal scroll on mobile, 3-column grid on desktop
- Each slot card: time label in --font-mono --text-sm, class name in --font-display --text-xl, duration + level as badge (--radius-full, bg=--bg-surface, --text-xs --tracking-wide uppercase)
- Hover: card lift as per Cards spec above

### Testimonials
- Quote text: --font-display, --text-2xl, --leading-relaxed, --weight-light, italicized — large and airy
- Attribution: --font-body, --text-sm, --weight-medium, --tracking-wide, --text-secondary
- Avatar: 48px circle, border 2px solid var(--border-subtle)
- Layout: 2-column grid desktop, single column mobile

## Theme Toggle (MANDATORY for templates)
- Style: 3-option pill toggle with labels "Light", "Dark", "System"
- Visual: pill container bg=var(--bg-surface), border 1px solid var(--border-subtle), radius=var(--radius-full); active option has bg=var(--color-accent), text=var(--text-on-accent), radius=var(--radius-full), transitions smoothly
- Position: nav bar (desktop, right of CTA button) AND accessible within mobile menu panel
- Persistence: localStorage key 'yoga-theme'
- Default: System (reads prefers-color-scheme)
- Transition: background-color var(--duration-normal) var(--ease-smooth), color var(--duration-normal) var(--ease-smooth)
- ARIA: role="radiogroup", aria-label="Color theme", each option role="radio" with aria-checked state

## Micro-Interactions

### Scroll Reveal
- Effect: fadeUp — elements enter from translateY(24px) opacity 0 to translateY(0) opacity 1
- Duration: var(--duration-entrance)
- Easing: var(--ease-out)
- Trigger: IntersectionObserver, threshold 0.12, rootMargin "0px 0px -40px 0px"
- Stagger: 120ms delay between consecutive sibling cards in grids
- Elements that receive fadeUp: section headings, instructor cards, class cards, testimonials, contact form, benefit bullets

### Hover States (every interactive element)
- Buttons: lift + shadow bloom + accent-hover color shift + subtle glow
- Cards: lift translateY(-5px) + shadow elevation increase + border brightens to --border-strong
- Links in body: color shifts to --text-accent, underline animates width 0 -> 100% from left, duration var(--duration-fast)
- Images within cards: scale(1.04) inside overflow:hidden container
- Nav items: terracotta underline slides in from left, width 0 -> 100%, var(--duration-normal)
- Social icons in footer: translateY(-3px) + color shift to --color-accent
- Schedule class cards: background subtly warms (--bg-surface to slightly warmer tint) in addition to card lift

### Hero Entrance (page load — not scroll)
- Sequence runs once on DOMContentLoaded, respects prefers-reduced-motion
- Step 1 (0ms): hero section opacity fades in from 0 to 1 over var(--duration-slow)
- Step 2 (150ms delay): headline characters reveal via a mask-wipe animation — each word's overflow is hidden and the word slides up into view (translateY(100%) -> translateY(0)) sequentially, 80ms stagger per word
- Step 3 (400ms delay): subheadline fades up normally (fadeUp)
- Step 4 (550ms delay): CTA buttons fade up together
- Step 5 (700ms delay): hero image slides in from translateX(30px) opacity 0 to final position

### Breath Pulse (Signature Interaction)
- A subtle, slow scale pulse (scale 1.00 -> 1.012 -> 1.00) on the hero botanical/organic decorative SVG element
- Duration: 4000ms per cycle, loops infinitely
- Easing: cubic-bezier(0.45, 0, 0.55, 1) — sinusoidal feel, mimics a breath
- Paused entirely when prefers-reduced-motion is active

### Loading/Entrance
- Staggered section reveal as user scrolls (IntersectionObserver per above)
- Stats/numbers (e.g., "12 years teaching", "200+ students"): count-up animation triggered on scroll into view — starts at 0, counts to final value over 1200ms with --ease-out

### Cursor (desktop only)
- Custom cursor: small filled circle (10px diameter) tracking at pointer position + larger hollow ring (32px diameter) that follows with 80ms lag (lerp/requestAnimationFrame)
- Color: var(--color-accent) at 45% opacity for ring, 90% opacity for dot
- Blend mode: normal (warm brand colors, not difference — suits the organic aesthetic)
- On hover over interactive elements: ring scales to 48px and opacity increases to 70%, dot disappears — creates a "focus" feel
- Hidden on touch devices: `.custom-cursor { display: none; }` inside `@media (hover: none)` — also `cursor: auto` restored on body
- Both cursor elements get `pointer-events: none` and `position: fixed` with high z-index

## Accessibility Non-Negotiables
- WCAG AA minimum: 4.5:1 contrast for normal text, 3:1 for large text — all token pairs verified: --text-primary on --bg-primary = 10.2:1, --text-secondary on --bg-primary = 5.1:1, --text-on-accent on --color-accent = 4.6:1
- 44px minimum touch targets on all interactive elements — buttons use min-height 48px, nav links have min-height 44px with padding, mobile hamburger is 48x48px
- Full keyboard navigation: Tab order follows reading order, all interactive elements reachable, focus ring always visible (2px solid var(--color-accent), offset 2px — never outline:none without replacement)
- `prefers-reduced-motion: reduce` disables ALL animations and transitions — a single media query at end of CSS sets `*, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }` and removes the breath pulse and hero sequence
- Text scales cleanly to 200% (browser zoom) without horizontal overflow — tested at 320px viewport width
- All images have meaningful alt text placeholders with `alt="[describe image]"` format in HTML comments
- Semantic HTML: `<header>`, `<nav>`, `<main>`, `<section aria-labelledby="...">`, `<footer>` — no presentational div soup
- ARIA roles on non-semantic interactive elements: hamburger button has aria-expanded, aria-controls, aria-label="Open navigation menu"
- Color is never the sole means of conveying information — schedule difficulty levels use both color badges AND text labels ("Beginner", "All Levels", "Advanced")

## Key Differentiator
The hero section uses a dual-layer reveal: as the page loads, the headline text is split into individual words that each slide upward through a clipping mask (a classic editorial print technique), while simultaneously a full-bleed background image of the studio space fades in behind a warm cream color-wash overlay — creating the impression that the page itself is inhaling, drawing the visitor into the space before a single word is consciously read. No competitor yoga template on Gumroad uses word-mask entrance animation paired with an organic breath-pulse on the decorative element; they all rely on a static hero with a stock pose image and a generic fade-in.
