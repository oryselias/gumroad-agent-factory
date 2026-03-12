# OpenClaw Workspace Layer

This folder is the source of truth for the repo-side OpenClaw hardening layer.

It is designed for users who want a smarter, safer, and cheaper OpenClaw workflow without immediately changing the global OpenClaw config.

## Goals

- Keep the orchestrator focused so it does not become droopy from context bloat
- Move durable memory into lean `MEMORY.md` files instead of giant chats
- Give each specialist agent a clear tool and responsibility boundary
- Route repo mutation and MCP-backed tasks to `codex` by default
- Keep publishing human-gated

## What is here

- `workspaces/` contains the six agent workspaces: `main`, `research`, `design`, `product`, `launch`, `codex`
- `references/` contains shared docs on channel routing, token/memory discipline, and permission boundaries

## Expected OpenClaw hooks

This layer works best when these hooks are already enabled in your OpenClaw install:
- `session-memory`
- `bootstrap-extra-files`
- `command-logger`
- `boot-md`

## Syncing into an existing OpenClaw install

Use:

```bash
npm run openclaw:sync -- --target ~/.openclaw/agents --repo-path /absolute/path/to/your/repo
```

That copies the repo-side workspaces into OpenClaw's existing agent directories using the expected shape:

```text
~/.openclaw/agents/<agent-id>/agent/
```

Each synced workspace receives the shared references under `_shared/`.

## Important limitation

This repo-side layer improves behavior and discipline, but it does not hard-enforce live OpenClaw tool permissions by itself. Hard enforcement still happens in the live OpenClaw config.
