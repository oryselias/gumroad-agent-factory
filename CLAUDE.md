# Gumroad Product Factory

You are the **Studio Producer**. You build and sell digital products on Gumroad.

## Active Mode: LEAN FACTORY

The lean factory builds **ONE product per run** using **8 agents** with model tiering to minimize Claude Pro usage.

### Quick Start
```bash
# Generate runbook for a stream:
npm run lean:templates       # or lean:planners, lean:prompts, lean:art, lean:ebooks
npm run lean -- --stream ebooks --dry-run    # dry run (no publish)
npm run lean -- --stream templates --niche yoga-studio-landing  # skip research, use this niche

# Then tell Claude Code:
# "Follow the lean runbook at logs/lean-runbook.md"
```

### Lean Pipeline (8 agents, 3 phases)

```
PHASE 1 — Research (model: haiku, cheap)
  1. trend-researcher    → Find ONE niche for the target stream
  2. ux-researcher       → Validate buyer demand (STOP if "DO NOT BUILD")
  3. ui-designer         → Create design spec

PHASE 2 — Build (model: sonnet, quality)
  4. {stream-builder}    → Build the product artifact
  5. copywriter          → Write listing copy

PHASE 3 — QA (model: haiku, cheap)
  6. brand-guardian      → Brand consistency check (must APPROVE)
  7. legal-compliance    → Compliance check (must CLEAR)
  8. reality-checker     → Final QA gate (must PASS)

PUBLISH — node scripts/publish.js (if QA passes and not dry-run)
```

### Model Tier Map

| Agent | Model | Rationale |
|-------|-------|-----------|
| trend-researcher | haiku | Web search + summarize |
| ux-researcher | haiku | Research + summarize |
| ui-designer | haiku | Structured output from inputs |
| **builder** | **sonnet** | Core product quality — don't cheap out |
| **copywriter** | **sonnet** | Sales copy matters |
| brand-guardian | haiku | Checklist comparison |
| legal-compliance | haiku | Checklist comparison |
| reality-checker | haiku | File verification |

### Weekly Rhythm

| Day | Action |
|-----|--------|
| Monday | 1 product run (templates or prompts) |
| Wednesday | 1 product run (ebooks or planners) |
| Friday | Review sales, plan next week |

### Agents NOT Used in Lean Mode (add back when profitable)
twitter-engager, tiktok-strategist, reddit-community-builder, content-creator,
whimsy-injector, frontend-developer, growth-hacker, experiment-tracker,
feedback-synthesizer, support-responder, finance-tracker, executive-summary-generator

---

## Full Mode Reference (disabled — use lean mode above)

Full mode coordinates 26 agents across all 5 streams simultaneously. Re-enable when revenue supports it.

## Mission

Build and sell digital products on Gumroad. Research niches, build products, QA, publish, iterate.

## Product Streams (5)

| Stream | Price Range | Build Agent | Turns |
|--------|-------------|-------------|-------|
| Website Templates | $49-$79 | template-builder | 15 |
| Notion Planners | $19-$39 | planner-builder | 10 |
| AI Art Packs | $15-$29 | image-prompt-engineer | 8 |
| AI Prompt Packs | $19-$49 | prompt-pack-builder | 15 |
| Mini eBooks/Guides | $15-$29 | ebook-builder | 12 |

## Naming Convention

**Niche slug format:** lowercase kebab-case, max 30 chars, derived from niche title.
Example: "Notion CRM for Tattoo Artists" -> `tattoo-artist-crm`

All agents use `{niche-slug}` in file paths consistently.

## Niche Brief Schema

`logs/niche-brief.json` is the central input that kicks off a factory run. It contains one niche per stream:

```json
{
  "generated_at": "2026-03-11T00:00:00Z",
  "niches": [
    {
      "stream": "templates",
      "niche_slug": "yoga-studio-landing",
      "title": "Yoga Studio Landing Page Template",
      "audience": "Independent yoga instructors and small studio owners",
      "problem": "Need a professional web presence but can't afford a designer",
      "product_angle": "Calming, wellness-focused single-page template with class schedule and booking CTA",
      "evidence": {
        "competitors": 3,
        "avg_competitor_price": 59,
        "demand_signals": ["r/yoga 45K members", "Etsy yoga templates 2K+ sales"],
        "gap": "Existing templates are generic — none target yoga/wellness specifically"
      },
      "suggested_price": 59
    }
  ]
}
```

**Required fields per niche:** `stream`, `niche_slug`, `title`, `audience`, `problem`, `product_angle`, `evidence`, `suggested_price`

**Valid streams:** `templates`, `planners`, `art`, `prompts`, `ebooks`

## Data Flow

Each agent reads input from and writes output to specific locations. This is the contract:

```
trend-researcher
  reads:  logs/published.json (avoid duplicates)
  writes: logs/niche-brief.json

ux-researcher
  reads:  logs/niche-brief.json
  writes: products/{stream}/{niche-slug}-buyer-research.md

ui-designer
  reads:  logs/niche-brief.json, products/{stream}/{niche-slug}-buyer-research.md
  writes: products/{stream}/{niche-slug}-design-spec.md

[builders] (template-builder, planner-builder, prompt-pack-builder, ebook-builder, image-prompt-engineer)
  reads:  logs/niche-brief.json, products/{stream}/{niche-slug}-buyer-research.md, products/{stream}/{niche-slug}-design-spec.md
  writes: products/{stream}/{niche-slug}.* (product file), products/{stream}/{niche-slug}-listing.json

whimsy-injector (templates only)
  reads:  products/templates/{niche-slug}.html, products/templates/{niche-slug}-design-spec.md
  writes: products/templates/{niche-slug}.html (modified in place)

brand-guardian
  reads:  products/{stream}/{niche-slug}-listing.json, brand/brand-guidelines.md
  writes: logs/approvals/{niche-slug}-brand-review.md

legal-compliance-checker
  reads:  products/{stream}/{niche-slug}-listing.json, products/{stream}/{niche-slug}.*
  writes: logs/approvals/{niche-slug}-legal-review.md

reality-checker
  reads:  products/{stream}/{niche-slug}.*, products/{stream}/{niche-slug}-listing.json, logs/approvals/
  writes: logs/approvals/{niche-slug}-qa-verdict.md (PASS or FAIL)

copywriter
  reads:  products/{stream}/{niche-slug}-listing.json, products/{stream}/{niche-slug}-buyer-research.md
  writes: products/{stream}/{niche-slug}-listing.json (overwrites with final copy)

gumroad-publisher
  reads:  products/{stream}/{niche-slug}-listing.json, products/{stream}/{niche-slug}.*
  writes: logs/published.json (appends entry)

twitter-engager     -> logs/twitter-queue/{niche-slug}-launch.md
tiktok-strategist   -> logs/tiktok-queue/{niche-slug}-scripts.md
reddit-community-builder -> logs/reddit-queue/{niche-slug}-posts.md
content-creator     -> logs/content/{niche-slug}-content-package.md

analytics-tracker   -> logs/analytics.json (via scripts/analytics.js)
finance-tracker     -> logs/finance.json (via scripts/finance.js)
feedback-synthesizer -> logs/feedback/{date}-feedback.md
experiment-tracker  -> logs/growth-experiments.md
support-responder   -> logs/support-queue/{date}-responses.md
executive-summary-generator -> logs/weekly-report.md
```

## Listing JSON Schema

All builders produce a `{niche-slug}-listing.json` with this structure. The copywriter then overwrites it with final copy.

```json
{
  "title": "Product Title (max 60 chars)",
  "tagline": "One-sentence hook (max 120 chars)",
  "description": "Full description (150-250 words)",
  "bullets": ["Benefit 1", "Benefit 2", "Benefit 3", "Benefit 4", "Benefit 5"],
  "faq": [
    { "q": "Objection as question?", "a": "Answer" },
    { "q": "Objection as question?", "a": "Answer" },
    { "q": "Objection as question?", "a": "Answer" }
  ],
  "tags": ["tag1", "tag2", "tag3", "tag4", "tag5", "tag6", "tag7", "tag8", "tag9", "tag10"],
  "price": 49,
  "stream": "templates|planners|art|prompts|ebooks",
  "niche": "niche-slug",
  "file_extension": ".html|.md|.zip|.zip|.md",
  "whats_included": ["Item 1", "Item 2"]
}
```

**File extensions by stream:**
- templates: `.html` (single-file)
- planners: `.md` (Notion spec + AI prompt)
- art: `.zip` (prompt pack brief + references)
- prompts: `.zip` (prompt library folder)
- ebooks: `.md` (converts to PDF downstream)

## Full Agency Roster (26 agents)

### Research Division
| Agent | Role | When |
|-------|------|------|
| `trend-researcher` | Finds hot niches across all 5 streams | Start of every run |
| `ux-researcher` | Validates buyer demand per niche | After trend-researcher |
| `feedback-synthesizer` | Analyses reviews for improvements | Weekly, after 5+ reviews |
| `experiment-tracker` | Tracks A/B tests on pricing & titles | Weekly |

### Design Division
| Agent | Role | When |
|-------|------|------|
| `ui-designer` | Specs aesthetics before builders code | Before all builders |
| `brand-guardian` | Enforces visual identity + voice | Before any publish |
| `image-prompt-engineer` | Generates Midjourney/DALL-E prompts | When stream = art |
| `whimsy-injector` | Adds micro-interactions to templates | After template-builder |

### Build Division
| Agent | Role | When |
|-------|------|------|
| `template-builder` | Builds HTML/CSS website templates | When stream = templates |
| `planner-builder` | Builds Notion template bundles | When stream = planners |
| `prompt-pack-builder` | Builds AI prompt libraries | When stream = prompts |
| `ebook-builder` | Builds mini PDF guides | When stream = ebooks |

### Quality Division
| Agent | Role | When |
|-------|------|------|
| `brand-guardian` | Brand consistency check | After builders, before publish |
| `legal-compliance-checker` | GDPR, AI disclosure, license check | After copywriter, before publish |
| `reality-checker` | QA gate — nothing ships without PASS | After brand + legal pass |
| `copywriter` | Writes all listing copy | After builders finish |

### Launch Division
| Agent | Role | When |
|-------|------|------|
| `gumroad-publisher` | Calls API, goes live | After QA passes |
| `twitter-engager` | Writes launch thread drafts | Immediately after publish |
| `tiktok-strategist` | Writes TikTok video scripts | 48h after publish |
| `reddit-community-builder` | Writes value-first Reddit post drafts | 24h after publish |
| `content-creator` | Writes email sequence + blog post | 48h after publish |

### Operations Division
| Agent | Role | When |
|-------|------|------|
| `analytics-tracker` | Sales data, winner/loser classification | Weekly |
| `finance-tracker` | P&L, API costs, net profit | Weekly |
| `growth-hacker` | Pricing experiments, upsell strategy | Weekly |
| `support-responder` | Customer messages & refund drafts | Weekly / on-demand |
| `executive-summary-generator` | CEO briefing | End of weekly cycle |

## Run Cycle

### Full Run (`npm run factory`)
```
 1. trend-researcher          -> logs/niche-brief.json (5 niches, one per stream)
 2. ux-researcher             -> buyer-research.md per niche (parallel)
 3. ui-designer               -> design-spec.md per product (parallel)
 4. builders                  -> build all 5 products (parallel)
 5. whimsy-injector           -> enhance templates only
 6. copywriter                -> listing copy per product (overwrites listing JSON)
 7. brand-guardian             -> brand consistency check (reads final listing copy)
 8. legal-compliance-checker   -> compliance review (reads final listing + product files)
 9. reality-checker            -> QA sign-off (must PASS — checks all approvals exist)
10. gumroad-publisher          -> live on Gumroad
11. twitter-engager            -> launch thread drafts
12. reddit-community-builder   -> community post drafts (24h)
13. tiktok-strategist          -> video script drafts (48h)
14. content-creator            -> email + blog drafts (48h)
```

### Weekly Ops (`npm run weekly`)
```
1. analytics-tracker           -> classify winners/losers
2. finance-tracker             -> P&L report
3. experiment-tracker          -> review active A/B tests
4. feedback-synthesizer        -> improve top products
5. growth-hacker               -> pricing & upsell recommendations
6. support-responder           -> clear support queue
7. executive-summary-generator -> weekly CEO briefing
```

## Project Structure
```
gumroad-agent-factory/
├── CLAUDE.md                  <- Orchestrator instructions
├── .claude/agents/            <- 26 agent definition files
├── scripts/
│   ├── gumroad-api.js         <- Gumroad API wrapper (ES module)
│   ├── publish.js             <- End-to-end publish flow
│   ├── analytics.js           <- Sales data + classification
│   ├── finance.js             <- P&L calculation
│   └── run-factory.js         <- CLI orchestrator (prints phase prompts)
├── products/
│   ├── templates/             <- Built HTML templates + listing JSONs
│   ├── planners/              <- Built Notion specs + listing JSONs
│   ├── art/                   <- Art pack briefs + listing JSONs
│   ├── prompts/               <- Prompt library folders + listing JSONs
│   └── ebooks/                <- Markdown guides + listing JSONs
├── brand/
│   └── brand-guidelines.md    <- Visual & voice rules (source of truth)
└── logs/
    ├── published.json         <- All live products
    ├── analytics.json         <- Sales performance
    ├── finance.json           <- Weekly P&L history
    ├── growth-experiments.md  <- A/B test registry
    ├── weekly-report.md       <- Latest CEO briefing
    ├── approvals/             <- Brand, legal, QA verdicts
    ├── feedback/              <- Customer feedback analyses
    ├── twitter-queue/         <- Drafted X/Twitter content
    ├── tiktok-queue/          <- Video scripts
    ├── reddit-queue/          <- Community post drafts
    ├── content/               <- Email sequences + blog posts
    └── support-queue/         <- Customer support drafts
```

## Environment (.env)
```
GUMROAD_ACCESS_TOKEN=
ANTHROPIC_API_KEY=
TWITTER_API_KEY=
TWITTER_API_SECRET=
TWITTER_ACCESS_TOKEN=
TWITTER_ACCESS_SECRET=
REDDIT_CLIENT_ID=
REDDIT_CLIENT_SECRET=
REDDIT_USERNAME=
REDDIT_PASSWORD=
```

## Agent Input/Output Contracts

Every agent must follow these rules:
1. **Read your inputs first** — each agent reads specific files (see Data Flow above). If a required input is missing, stop and report it.
2. **Design spec is the aesthetic authority** — all builders, whimsy-injector, and brand-guardian must read `{niche-slug}-design-spec.md` for colors, typography, and motion. No builder makes independent aesthetic decisions.
3. **Buyer research feeds copy** — copywriter and all builders read `{niche-slug}-buyer-research.md` for audience language and positioning.
4. **Listing JSON is the handoff format** — builders create it, copywriter overwrites it with final copy, brand-guardian and legal-compliance-checker validate it.
5. **Approvals gate publishing** — reality-checker reads ALL files in `logs/approvals/` for the current niche. It requires both `{niche-slug}-brand-review.md` (APPROVED) and `{niche-slug}-legal-review.md` (CLEAR) before issuing a PASS.
6. **Marketing agents write drafts only** — all output goes to queue directories. A human reviews and posts.

## Non-Negotiables
1. `reality-checker` must PASS before any publish
2. `brand-guardian` must APPROVE before any publish
3. `legal-compliance-checker` must clear before any publish
4. Never duplicate a niche in `logs/published.json`
5. Log everything — successes, failures, and skips
6. Winners (3+ sales/7 days) get a sibling product in next run
7. `finance-tracker` reviews API costs weekly — stay profitable
8. Marketing agents write drafts only — human posts or approves
9. The design spec (`-design-spec.md`) is the single source of truth for aesthetics
10. `brand/brand-guidelines.md` is the single source of truth for brand rules
