# Memory Hygiene Skill

**Trigger phrases:** "run memory hygiene", "clean agent memory", "wipe memory", "reset memory"

## Purpose

Monthly maintenance routine that keeps OpenClaw memory lean, accurate, and cost-efficient.
Stale LanceDB vectors inflate input tokens on every turn. Noise in MEMORY.md files causes
agents to make decisions based on outdated context. This skill fixes both.

## Steps

### Step 1 — Audit all workspace MEMORY.md files

Read each of the 6 workspace MEMORY.md files and flag any entries that violate the NEVER
STORE rules:

**Workspaces to check:**
- `openclaw/workspaces/main/MEMORY.md`
- `openclaw/workspaces/research/MEMORY.md`
- `openclaw/workspaces/design/MEMORY.md`
- `openclaw/workspaces/product/MEMORY.md`
- `openclaw/workspaces/launch/MEMORY.md`
- `openclaw/workspaces/codex/MEMORY.md`

**NEVER STORE violations — flag and remove any entry that is:**
- A heartbeat or timestamp: "I checked X at HH:MM", "Last run: date"
- Transient phase state: "currently on Step 3", "researching yoga niche", "phase in progress"
- A raw conversation excerpt or message log
- An OAuth URL, one-time code, session token, or temporary credential
- An intermediate product draft, partial JSON, or WIP file path
- Anything that belongs in a repo file under `logs/`, `products/`, etc.

For each violation found: remove the line and log it in the audit report.

### Step 2 — Wipe stale LanceDB vectors

LanceDB stores vector embeddings for semantic search. Over time, outdated embeddings for
deleted or modified files accumulate and pollute search results.

Run this to wipe the LanceDB directory:

```bash
# Standard OpenClaw LanceDB path
rm -rf ~/.clawdbot/memory/lancedb/

# Alternative paths (check if above doesn't exist)
# rm -rf ~/.openclaw/memory/lancedb/
# rm -rf ~/.config/openclaw/memory/lancedb/
```

If none of the above paths exist, note it in the report — LanceDB may not be in use yet
or may be at a custom path set in `openclaw.json`.

### Step 3 — Re-seed from curated MEMORY.md files

After wiping, trigger a re-index by touching each MEMORY.md file (updates modification time
so QMD picks it up on next interval):

```bash
touch openclaw/workspaces/main/MEMORY.md
touch openclaw/workspaces/research/MEMORY.md
touch openclaw/workspaces/design/MEMORY.md
touch openclaw/workspaces/product/MEMORY.md
touch openclaw/workspaces/launch/MEMORY.md
touch openclaw/workspaces/codex/MEMORY.md
```

QMD re-indexes on its 5-minute interval after file modification. The clean MEMORY.md files
become the seed for fresh vectors.

### Step 4 — Write audit report

Write a report to `logs/memory-hygiene-{YYYY-MM-DD}.md`:

```markdown
# Memory Hygiene Report — {date}

## MEMORY.md Audit

### Violations Found and Removed
| Workspace | Entry removed | Reason |
|-----------|--------------|--------|
| research  | "Last niche researched: yoga-studio" | Transient state |
| ...       | ...          | ...    |

### Clean Workspaces (no violations)
- main ✅
- codex ✅
- ...

## LanceDB

- **Wiped:** Yes / No (path not found)
- **Path:** ~/.clawdbot/memory/lancedb/
- **Re-seed:** Triggered via file touch

## Token Impact Estimate

Before hygiene: ~{X} stale entries across MEMORY.md files
After hygiene: ~{Y} entries remain
Estimated token savings per turn: ~{Z}% reduction in memory injection size

## Next Hygiene Run

Recommended: {date + 30 days}
```

## What Good MEMORY.md Entries Look Like

Only these types belong in MEMORY.md:

```markdown
## Durable Facts
- Gumroad fee rate is 10% of each sale
- DeepSeek v3.1 is 50% cheaper than unversioned alias — always pin version ID
- outcome-led titles convert 23% better (EXP-003, March 2026)

## Preferences
- Always run dry-run publish before live
- Thumbnail text: max 6 words, dark bg, high contrast

## Architecture
- codex is the ONLY workspace that mutates the repo
- design-spec.md is the single source of truth for aesthetics
```

## Schedule

Run monthly. Set a reminder or add to the weekly ops cycle once per month:
```bash
# In your weekly ops schedule, once per month:
# "run memory hygiene"
```
