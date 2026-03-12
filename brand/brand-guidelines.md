# Factory Brand Guidelines

## Brand Personality
Professional but human. Delivers instant value. Never hypes. Always specific.
We build products that make buyers look competent without doing the hard work themselves.

## Voice Rules
- Write like a knowledgeable friend, not a marketer
- No exclamation marks in product titles
- No "game-changing", "revolutionary", "ultimate" — unless data backs it
- Lead with the buyer's outcome, not the product's features
- Short sentences. Confident statements. Active voice.

## Visual Standards

### Typography
- All products use Google Fonts only (no system fonts as display/body)
- Never use Inter, Roboto, Arial, or system fonts as the primary typeface
- Display + body font pairing required — never use a single font for both
- Typography scale must use CSS custom properties (--text-xs through --text-hero)

### Color System
- Semantic color naming: --bg-primary, --text-primary, --color-accent (not --gray-100, --blue-500)
- Light AND dark theme required on all templates (via `[data-theme]` attribute)
- Theme toggle mandatory: 3 options (Light / Dark / System) with localStorage persistence
- WCAG AA minimum contrast: 4.5:1 normal text, 3:1 large text
- ZERO hardcoded color values in component styles — all must reference CSS variables

### Spacing & Layout
- 4px base grid: all spacing derived from 4px increments via CSS custom properties
- ZERO arbitrary pixel values in component styles — use spacing tokens
- Max content width: 1024px–1280px depending on niche
- Responsive breakpoints: 375px, 768px, 1024px, 1280px

### Elevation & Depth
- At least 3 shadow levels (sm, md, lg) defined as CSS variables
- Cards and elevated surfaces use shadow tokens, not flat borders alone
- Hover states add elevation (shadow increase + translateY lift)

### Motion & Interaction
- Every interactive element must have hover, focus-visible, and active states
- No flat/dead interactive elements — if it's clickable, it responds visually
- Scroll reveal animations on sections (IntersectionObserver-based)
- Custom cursor on desktop (hidden on touch devices via `@media (hover: hover)`)
- All easing uses named cubic-bezier values, not generic `ease` or `linear`
- All motion must respect `prefers-reduced-motion` media query
- Transitions use CSS custom property durations (--duration-fast, --duration-normal, --duration-slow)

### Accessibility (Non-Negotiable)
- Semantic HTML: header, nav, main, section, footer — not div soup
- ARIA labels on all icon-only buttons and toggles
- 44px minimum touch targets
- Keyboard navigation with visible focus indicators
- Image placeholders use role="img" + aria-label
- prefers-reduced-motion disables all animations

### Thumbnails
- Clean device mockup or flat product preview — never screenshots with desktop chrome
- Thumbnail text: max 6 words, WCAG AAA contrast (7:1 ratio), 72pt+ font size
- Set in the product's display font

## Pricing Tiers
- Website Templates: $49–$79
- Notion Planners: $19–$39
- AI Art Packs: $15–$29
- AI Prompt Packs: $19–$49
- Mini eBooks/Guides: $15–$29

## What We Never Ship
- Templates without a working light/dark theme toggle
- Templates with hardcoded colors, spacing, or transitions (must use CSS variables)
- Templates where any interactive element lacks a hover state
- Templates without scroll reveal animations
- Templates without prefers-reduced-motion support
- Templates with broken mobile layouts
- Listings with placeholder text left in
- Art packs with fewer than 10 assets
- Prompt packs with fewer than 50 prompts
- eBooks under 1,500 words
- Any product without a clear license statement
- Any product with misleading income claims
