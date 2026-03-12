# Memory Backends

Three tiers, in order of preference for this factory. Pick one and configure it
in your `openclaw.json`. QMD is the recommended default.

---

## Tier 1 — QMD (Free, Local) ✅ Recommended

**What it is:** A local hybrid search engine over your Markdown files. Combines
BM25 keyword search and semantic vector search, merges and re-ranks the results.
Runs entirely on your VPS — no external API, no cost.

**Why it fits this factory:** The repo is already full of structured Markdown
(buyer research, design specs, product files, queue outputs). QMD turns all of
that into a queryable knowledge store that agents can recall without loading
entire files into context.

### Setup

1. Install QMD backend (ships with OpenClaw — no extra install needed)
2. Add this block to your `openclaw.json`:

```json
{
  "memory": {
    "backend": "qmd",
    "citations": "auto",
    "qmd": {
      "includeDefaultMemory": true,
      "update": {
        "interval": "5m",
        "debounceMs": 15000,
        "onBoot": true
      },
      "limits": {
        "maxResults": 6,
        "timeoutMs": 4000
      },
      "paths": [
        { "pattern": "/root/gumroad-agent-factory/products/**/*.md", "name": "products" },
        { "pattern": "/root/gumroad-agent-factory/logs/**/*.md", "name": "logs" },
        { "pattern": "/root/gumroad-agent-factory/knowledge/**/*.md", "name": "knowledge" },
        { "pattern": "/root/gumroad-agent-factory/openclaw/references/**/*.md", "name": "references" },
        { "pattern": "/root/gumroad-agent-factory/.claude/agents/**/*.md", "name": "agents" }
      ]
    }
  }
}
```

3. Replace `/root/gumroad-agent-factory` with your actual repo path on the VPS.

### What QMD indexes in this repo

- `products/*/` — all buyer research, design specs, and listing JSONs
- `logs/` — analytics reports, experiment logs, weekly reports
- `knowledge/` — long-running competitive intelligence and niche patterns (see mcp-tools.md)
- `openclaw/references/` — playbooks and policies
- `.claude/agents/` — agent role briefs

### Configuration tips

- `maxResults: 6` — enough context without blowing up the context window
- `pruneStrategy: "relevance"` — automatically drops stale low-relevance results
- `update.interval: "5m"` — re-indexes every 5 minutes; fine for a factory that
  writes new files every few hours
- `debounceMs: 15000` — waits 15s after a file write before re-indexing (avoids
  thrashing during multi-file product builds)

### Token impact

QMD injects search results instead of whole-file context. This reduces input
tokens per turn by 30-90% compared to agents reading full files manually.

---

## Tier 2 — Supermemory (Paid, ~$20/mo)

**What it is:** Cloud memory API with auto-recall (queries memory before every
turn) and auto-capture (stores conversations automatically after every turn).
Outperforms vector-store approaches by ~30 points on multi-session benchmarks.

**When to upgrade:** If you want cross-session memory that persists across
different machines or VPS restarts, and the factory is generating consistent
revenue to justify the cost.

### Setup

```bash
# Install the plugin
openclaw plugins install @supermemory/openclaw-supermemory

# Then enter your API key when prompted
# Get it at: https://app.supermemory.ai (Pro plan required)
```

### What Supermemory adds

- **Auto-Recall:** Before each agent turn, relevant memories are injected as context
- **Auto-Capture:** After each turn, conversation summaries are stored with deduplication
- **Profile building:** Tracks patterns across sessions (e.g., "this niche always gets low sales")
- **Temporal reasoning:** Understands superseding (e.g., "Q1 strategy replaced by Q2 strategy")

### Cost

~$20/mo (Pro plan). At $1/run hybrid model cost, this is worth it once the
factory is generating $50+/week consistently.

---

## Tier 3 — Vanilla MEMORY.md (Free, Already Running)

The current state: each workspace has a `MEMORY.md` with 3-8 durable truths.
No vector search. Agents read it on boot.

**Limitation:** No search, no recall across sessions. Agents can only access
what's explicitly written in the lean MEMORY.md files. Works, but scales poorly
as the catalog grows.

**Keep this:** Even with QMD or Supermemory active, keep the workspace MEMORY.md
files. They load on boot and set behavioral context before any search happens.

---

## Memory Rules (Applies to All Tiers)

These rules keep memory clean regardless of which backend you use.

### Store only durable truths

Things that belong in MEMORY.md:
- Established preferences (e.g., "always use dry-run before live publish")
- Proven patterns (e.g., "outcome-led titles convert 23% better — EXP-003")
- Key facts (e.g., "Gumroad fee rate is 10%")
- Architecture decisions (e.g., "codex is the only workspace that mutates the repo")

### Never store (in any workspace MEMORY.md or via auto-capture)

- Heartbeat status — "I checked analytics at 14:32"
- Transient phase state — "currently on Step 3 of the research phase"
- Raw conversation excerpts or message logs
- OAuth tokens, one-time codes, or session URLs
- Intermediate product drafts or partial JSON
- Anything that belongs in a repo file (`logs/`, `products/`, etc.)

Violating these rules inflates the bootstrap context on every turn and raises costs.
