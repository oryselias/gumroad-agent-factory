# MCP Tool Registry

Concrete install commands, workspace assignments, and guardrails for every
MCP tool this factory uses. Configure these in your `openclaw.json` under
the `mcpServers` key.

---

## Core Tools (Install These)

### 1. Filesystem MCP — Scoped Repo Access

**What it does:** Gives `codex` workspace safe, sandboxed access to the repo
file system for reading and writing files without shell escape risks.

**Install:** Ships with Claude Code / OpenClaw — no separate install needed.

**Configure in openclaw.json:**
```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/path/to/gumroad-agent-factory"]
    }
  }
}
```

**Used in:** `codex` workspace only

**Allowed operations:** Read files, write files, list directories — all scoped
to the repo root path provided above.

**Never use to:** Access paths outside the repo, write to system directories,
modify `.env` files that contain live API keys.

---

### 2. Notion MCP — Product Database

**What it does:** Lets `codex` read and write Notion pages and databases.
Useful for maintaining a Notion product catalog that mirrors `logs/published.json`,
or for pulling buyer research stored in Notion.

**Install:**
```bash
# Anthropic official Notion MCP
npx -y @anthropic-ai/mcp-server-notion
# Requires: NOTION_API_KEY in your environment
```

**Configure in openclaw.json:**
```json
{
  "mcpServers": {
    "notion": {
      "command": "npx",
      "args": ["-y", "@anthropic-ai/mcp-server-notion"],
      "env": {
        "NOTION_API_KEY": "your_notion_integration_token"
      }
    }
  }
}
```

**Used in:** `codex` workspace (reads + writes when explicitly requested)

**Allowed operations:** Read database entries, create pages, update properties.

**Never use to:** Delete Notion pages, modify shared team workspaces, or access
Notion databases that aren't part of this factory project.

---

### 3. Figma MCP — Design Reference (Read-Only)

**What it does:** Lets `design` and `codex` workspaces read Figma files to
extract design tokens, color palettes, and component specs when a product has
an associated Figma reference.

**Install:**
```bash
# Anthropic official Figma MCP
npx -y @anthropic-ai/mcp-server-figma
# Requires: FIGMA_ACCESS_TOKEN in your environment
```

**Configure in openclaw.json:**
```json
{
  "mcpServers": {
    "figma": {
      "command": "npx",
      "args": ["-y", "@anthropic-ai/mcp-server-figma"],
      "env": {
        "FIGMA_ACCESS_TOKEN": "your_figma_personal_access_token"
      }
    }
  }
}
```

**Used in:** `design` workspace (read-only), `codex` workspace (read + write
when explicitly instructed to update Figma)

**Allowed operations:** Read file contents, extract design tokens and component data.

**Never use to:** Modify Figma files without explicit instruction, share Figma
files publicly, or access client Figma files.

---

## Optional Tools

### 4. mcp-obsidian — Persistent Knowledge Store ✅ Recommended

**What it does:** Lets `research` and `design` workspaces search and read
Markdown files in a directory — works as a searchable knowledge base that
persists between factory runs.

**Why use it:** The factory generates valuable knowledge on every run — buyer
research, competitor analysis, niche patterns, proven headlines. Without a
persistent store, this knowledge lives only in repo files that agents have to
re-read manually. mcp-obsidian turns it into a searchable archive.

**You don't need the Obsidian app** to use this. It works on any Markdown
directory. Point it at the `knowledge/` folder in this repo (created below).
You can optionally open `knowledge/` in the free Obsidian app for your own
browsing.

**Install:**
```bash
npx -y @smithery-ai/mcp-obsidian
# No API key required — reads local files only
```

**Configure in openclaw.json:**
```json
{
  "mcpServers": {
    "obsidian": {
      "command": "npx",
      "args": ["-y", "@smithery-ai/mcp-obsidian", "--vault", "/path/to/gumroad-agent-factory/knowledge"]
    }
  }
}
```

**Create the knowledge/ directory:**
```bash
mkdir -p knowledge/niches knowledge/buyers knowledge/competitors knowledge/patterns
```

**Used in:** `research` workspace (query before starting new niche research),
`design` workspace (query for proven visual patterns)

**Allowed operations:** Read and search Markdown files in `knowledge/`.

**Never use to:** Write to `knowledge/` via MCP — agents should write there
directly via the filesystem. MCP is for querying only.

**What gets stored in knowledge/:**
- `knowledge/niches/` — one file per researched niche with evidence summary
- `knowledge/buyers/` — buyer persona patterns that recur across niches
- `knowledge/competitors/` — competitor weakness patterns by stream
- `knowledge/patterns/` — proven product angles, pricing notes, headline formulas

Agents write to these files during research phases. On the next run, `research`
queries them before searching the web — avoids duplicating work.

**Optional — Obsidian App (free):**
Download at https://obsidian.md and open the `knowledge/` folder as a vault.
Gives you graph view, backlinks, and tag filtering of everything the factory
has learned. Useful for spotting patterns humans miss.

---

### 5. GitHub MCP — Issue + PR Tracking

**What it does:** Lets `codex` create GitHub issues, PRs, and check CI status
without leaving the agent session.

**Install:**
```bash
npx -y @anthropic-ai/mcp-server-github
# Requires: GITHUB_TOKEN in your environment
```

**Configure:**
```json
{
  "mcpServers": {
    "github": {
      "command": "npx",
      "args": ["-y", "@anthropic-ai/mcp-server-github"],
      "env": {
        "GITHUB_TOKEN": "your_github_personal_access_token"
      }
    }
  }
}
```

**Used in:** `codex` workspace only, when explicitly asked to file an issue
or create a PR.

---

## openclaw.json Full Example

Minimal config combining all core tools:

```json
{
  "memory": {
    "backend": "qmd",
    "citations": "auto",
    "includeDefaultMemory": true,
    "update": { "interval": "5m" },
    "debounceMs": 15000,
    "maxResults": 6,
    "timeoutMs": 4000,
    "pruneStrategy": "relevance"
  },
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "/path/to/gumroad-agent-factory"]
    },
    "obsidian": {
      "command": "npx",
      "args": ["-y", "@smithery-ai/mcp-obsidian", "--vault", "/path/to/gumroad-agent-factory/knowledge"]
    },
    "notion": {
      "command": "npx",
      "args": ["-y", "@anthropic-ai/mcp-server-notion"],
      "env": { "NOTION_API_KEY": "your_notion_integration_token" }
    }
  }
}
```

Replace `/path/to/gumroad-agent-factory` with your actual VPS repo path.
Figma and GitHub MCPs are optional — add only if you actively use them.

---

## Workspace × Tool Permission Matrix

| Tool | main | research | design | product | launch | codex |
|------|------|----------|--------|---------|--------|-------|
| Filesystem | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Notion | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |
| Figma | ❌ | ❌ | Read | ❌ | ❌ | ✅ |
| mcp-obsidian | ❌ | ✅ Query | ✅ Query | ❌ | ❌ | ❌ |
| GitHub | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ |

`main`, `product`, and `launch` don't use MCP tools directly — they work
through repo files and delegate implementation to `codex`.
