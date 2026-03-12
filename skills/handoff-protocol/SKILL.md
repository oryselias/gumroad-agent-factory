---
name: handoff-protocol
description: How to hand off frontend work to Antigravity via the inbox/outbox system
---

# Handoff Protocol Skill

This skill defines how Claude Code sends frontend work to Antigravity (the frontend design agent) and receives completed builds back.

## Architecture

```
gumroad-agent-factory/          ← Claude Code's workspace
└── handoff/
    ├── inbox/                  ← DROP specs here for Antigravity
    │   └── {project}-spec.md
    └── outbox/                 ← Antigravity DELIVERS builds here
        └── {project}/
            ├── index.html
            ├── styles.css
            ├── script.js
            └── assets/

frontend-studio/                ← Antigravity's workspace (SEPARATE)
├── skills/frontend-standards/  ← Antigravity's aesthetic rulebook
├── brand/tokens.css            ← Shared design tokens
├── builds/                     ← Where Antigravity works
└── references/                 ← Inspiration materials
```

## Sending Work (Claude Code → Antigravity)

### Step 1: Write the Design Spec

Create `handoff/inbox/{project-slug}-spec.md` with the following structure:

```markdown
# Design Spec: {Project Name}

## Buyer Context
- Who they are: (one paragraph)
- What they trust aesthetically: (specific colors, fonts, vibes)
- Reference sites: (2-3 URLs Antigravity can crawl)
- What makes them close the tab: (anti-patterns to avoid)

## Aesthetic Direction
(One sentence capturing the mood — e.g., "Warm organic minimalism like a morning sun salutation")

## Design Tokens
(CSS custom properties for colors, typography, spacing — OR write "Use default brand/tokens.css")

## Sections (in order)
1. Hero — (describe layout, CTA text, image direction)
2. About — (what content goes here)
3. ... etc.

## Copy / Text Content (RECOMMENDED)
- Hero headline: "..."
- Hero subheadline: "..."
- About paragraph: "..."
(Pre-written copy dramatically improves output quality)

## Image Direction (RECOMMENDED)
- Hero: "Soft-lit yoga studio, natural light, plants, warm wood floors"
- Instructor cards: "Headshot style, warm lighting, natural backgrounds"
(One-liner per section so Antigravity can generate images on the mark)

## Component Specs (OPTIONAL — for complex builds)
(Button styles, card specs, nav behavior, form inputs)

## Micro-Interactions (OPTIONAL)
(Scroll reveals, hover states, entrance animations)

## Must-Have Features
- [ ] Light/dark theme toggle
- [ ] Mobile responsive
- [ ] WCAG AA accessible
```

### Step 2: Optionally Add Research

If buyer research exists, also copy it to `handoff/inbox/{project-slug}-research.md`.

### Step 3: Notify the User

Tell the user: *"The design spec for {project} is ready in `handoff/inbox/`. You can now open Antigravity and ask it to build."*

## Receiving Work (Antigravity → Claude Code)

### Step 1: Check the Outbox

Look in `handoff/outbox/{project-slug}/` for the completed build.

### Step 2: Validate the Delivery

Verify the outbox folder contains:
- `index.html` — entry point
- `styles.css` — all styles
- `script.js` — all interactions
- `assets/` — images and SVGs
- `README.md` — buyer setup instructions

### Step 3: Run QA

- Open the HTML file in a browser and verify visuals
- Check mobile responsiveness
- Verify light/dark theme toggle works
- Run accessibility checks

### Step 4: Package for Gumroad

- Create `products/{stream}/{project-slug}-listing.json`
- Zip the outbox contents for upload
- Run brand and legal approval workflows

## Quality Standards

The design spec is the PRIMARY driver of output quality. Specs that include these elements produce significantly better results:

| Element | Impact |
|---------|--------|
| Pre-written copy | ★★★★★ — eliminates lorem ipsum, makes the product feel real |
| Image direction | ★★★★☆ — Antigravity generates images; one-liners guide the aesthetic |
| Reference URLs | ★★★★☆ — Antigravity crawls these for layout/animation inspiration |
| CSS design tokens | ★★★☆☆ — speeds up build; falls back to brand/tokens.css if omitted |
| Component specs | ★★☆☆☆ — only needed for complex, interactive builds |
