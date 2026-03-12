# Knowledge Store

This directory is the factory's persistent knowledge archive. Agents write research findings
here; mcp-obsidian (or QMD) makes them searchable across runs.

## Structure

| Folder | What goes here |
|--------|----------------|
| `niches/` | One file per researched niche: demand evidence, competition summary, verdict |
| `buyers/` | Buyer persona patterns that recur across niches |
| `competitors/` | Competitor weakness patterns by product stream |
| `patterns/` | Proven product angles, pricing notes, headline formulas |

## How agents use this

**Writing:** During research phases, `ux-researcher` and `trend-researcher` write findings
here as Markdown files. File name = niche slug or pattern slug.

**Reading:** At the start of each new research task, `research` workspace queries this
directory via mcp-obsidian before searching the web — avoids duplicating work.

## mcp-obsidian config

Point `@smithery-ai/mcp-obsidian` at this directory:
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

See `openclaw/references/mcp-tools.md` for full install instructions.
