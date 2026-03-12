---
name: gumroad-factory
description: Run and maintain the Gumroad product factory workspace on OpenClaw or Codex-style agents. Use when asked to execute the factory, weekly ops, Gumroad publishing, niche research, product generation, approvals, queue-based marketing tasks, or to harden OpenClaw memory/tool behavior for this repository.
---

# Gumroad Factory

Start every substantial task by reading `AGENTS.md`.

On a fresh clone or VPS import:
1. Run `npm run bootstrap`
2. Run `npm run validate`
3. Run `npm run openclaw:validate`
4. Read `.env.example` before assuming any secret or cost variable names

Use `scripts/run-factory.js` to generate the current runbook before executing a full run or weekly ops cycle.

For workflow detail, read:
- `references/workflow.md` for phase order and output locations
- `references/agent-map.md` for which legacy role brief to open
- `../../openclaw/README.md` when the task is about OpenClaw hardening, memory hygiene, or safe multi-agent use

Use the legacy briefs in `.claude/agents/` as specialist references. Read only the files needed for the current phase.

OpenClaw hardening rules:
- Prefer the repo-side `openclaw/workspaces/` layer before changing the global OpenClaw config
- Keep memory curated; only durable truths belong in `MEMORY.md`
- Keep `main` narrow and route repo mutation or MCP-backed work to `codex`
- Use `npm run openclaw:sync -- --target ~/.openclaw/agents --repo-path <repo-path>` to sync the agent workspace templates into an existing OpenClaw install

Publishing rules:
- Prefer `npm run publish -- --listing <path> --dry-run` before a real publish
- Real publish requires `GUMROAD_ACCESS_TOKEN`
- If the listing does not declare a concrete artifact path, pass `--file`

Validation rules:
- Keep JSON logs parseable
- Create missing directories with `npm run bootstrap` instead of ad hoc shell commands
- Preserve existing user-created logs and products unless the task explicitly replaces them
