# Hybrid Model Routing Playbook

Use this to run the Gumroad factory at maximum quality-per-dollar by routing
each workspace to the cheapest model that can do its job well.

**Prices verified via `GET /api/v1/models` on 2026-03-12. Always use versioned
model IDs — unversioned aliases (e.g. `deepseek/deepseek-chat`) cost 2x more
than pinned versions of the same model.**

---

## The Core Idea

Not every agent needs Claude Sonnet. Of the 14 phases in a full factory run,
only 2-3 genuinely require the strongest available model. Everything else can
run on fast, cheap models via OpenRouter and still produce shippable output.

**Rule of thumb:**
- **Write code or make final judgment calls** → best available model
- **Generate structured content from a spec** → mid-tier model
- **Summarize, classify, route, or check a list** → cheapest fast model

---

## Verified Model Prices (live as of 2026-03-12)

| OpenRouter model ID | In ¢/MTok | Out ¢/MTok | Notes |
|---------------------|-----------|-----------|-------|
| `anthropic/claude-sonnet-4.6` | 3.00 | 15.00 | Latest Sonnet — use for QA/publish only |
| `anthropic/claude-sonnet-4.5` | 3.00 | 15.00 | Same price as 4.6 |
| `anthropic/claude-sonnet-4` | 3.00 | 15.00 | Older, same cost |
| `deepseek/deepseek-chat-v3.1` | **0.15** | **0.75** | ✅ Best code gen per dollar — USE THIS |
| `deepseek/deepseek-chat-v3-0324` | 0.20 | 0.77 | Slightly older, slightly more expensive |
| `deepseek/deepseek-chat` | 0.32 | 0.89 | ⚠️ Unversioned alias — costs 2x v3.1, avoid |
| `google/gemini-2.0-flash-lite-001` | **0.075** | **0.30** | ✅ Cheapest capable model — routing/ops |
| `google/gemini-2.0-flash-001` | 0.10 | 0.40 | 33% more than lite, same use cases |
| `qwen/qwen-2.5-72b-instruct` | 0.12 | 0.39 | Great structured output, cheaper than GPT-4o-mini |
| `openai/gpt-4o-mini` | 0.15 | 0.60 | Strong web search + research |
| `openai/gpt-4o-mini-2024-07-18` | 0.15 | 0.60 | Same as above (versioned) |
| `openai/gpt-4o-mini-search-preview` | 0.15 | 0.60 | Has real-time web search built in |

**Key insight from the data:**
- `deepseek/deepseek-chat-v3.1` at 0.15¢/0.75¢ is the sweet spot for code + content
- `google/gemini-2.0-flash-lite-001` at 0.075¢/0.30¢ is the cheapest for structured/ops work
- `qwen/qwen-2.5-72b-instruct` at 0.12¢/0.39¢ undercuts GPT-4o-mini for structured output
- Never use the unversioned `deepseek/deepseek-chat` — it costs 2x the pinned version

---

## Workspace → Model Map (verified IDs)

| Workspace | Primary role | Model | In ¢/MTok | Out ¢/MTok |
|-----------|-------------|-------|-----------|-----------|
| `main` | Routing, memory hygiene, ops summaries | `google/gemini-2.0-flash-lite-001` | 0.075 | 0.30 |
| `research` | Web research, buyer analysis | `openai/gpt-4o-mini-search-preview` | 0.15 | 0.60 |
| `design` | Design specs, brand specs | `qwen/qwen-2.5-72b-instruct` | 0.12 | 0.39 |
| `product` | HTML templates, Notion specs, prompt packs, eBooks | `deepseek/deepseek-chat-v3.1` | 0.15 | 0.75 |
| `launch` | Listing copy, social drafts, email sequences | `qwen/qwen-2.5-72b-instruct` | 0.12 | 0.39 |
| `codex` | Repo mutation, git, QA go/no-go decisions | `anthropic/claude-sonnet-4.6` | 3.00 | 15.00 |

**Claude Code Pro** (your CLI session) = orchestrator and human approval gate only.
Do not use your Pro quota for bulk generation — save it for architecture decisions
and final judgment calls.

**Why `openai/gpt-4o-mini-search-preview` for research?**
It has real-time web search built in, which `trend-researcher` and `ux-researcher`
need to find current Gumroad/Reddit/Etsy data. All other workspaces don't need live
web access so they can use cheaper models.

---

## OpenRouter Setup

### 1. Get an OpenRouter API key
Sign up at https://openrouter.ai and fund the account.
$10 covers approximately 15-25 full factory runs at these hybrid rates.

### 2. Add to your .env
```
OPENROUTER_API_KEY=sk-or-...
```

### 3. Configure each OpenClaw workspace
In each workspace config, set provider to OpenRouter with the model ID above.
Update `.env` to reflect the models in use:

```
OPENCLAW_MODEL_MAIN=google/gemini-2.0-flash-lite-001
OPENCLAW_MODEL_RESEARCH=openai/gpt-4o-mini-search-preview
OPENCLAW_MODEL_DESIGN=qwen/qwen-2.5-72b-instruct
OPENCLAW_MODEL_PRODUCT=deepseek/deepseek-chat-v3.1
OPENCLAW_MODEL_LAUNCH=qwen/qwen-2.5-72b-instruct
OPENCLAW_MODEL_CODEX=anthropic/claude-sonnet-4.6
```

### 4. Sync to your VPS OpenClaw install
```bash
npm run openclaw:sync -- --target ~/.openclaw/agents --repo-path <your-repo-path>
```

---

## Revised Cost Estimates (using verified prices, 5 products per run)

| Configuration | Estimated cost/run | Quality |
|---------------|-------------------|---------|
| All Claude Sonnet 4.6 (baseline) | $12–$20/run | Excellent |
| Hybrid with verified IDs (this playbook) | **$0.60–$1.50/run** | Very good |
| All Gemini Flash Lite (absolute minimum) | $0.10–$0.25/run | Acceptable |

**~90% savings vs all-Claude.** The codex workspace (Claude Sonnet) is the only
expensive step, and it runs for only 2-3 phases (brand/legal/QA + publish).

### Breakdown per run (5 products, hybrid config)

| Phase | Workspace | Approx tokens | Approx cost |
|-------|-----------|---------------|-------------|
| Research (2 phases) | research — gpt-4o-mini-search | ~80K | $0.07 |
| Design (1 phase) | design — qwen-2.5-72b | ~40K | $0.03 |
| Product builds (5 products) | product — deepseek-v3.1 | ~600K | $0.55 |
| Copy + marketing | launch — qwen-2.5-72b | ~120K | $0.08 |
| QA + publish | codex — claude-sonnet-4.6 | ~60K | $0.27 |
| Ops/routing | main — gemini-flash-lite | ~30K | $0.02 |
| **Total** | | **~930K tokens** | **~$1.02** |

---

## Phase-by-Phase Model Assignment

### Full Factory Run

| Phase | Agents | Workspace / Model |
|-------|--------|------------------|
| Market Research | trend-researcher | `research` / `openai/gpt-4o-mini-search-preview` |
| Buyer Research | ux-researcher | `research` / `openai/gpt-4o-mini-search-preview` |
| Design Direction | ui-designer | `design` / `qwen/qwen-2.5-72b-instruct` |
| Build Templates | template-builder, frontend-developer, whimsy-injector | `product` / `deepseek/deepseek-chat-v3.1` |
| Build Planners | planner-builder | `product` / `deepseek/deepseek-chat-v3.1` |
| Build Prompt Packs | prompt-pack-builder | `product` / `deepseek/deepseek-chat-v3.1` |
| Build Art Packs | image-prompt-engineer | `design` / `qwen/qwen-2.5-72b-instruct` |
| Build eBooks | ebook-builder | `product` / `deepseek/deepseek-chat-v3.1` |
| Listing Copy | copywriter | `launch` / `qwen/qwen-2.5-72b-instruct` |
| Brand + Legal + QA | brand-guardian, legal-compliance-checker, reality-checker | `codex` / `anthropic/claude-sonnet-4.6` |
| Publish | gumroad-publisher | `codex` / `anthropic/claude-sonnet-4.6` |
| Marketing drafts | twitter-engager, reddit, tiktok, content-creator | `launch` / `qwen/qwen-2.5-72b-instruct` |

### Weekly Ops

| Phase | Agents | Workspace / Model |
|-------|--------|------------------|
| Analytics | analytics-tracker | `main` / `google/gemini-2.0-flash-lite-001` |
| Finance | finance-tracker | `main` / `google/gemini-2.0-flash-lite-001` |
| Experiments | experiment-tracker | `main` / `google/gemini-2.0-flash-lite-001` |
| Feedback | feedback-synthesizer | `research` / `openai/gpt-4o-mini-search-preview` |
| Support | support-responder | `launch` / `qwen/qwen-2.5-72b-instruct` |
| CEO Briefing | executive-summary-generator | `main` / `google/gemini-2.0-flash-lite-001` |

---

## Token Discipline Rules

These apply regardless of model — they multiply the savings above.

1. **Load only what the current phase needs.** Never open all 26 agent briefs
   at once. Open only the brief for the active phase (see `agent-map.md`).

2. **Summarize before switching phases.** If a session feels bloated, save
   durable state to a repo file and start the next phase clean.

3. **`main` is for routing, not doing.** If `main` is generating 500+ words
   of product copy, route it to `launch` instead.

4. **`MEMORY.md` holds durable truths only.** Draft copy, research noise, and
   intermediate outputs live in repo files and queue folders, not memory.

5. **Dry-run first.** `npm run dry-run` and `npm run publish -- --dry-run`
   cost nothing and catch errors before spending tokens on generation.

---

## Upgrading a Specific Agent

If a particular agent produces poor output on its assigned model, move it up
one tier. Document the reason here so the team knows why.

**Quality-sensitive agents — consider starting one tier higher:**
- `template-builder` — HTML/CSS quality directly affects sales; if DeepSeek
  output is rough, bump to `anthropic/claude-sonnet-4.6`
- `copywriter` — Listing copy is the main conversion driver; if Qwen output
  feels flat, bump to `openai/gpt-4o-mini`
- `reality-checker` — A false PASS ships a broken product; keep on Claude

**Recheck model prices monthly:**
```bash
curl -s https://openrouter.ai/api/v1/models \
  -H "Authorization: Bearer $OPENROUTER_API_KEY" \
  | jq -r '.data[] | select(.id | test("deepseek-chat-v3|gemini-2.0-flash|gpt-4o-mini|qwen-2.5-72b|claude-sonnet-4")) | [.id, (.pricing.prompt | tonumber * 1000000 | tostring) + "¢", (.pricing.completion | tonumber * 1000000 | tostring) + "¢"] | @tsv' \
  | column -t
```
