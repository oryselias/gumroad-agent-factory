# Token and Memory Playbook

Use these rules to keep OpenClaw fast and cheap:

1. Keep the `main` agent narrow. It should route, summarize, and approve; it should not do all work itself.
2. Keep specialist sessions narrow by topic. One giant session is worse than several focused ones.
3. Save only durable truths to `MEMORY.md`. Large research belongs in repo files, queues, Notion, or searchable stores.
4. Read only the files needed for the current task. Do not reload the whole repo for routine follow-ups.
5. Summarize before switching domains. If a session feels bloated, write down the durable state and continue cleanly.
6. Keep bootstrap files short. Long `AGENTS.md`, `SOUL.md`, `TOOLS.md`, and `MEMORY.md` files cost tokens on every turn.
7. Route repo edits, shell work, git work, and MCP-backed work to `codex` by default.
8. Prefer drafts and queues over live side effects until approvals are explicit.
