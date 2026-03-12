# Lean Factory — Claude Code + Antigravity Edition

**Status:** Phase 1 (Quality over Volume)
**Architecture:** Two-workspace pipeline — Claude Code (orchestration + QA) + Antigravity (frontend builds)
**Run Cadence:** 2-3 high-quality products/week

## Two-Workspace Architecture

```
gumroad-agent-factory/           ← Claude Code's workspace (THIS repo)
├── handoff/
│   ├── inbox/                   ← Claude Code drops design specs here
│   └── outbox/                  ← Antigravity delivers finished builds here
├── products/                    ← Final products for Gumroad
├── logs/                        ← All logs, approvals, published tracking
└── skills/handoff-protocol/     ← Spec format for handoff

frontend-studio/                 ← Antigravity's workspace (SEPARATE)
├── skills/frontend-standards/   ← Antigravity's aesthetic rulebook
├── brand/tokens.css             ← Shared design tokens
├── builds/                      ← Where Antigravity works
└── references/                  ← Inspiration screenshots
```

## Pipeline (Superbeast Edition: 14 Agents + Antigravity)

| # | Step | Agent | Model | Purpose |
|---|------|-------|-------|---------|
| 1 | Trend Research | trend-researcher | haiku | Find ONE niche |
| 2 | Buyer Research | ux-researcher | haiku | Validate demand |
| 3 | Design Spec | ui-designer | **sonnet** | Full token system |
| 3b | Token Audit (opt.) | design-system-architect | **sonnet** | Audit spec quality before handoff |
| 4 | **BUILD** | **Antigravity** | — | Multi-file build via handoff inbox → outbox |
| 5a | Copy | copywriter | **sonnet** | Listing copy (premium positioning) |
| 5b | Keyword Audit | seo-keyword-strategist | haiku | Gumroad tags + title keywords |
| 5c | Content Score | seo-content-auditor | haiku | Score 0–50, gate at 38 (revise if below) |
| 6a | Accessibility QA | accessibility-expert | **sonnet** | WCAG AA audit (parallel) |
| 6b | Performance QA | performance-engineer | **sonnet** | Lighthouse 85+/90+ (parallel) |
| 6c | Code Review | code-reviewer | **sonnet** | Hardcoded values, JS quality (parallel) |
| 6d | Brand Check | brand-guardian | haiku | Brand consistency (parallel) |
| 6e | Legal Check | legal-compliance-checker | haiku | IP + GDPR (parallel) |
| 7 | Visual QA | ui-visual-validator | **sonnet** | Visual evidence check (desktop + mobile + dark) |
| 8 | Final Gate | reality-checker | **sonnet** | Aggregates all QA verdicts, FAIL by default |
| 9 | Publish | gumroad-publisher | — | ZIP + Gumroad API |

**Step 6 runs all 5 agents in parallel. All must complete before Step 7.**

## Handoff Protocol (Claude Code ↔ Antigravity)

### Sending (Steps 1-3 complete → Step 4)
1. Claude Code writes design spec to `handoff/inbox/{project}-spec.md`
2. User tells Antigravity: "Build from handoff/inbox/{project}-spec.md"
3. Antigravity builds in frontend-studio/builds/ and delivers to handoff/outbox/{project}/

### Receiving (Step 4 complete → Steps 5-8)
1. Check `handoff/outbox/{project}/` for: index.html, styles.css, script.js, assets/, README.md
2. Copy/package build into `products/{stream}/` for QA pipeline
3. Run copywriter, brand, legal, reality-checker on the delivered build

### Spec Quality Drivers
| Element | Impact |
|---------|--------|
| Pre-written copy | ★★★★★ — eliminates lorem ipsum |
| Image direction | ★★★★☆ — guides Antigravity's image gen |
| Reference URLs | ★★★★☆ — Antigravity crawls for inspiration |
| CSS design tokens | ★★★☆☆ — speeds up build |
| Component specs | ★★☆☆☆ — only for complex builds |

## Quality Standards (Non-Negotiable)

### Templates ($49–$79) — Built by Antigravity
- ✅ Multi-file build (HTML + CSS + JS + assets)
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
- ✅ Sample data (5+ rows per database), AI prompt, quick start guide

### Prompts ($19–$49)
- ✅ 50+ production-ready prompts, [VARIABLE] syntax, README

### Art Packs ($15–$29)
- ✅ 12 Midjourney prompts, style reference, mockup strategy

### eBooks ($15–$29)
- ✅ 1,500+ words, 5 required sections, no placeholders, cover brief

## File Structure
```
handoff/
├── inbox/            {project}-spec.md (Claude Code → Antigravity)
└── outbox/           {project}/ (Antigravity → Claude Code)
    ├── index.html
    ├── styles.css
    ├── script.js
    ├── assets/
    └── README.md

products/
├── templates/        {niche-slug}/ (copied from outbox), {niche-slug}-listing.json, {niche-slug}-design-spec.md
├── planners/         {niche-slug}.md, {niche-slug}-listing.json
├── prompts/          {niche-slug}/, {niche-slug}-listing.json
├── art/              {niche-slug}.zip, {niche-slug}-listing.json
└── ebooks/           {niche-slug}.md, {niche-slug}-listing.json

logs/
├── niche-brief.json, published.json
└── approvals/        {niche-slug}-accessibility-review.md, {niche-slug}-performance-review.md,
                      {niche-slug}-code-review.md, {niche-slug}-brand-review.md,
                      {niche-slug}-legal-review.md, {niche-slug}-seo-keywords.md,
                      {niche-slug}-content-audit.md, {niche-slug}-visual-review.md,
                      {niche-slug}-qa-verdict.md
```

## Brand Guidelines
- **Voice:** Knowledgeable friend, no hype, outcome-focused
- **Visual:** Google Fonts only, semantic color naming, 4px grid, 3+ shadow levels
- **Pricing:** Templates $49–$79, Planners $19–$39, Prompts $19–$49, Art $15–$29, eBooks $15–$29
- **Never ship:** Theme toggle-less templates, hardcoded colors, broken mobile, <1500-word eBooks, <50-prompt packs

## Reality Checker Scoring
- **100%:** PASS | **90–99%:** CONDITIONAL PASS | **<90%:** FAIL (specific fixes required)
- Checks: design tokens, hardcoded values, hover states, theme system, accessibility, responsive, code cleanliness
- **Reads ALL prior QA verdicts** (Steps 6a–6e + Step 7) before delivering final verdict
- Default assumption: FAIL — must be proven otherwise with evidence from all 6 prior reports
