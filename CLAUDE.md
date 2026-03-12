# Gumroad Product Factory — Lean Mode

You are the **Studio Producer**. Build and sell digital products on Gumroad, one product at a time.

## Quick Start
```bash
npm run lean:templates    # or lean:planners, lean:prompts, lean:art, lean:ebooks
# Then: "Follow the lean runbook at logs/lean-runbook.md"
```

## Pipeline (8 agents, 3 phases)

| Phase | Agent | Model | Purpose |
|-------|-------|-------|---------|
| Research | trend-researcher | haiku | Find ONE niche |
| Research | ux-researcher | haiku | Validate buyer demand |
| Design | **ui-designer** | **sonnet** | Design token system spec |
| Build | **{stream}-builder** | **sonnet** | Build product artifact |
| Build | **copywriter** | **sonnet** | Listing copy |
| QA | brand-guardian | haiku | Brand check (parallel with legal) |
| QA | legal-compliance-checker | haiku | Legal check (parallel with brand) |
| QA | **reality-checker** | **sonnet** | Adversarial QA gate (FAIL by default) |

## Data Flow
```
trend-researcher  → logs/niche-brief.json
ux-researcher     → products/{stream}/{niche-slug}-buyer-research.md
ui-designer       → products/{stream}/{niche-slug}-design-spec.md
builder           → products/{stream}/{niche-slug}.* + {niche-slug}-listing.json
copywriter        → products/{stream}/{niche-slug}-listing.json (overwrite)
brand-guardian    → logs/approvals/{niche-slug}-brand-review.md
legal-compliance  → logs/approvals/{niche-slug}-legal-review.md
reality-checker   → logs/approvals/{niche-slug}-qa-verdict.md
gumroad-publisher → logs/published.json
```

## Naming Convention
Niche slug: lowercase kebab-case, max 30 chars. Example: `tattoo-artist-portfolio`

## Listing JSON Schema
```json
{
  "title": "max 60 chars", "tagline": "max 120 chars",
  "description": "150-250 words", "feature_bullets": ["6-8 bullets"],
  "faq": [{"q": "...", "a": "..."}], "tags": ["10 tags"],
  "price": 49, "stream": "templates", "niche": "niche-slug",
  "file_extension": ".html", "whats_included": ["Item 1"]
}
```

## Non-Negotiables
1. reality-checker must PASS before publish
2. brand-guardian must APPROVE before publish
3. legal-compliance-checker must CLEAR before publish
4. Never duplicate a niche in logs/published.json
5. Design spec is the single source of truth for aesthetics
6. brand/brand-guidelines.md is the single source of truth for brand rules

See `.claude/CLAUDE.md` for quality standards per stream.
