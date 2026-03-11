# 🏭 Gumroad Product Factory

**26-agent autonomous system that researches, builds, brands, publishes, and markets digital products on Gumroad.**

Built with Claude Code. Powered by the [agency-agents](https://github.com/msitarzewski/agency-agents) framework.

---

## Quick Start

```bash
# 1. Install
npm install

# 2. Configure
cp .env.example .env
# Fill in your GUMROAD_ACCESS_TOKEN and ANTHROPIC_API_KEY

# 3. Open Claude Code in this directory
claude

# 4. Tell it to run the factory
> Run the factory
```

---

## What It Does

Each factory run:
1. **Researches** 5 hot niches across 5 product streams
2. **Validates** buyer demand and competitor landscape  
3. **Designs** the aesthetic direction for each product
4. **Builds** all 5 products in parallel
5. **QA gates** every product (brand → legal → reality check)
6. **Writes** listing copy for every product
7. **Publishes** to Gumroad via API
8. **Markets** via Twitter/X and TikTok

---

## Product Streams

| Stream | Price | Build Agent | Time |
|--------|-------|-------------|------|
| Website Templates | $49–$79 | frontend-developer | 15 turns |
| Notion Planners | $19–$39 | planner-builder | 10 turns |
| AI Art Packs | $15–$29 | image-prompt-engineer | 8 turns |
| AI Prompt Packs | $19–$49 | prompt-pack-builder | 12 turns |
| Mini eBooks | $15–$29 | ebook-builder | 12 turns |

---

## The 26-Agent Roster

### 🔬 Research Division
| Agent | Role |
|-------|------|
| `trend-researcher` | Finds hot niches, validates demand |
| `ux-researcher` | Buyer psychology & competitor analysis |
| `feedback-synthesizer` | Extracts improvement signals from reviews |
| `experiment-tracker` | A/B test management & results |

### 🎨 Design Division
| Agent | Role |
|-------|------|
| `ui-designer` | Design spec: typography, palette, spacing |
| `brand-guardian` | Visual & voice consistency enforcement |
| `image-prompt-engineer` | Midjourney/DALL-E prompt generation |
| `whimsy-injector` | Micro-interactions & delight moments |

### 🏗️ Build Division
| Agent | Role |
|-------|------|
| `frontend-developer` | HTML/CSS/JS template implementation |
| `template-builder` | Template structure & content |
| `planner-builder` | Notion template bundles |
| `prompt-pack-builder` | AI prompt libraries (50–100 prompts) |
| `ebook-builder` | Mini PDF guides (1,500–4,000 words) |

### ✅ Quality Division
| Agent | Role |
|-------|------|
| `reality-checker` | QA gate — nothing ships without PASS |
| `legal-compliance-checker` | GDPR, AI disclosure, license review |
| `copywriter` | All listing copy |

### 🚀 Launch Division
| Agent | Role |
|-------|------|
| `gumroad-publisher` | Calls API, goes live |
| `twitter-engager` | X/Twitter launch threads |
| `tiktok-strategist` | TikTok video scripts |
| `reddit-community-builder` | Value-first Reddit posts |
| `content-creator` | Email sequence + blog post |

### 📊 Operations Division
| Agent | Role |
|-------|------|
| `analytics-tracker` | Sales classification (winners/cuts) |
| `finance-tracker` | P&L, API costs, net profit |
| `growth-hacker` | Bundles, pricing experiments, upsells |
| `support-responder` | Customer messages & refunds |
| `executive-summary-generator` | Weekly CEO briefing |

---

## npm Scripts

```bash
npm run factory      # Full run: research → build → publish (all streams)
npm run weekly       # Weekly ops: analytics → finance → experiments → briefing
npm run dry-run      # Build but don't publish
npm run templates    # Templates stream only
npm run planners     # Planners stream only
npm run prompts      # Prompt packs stream only
npm run art          # Art packs stream only
npm run ebooks       # eBooks stream only
npm run analytics    # Pull Gumroad data only
npm run finance      # Run P&L calculation only
```

---

## Project Structure

```
gumroad-agent-factory/
├── CLAUDE.md                          ← Orchestrator (loaded every turn)
├── .env.example                       ← Environment variables template
├── package.json
├── README.md
├── .claude/agents/                    ← 26 agent files
│   ├── [research]   trend-researcher, ux-researcher, feedback-synthesizer, experiment-tracker
│   ├── [design]     ui-designer, brand-guardian, image-prompt-engineer, whimsy-injector
│   ├── [build]      frontend-developer, template-builder, planner-builder, prompt-pack-builder, ebook-builder
│   ├── [quality]    reality-checker, legal-compliance-checker, copywriter
│   ├── [launch]     gumroad-publisher, twitter-engager, tiktok-strategist, reddit-community-builder, content-creator
│   └── [ops]        analytics-tracker, finance-tracker, growth-hacker, support-responder, executive-summary-generator
├── scripts/
│   ├── gumroad-api.js                 ← Full Gumroad API wrapper
│   ├── publish.js                     ← End-to-end publish flow
│   ├── analytics.js                   ← Sales data + classification
│   ├── finance.js                     ← P&L calculation
│   └── run-factory.js                 ← CLI orchestrator
├── products/
│   ├── templates/                     ← Built HTML templates
│   ├── planners/                      ← Built Notion specs
│   ├── art/                           ← Art pack briefs + prompts
│   ├── prompts/                       ← Prompt library files
│   └── ebooks/                        ← Markdown guides
├── brand/
│   └── brand-guidelines.md            ← Visual & voice rules
└── logs/
    ├── published.json                 ← All live products
    ├── analytics.json                 ← Sales performance
    ├── finance.json                   ← Weekly P&L history
    ├── growth-experiments.md          ← A/B test registry
    ├── weekly-report.md               ← Latest CEO briefing
    ├── twitter-queue/                 ← Scheduled X content
    ├── tiktok-queue/                  ← Video scripts
    ├── reddit-queue/                  ← Community posts
    ├── content/                       ← Email sequences + blog posts
    └── support-queue/                 ← Customer support drafts
```

---

## Getting Your Gumroad Token

1. Go to gumroad.com → Settings → Advanced → Applications
2. Create a new application
3. Copy the Access Token
4. Paste in `.env` as `GUMROAD_ACCESS_TOKEN`

---

## Gumroad Market Intelligence (March 2026)

Top 5 categories by demand × competition ratio:
1. **Design Assets / Templates** — highest margin, developer skills = moat
2. **AI Prompt Packs** — exploding demand, still early
3. **Notion/Productivity Templates** — growing, subscription potential
4. **Mini eBooks/Guides** — consistent, needs sharp niche
5. **AI Art Packs** — visual, passive, good for bundling

Source: gumtrends.com + market research conducted March 2026.

---

## Revenue Projections

| Month | Products Live | Avg Sales/Product | MRR |
|-------|---------------|-------------------|-----|
| 1 | 5 | 2 | ~$500 |
| 2 | 10 | 3 | ~$1,500 |
| 3 | 20 | 4 | ~$4,000 |
| 6 | 50 | 5 | ~$12,000 |

*Based on $25 avg price, 70% net margin. Aggressive assumptions require strong marketing execution.*
