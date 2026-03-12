# Lean Factory — Claude Code Edition

**Status:** Phase 1 (Quality over Volume)
**Model:** Haiku for research/QA, Sonnet for builders, Sonnet for copywriter
**Cost Target:** ~$40/month OpenRouter + Claude Pro subscription
**Run Cadence:** 2-3 high-quality products/week

## Quick Start

Run one product build:
```
claude run-factory --niche "[niche-name]" --stream [templates|planners|prompts|art|ebooks]
```

All builds require:
1. ui-designer (sonnet) → design-spec.md
2. builder (sonnet) → product file + listing.json
3. copywriter (sonnet) → listing.json (final)
4. reality-checker (sonnet) → qa-verdict.md (PASS/FAIL)

## Agent Pipeline (8 agents)

| # | Agent | Model | Max Turns | Purpose |
|---|-------|-------|-----------|---------|
| 1 | trend-researcher | haiku | 6 | Find ONE niche per stream |
| 2 | ux-researcher | haiku | 6 | Validate buyer demand |
| 3 | ui-designer | **sonnet** | 8 | Design system spec (tokens, theme, micro-interactions) |
| 4 | template/planner/prompt/ebook-builder | **sonnet** | 15 | Build product (implement spec verbatim) |
| 5 | copywriter | **sonnet** | 5 | Listing copy (premium positioning) |
| 6 | brand-guardian | haiku | 4 | Brand compliance check |
| 7 | legal-compliance-checker | haiku | 4 | Legal/IP check |
| 8 | reality-checker | **sonnet** | 8 | QA gate (FAIL by default) |

## Quality Standards (Non-Negotiable)

### Templates ($49–$79)
- ✅ Design tokens (CSS custom properties, 4px grid, dark/light theme)
- ✅ Theme toggle (3 options: Light/Dark/System with localStorage)
- ✅ Every interactive element has hover + focus-visible + active state
- ✅ Scroll reveal animations (IntersectionObserver + stagger)
- ✅ Custom cursor (desktop only, hidden on touch)
- ✅ prefers-reduced-motion respected
- ✅ WCAG AA contrast, 44px touch targets, semantic HTML
- ❌ FAIL: hardcoded colors/spacing, flat hover states, broken mobile, no theme toggle

### Planners ($19–$39)
- ✅ 4+ Notion database definitions with 5+ properties each
- ✅ Sample data (5+ rows per database)
- ✅ AI prompt for Notion automation
- ✅ Quick start guide

### Prompts ($19–$49)
- ✅ 50+ production-ready prompts in category files
- ✅ [VARIABLE] syntax throughout
- ✅ README + quick-start guide

### Art Packs ($15–$29)
- ✅ 12 Midjourney prompts
- ✅ Style reference + color palette
- ✅ Mockup strategy

### eBooks ($15–$29)
- ✅ 1,500+ words, 5 required sections
- ✅ No placeholder text ([INSERT, TBD, TODO)
- ✅ Cover design brief

## File Structure
```
products/
├── templates/        {niche-slug}.html, {niche-slug}-listing.json, {niche-slug}-design-spec.md
├── planners/         {niche-slug}.md, {niche-slug}-listing.json
├── prompts/          {niche-slug}/, {niche-slug}-listing.json
├── art/              {niche-slug}.zip, {niche-slug}-listing.json
└── ebooks/           {niche-slug}.md, {niche-slug}-listing.json

logs/
├── niche-brief.json
├── published.json
└── approvals/        {niche-slug}-qa-verdict.md, {niche-slug}-brand-review.md, {niche-slug}-legal-review.md
```

## Brand Guidelines
- **Voice:** Knowledgeable friend, no hype, outcome-focused
- **Visual:** Google Fonts only, semantic color naming, 4px grid, 3+ shadow levels
- **Pricing:** Templates $49–$79, Planners $19–$39, Prompts $19–$49, Art $15–$29, eBooks $15–$29
- **Never ship:** Theme toggle-less templates, hardcoded colors, broken mobile, <1500-word eBooks, <50-prompt packs

## Key Decision: Design Tokens
UI-Designer produces a spec with:
- Typography scale (--text-xs to --text-hero)
- Color system (--color-primary, --bg-primary, --text-primary, etc.)
- Spacing scale (--space-1 to --space-24, 4px base)
- Shadow levels (--shadow-sm, --shadow-md, --shadow-lg)
- Easing curves (cubic-bezier values)
- Dark theme overrides ([data-theme="dark"])

Builder implements this spec verbatim — ZERO independent design decisions.

## Reality Checker Scoring
- **100%:** PASS (verify hard)
- **90–99%:** CONDITIONAL PASS
- **<90%:** FAIL (specific fixes required)

Checks for: design tokens, hardcoded values, hover states, theme system, accessibility, responsive, code cleanliness.
