# Gumroad Agent Factory

This repository is designed to run inside OpenClaw or another Codex-style coding agent on a VPS.

Use the local `gumroad-factory` skill for any request to:
- run the factory
- run weekly operations
- create or publish Gumroad products
- maintain the product, analytics, or approval logs
- harden the OpenClaw workspace for lower token usage, cleaner memory, and safer tool usage

## Fresh Import Checklist

On a fresh VPS import:
1. Run `npm install`
2. Copy `.env.example` to `.env`
3. Fill in `GUMROAD_ACCESS_TOKEN` and any optional cost-tracking values
4. Run `npm run bootstrap`
5. Run `npm run validate`
6. Run `npm run openclaw:validate`
7. Run `npm run openclaw:sync -- --target ~/.openclaw/agents --repo-path <repo-path-on-vps>` when you are ready to sync the hardened agent workspaces
8. Configure memory in `openclaw.json` — add the QMD block from `openclaw/references/memory-backends.md` for free local hybrid search (recommended), or run `openclaw plugins install @supermemory/openclaw-supermemory` for cloud memory (optional, ~$20/mo)
9. Create the `knowledge/` directory: `mkdir -p knowledge/niches knowledge/buyers knowledge/competitors knowledge/patterns` — agents will write research findings here for cross-run persistence

## Canonical Workflow

The factory has five product streams:
- `templates`
- `planners`
- `art`
- `prompts`
- `ebooks`

Default full-run sequence:
1. Research niches into `logs/niche-brief.json`
2. Write buyer research per niche in `products/{stream}/{niche-slug}-buyer-research.md`
3. Write design specs per niche in `products/{stream}/{niche-slug}-design-spec.md`
4. Build products and create `products/{stream}/{niche-slug}-listing.json`
5. Run brand, legal, and QA approvals into `logs/approvals/`
6. Publish only after QA passes and a human approves the release
7. Draft marketing assets into the queue folders under `logs/`

Weekly operations sequence:
1. Update `logs/analytics.json`
2. Update `logs/finance.json`
3. Review `logs/growth-experiments.md`
4. Write feedback summaries in `logs/feedback/`
5. Update `logs/weekly-report.md`

## OpenClaw Hardening

Use the repo-side OpenClaw workspaces in `openclaw/workspaces/` when you want stronger behavior without changing the global OpenClaw config.

Default discipline for this repo:
- Keep `main` narrow: routing, approvals, summaries, and memory hygiene
- Keep specialist sessions narrow by domain instead of using one giant chat
- Treat `MEMORY.md` as durable memory only; large research lives in repo files, Notion, or searchable knowledge stores
- Treat `TOOLS.md` as the behavioral contract for each agent; only `codex` should mutate the repo or use MCP-backed external systems by default
- Treat `.claude/agents/` as the legacy role library used on demand, not a set of always-on agents

## Commands

- `npm run bootstrap` creates any missing folders and seed files
- `npm run validate` checks that the workspace is structurally ready
- `npm run factory` writes a runbook for a full factory pass
- `npm run weekly` writes a runbook for weekly ops
- `npm run dry-run` writes a factory runbook with publishing disabled
- `npm run templates|planners|prompts|art|ebooks` writes a runbook for one stream
- `npm run analytics` pulls Gumroad analytics
- `npm run finance` calculates weekly P&L
- `npm run publish -- --listing <path> [--file <path>] [--dry-run]` validates or publishes one listing
- `npm run openclaw:validate` validates the hardened OpenClaw workspace templates
- `npm run openclaw:sync -- --target ~/.openclaw/agents --repo-path <repo-path-on-vps>` syncs the hardened agent workspaces into an existing OpenClaw install

## Non-Negotiables

1. Do not publish if brand approval is missing.
2. Do not publish if legal approval is missing.
3. Do not publish if QA did not issue a PASS verdict.
4. Do not publish a niche already present in `logs/published.json`.
5. Keep all generated assets and queue outputs inside this repository.
6. Keep OpenClaw memory lean. Only durable truths belong in `MEMORY.md`.
7. Route repo mutation, MCP-backed Figma, and MCP-backed Notion tasks to `codex` by default.
8. Treat this `AGENTS.md` file plus the `gumroad-factory` skill as the OpenClaw entrypoint for this repo.
