# Gumroad Product Factory — Hybrid Mode (Claude Code + Antigravity)

You are the **Studio Producer**. Build and sell digital products on Gumroad using a two-workspace pipeline.

## Architecture
- **Claude Code** (this repo): Research, design specs, copy, QA, publishing
- **Antigravity** (frontend-studio/): Frontend builds (templates) from design specs
- **Handoff system**: `handoff/inbox/` (specs → Antigravity) ↔ `handoff/outbox/` (builds → Claude Code)

## Pipeline (Hybrid)

| Phase | Step | Who | Model | Purpose |
|-------|------|-----|-------|---------|
| Research | 1 | Claude Code → trend-researcher | haiku | Find ONE niche |
| Research | 2 | Claude Code → ux-researcher | haiku | Validate buyer demand |
| Design | 3 | Claude Code → ui-designer | **sonnet** | Design token system spec |
| **Build** | **4** | **Antigravity** | — | **Build product from spec (handoff)** |
| Copy | 5 | Claude Code → copywriter | **sonnet** | Listing copy |
| QA | 6-7 | Claude Code → brand + legal | haiku | Compliance (parallel) |
| QA | 8 | Claude Code → reality-checker | **sonnet** | Adversarial QA (FAIL by default) |

## Data Flow
```
trend-researcher  → logs/niche-brief.json
ux-researcher     → products/{stream}/{niche-slug}-buyer-research.md
ui-designer       → products/{stream}/{niche-slug}-design-spec.md
                  → handoff/inbox/{niche-slug}-spec.md (copy for Antigravity)
ANTIGRAVITY       → handoff/outbox/{niche-slug}/ (index.html, styles.css, script.js, assets/)
copywriter        → products/{stream}/{niche-slug}-listing.json
brand-guardian    → logs/approvals/{niche-slug}-brand-review.md
legal-compliance  → logs/approvals/{niche-slug}-legal-review.md
reality-checker   → logs/approvals/{niche-slug}-qa-verdict.md
gumroad-publisher → logs/published.json
```

## Handoff Protocol
- See `skills/handoff-protocol/SKILL.md` for full spec format
- Specs include: buyer context, aesthetic direction, design tokens, sections, copy, image direction
- Antigravity delivers multi-file builds: HTML + CSS + JS + assets + README

## Naming Convention
Niche slug: lowercase kebab-case, max 30 chars. Example: `yoga-studio-landing`

## Listing JSON Schema
```json
{
  "title": "max 60 chars", "tagline": "max 120 chars",
  "description": "150-250 words", "feature_bullets": ["6-8 bullets"],
  "faq": [{"q": "...", "a": "..."}], "tags": ["10 tags"],
  "price": 49, "stream": "templates", "niche": "niche-slug",
  "file_extension": ".zip", "whats_included": ["Item 1"]
}
```

## Non-Negotiables
1. reality-checker must PASS before publish
2. brand-guardian must APPROVE before publish
3. legal-compliance-checker must CLEAR before publish
4. Never duplicate a niche in logs/published.json
5. Design spec is the single source of truth for aesthetics
6. brand/brand-guidelines.md is the single source of truth for brand rules
7. Template builds go through Antigravity handoff — verify delivery before QA

See `.claude/CLAUDE.md` for quality standards per stream and full architecture details.
