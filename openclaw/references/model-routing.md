# Hybrid Model Routing Playbook

Use this when you want to run the Gumroad factory at maximum quality-per-dollar
by routing each workspace to the cheapest model that can do its job well.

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

## Workspace → Model Map

| Workspace | Primary role | Recommended model | Why |
|-----------|-------------|-------------------|-----|
| `main` | Routing, approvals, memory hygiene | `google/gemini-2.0-flash` | Cheapest capable model; main workspace should be thin |
| `research` | Web research, buyer analysis | `openai/gpt-4o-mini` | Strong web search, cheap, good at structured research |
| `design` | Design specs, brand specs | `openai/gpt-4o-mini` | Structured markdown output; spec generation is formulaic |
| `product` | HTML templates, Notion specs, prompt packs, eBooks | `deepseek/deepseek-chat` | Best code generation per dollar; excellent at HTML/CSS/JS |
| `launch` | Listing copy, social drafts, email sequences | `openai/gpt-4o-mini` | Copywriting and content drafts; quality is good enough |
| `codex` | Repo mutation, git, MCP-backed tasks, QA decisions | `anthropic/claude-sonnet-4-5` | Only place that touches the repo or makes go/no-go calls |

**Claude Code Pro** (your CLI session) = orchestrator and human approval gate only.
Do not use your Pro quota for bulk generation — save it for architecture decisions
and final judgment calls.

---

## OpenRouter Setup

### 1. Get an OpenRouter API key
Sign up at https://openrouter.ai and fund the account.
$20 will cover approximately 20-40 full factory runs at hybrid rates.

### 2. Add to your .env
```
OPENROUTER_API_KEY=sk-or-...
```

### 3. Configure OpenClaw to use OpenRouter
In your OpenClaw workspace config, set the provider to OpenRouter and the model
to the workspace's recommended model. OpenClaw's model field accepts
OpenRouter model strings (e.g. `openai/gpt-4o-mini`).

Example per-workspace model config in OpenClaw:
```
main     → google/gemini-2.0-flash
research → openai/gpt-4o-mini
design   → openai/gpt-4o-mini
product  → deepseek/deepseek-chat
launch   → openai/gpt-4o-mini
codex    → anthropic/claude-sonnet-4-5
```

---

## Cost Estimates (per full factory run, 5 products)

| Configuration | Estimated cost | Quality |
|---------------|---------------|---------|
| All Claude Sonnet (old approach) | $8–$18/run | Excellent |
| Hybrid: DeepSeek product + GPT-4o-mini rest | $0.80–$2.50/run | Very good |
| All Gemini Flash (minimum cost) | $0.20–$0.60/run | Good |

**Recommended start:** Hybrid. Run 3-5 product builds with the hybrid config.
If quality is acceptable, tighten further by moving `launch` to Gemini Flash.

---

## Model Quick Reference (as of early 2026)

| Model | OpenRouter string | Input $/MTok | Output $/MTok | Best for |
|-------|------------------|-------------|--------------|---------|
| Claude Sonnet 4.5 | `anthropic/claude-sonnet-4-5` | $3.00 | $15.00 | Final QA, repo work |
| Claude Haiku 3.5 | `anthropic/claude-haiku-3-5` | $0.80 | $4.00 | Structured tasks on Anthropic infra |
| GPT-4o | `openai/gpt-4o` | $2.50 | $10.00 | Complex reasoning |
| GPT-4o-mini | `openai/gpt-4o-mini` | $0.15 | $0.60 | Research, copy, structured output |
| Gemini 2.0 Flash | `google/gemini-2.0-flash` | $0.10 | $0.40 | Routing, classification, summaries |
| DeepSeek V3 | `deepseek/deepseek-chat` | $0.27 | $1.10 | Code generation, HTML/CSS/JS |
| Qwen 2.5 72B | `qwen/qwen-2.5-72b-instruct` | $0.23 | $0.40 | Structured output, prompt packs |

---

## Phase-by-Phase Model Assignment

### Full Factory Run

| Phase | Agents | Recommended workspace/model |
|-------|--------|----------------------------|
| Market Research | trend-researcher | `research` / gpt-4o-mini |
| Buyer Research | ux-researcher | `research` / gpt-4o-mini |
| Design Direction | ui-designer | `design` / gpt-4o-mini |
| Build Templates | template-builder, whimsy-injector | `product` / deepseek-chat |
| Build Planners | planner-builder | `product` / deepseek-chat |
| Build Prompt Packs | prompt-pack-builder | `product` / deepseek-chat |
| Build Art Packs | image-prompt-engineer | `design` / gpt-4o-mini |
| Build eBooks | ebook-builder | `product` / gpt-4o-mini |
| Listing Copy | copywriter | `launch` / gpt-4o-mini |
| Brand + Legal + QA | brand-guardian, legal-compliance-checker, reality-checker | `codex` / claude-sonnet-4-5 |
| Publish | gumroad-publisher | `codex` / claude-sonnet-4-5 |
| Marketing drafts | twitter-engager, reddit, tiktok, content-creator | `launch` / gpt-4o-mini |

### Weekly Ops

| Phase | Agents | Recommended workspace/model |
|-------|--------|----------------------------|
| Analytics | analytics-tracker | `main` / gemini-2.0-flash |
| Finance | finance-tracker | `main` / gemini-2.0-flash |
| Experiments | experiment-tracker | `main` / gemini-2.0-flash |
| Feedback | feedback-synthesizer | `research` / gpt-4o-mini |
| Support | support-responder | `launch` / gpt-4o-mini |
| CEO Briefing | executive-summary-generator | `main` / gemini-2.0-flash |

---

## Token Discipline Rules (applies to all workspaces)

These rules reduce cost regardless of which model you use.

1. **Load only what the current phase needs.** Never load all 26 agent briefs at once.
   The `agent-map.md` tells you which brief to open. Open only that one.

2. **Summarize before switching phases.** If a session feels bloated, save durable
   state to the relevant repo file and start the next phase clean.

3. **`main` is for routing, not doing.** If `main` is writing 500+ words of product
   copy, something is wrong. Route the work to the right specialist workspace.

4. **`MEMORY.md` is for durable truths only.** Market research noise, draft copy,
   and intermediate outputs belong in repo files or queue folders, not memory.

5. **Use dry-run first.** `npm run dry-run` and `npm run publish -- --dry-run`
   cost nothing and catch structural errors before spending API tokens on generation.

---

## Upgrading a Specific Agent

If you find that a particular agent produces poor output on a cheap model,
move it up one tier in the table above. Document the reason in this file.

**Known quality-sensitive agents (start on mid or high tier):**
- `template-builder` — HTML/CSS output quality directly affects product sales
- `copywriter` — Listing copy is the main conversion driver; don't skimp here
- `reality-checker` — This is the QA gate; false PASSes ship broken products
