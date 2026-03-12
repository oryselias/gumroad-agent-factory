# Permission Model

Behavioral tool boundaries for this repo:

- `main`: route work, summarize, approve, and maintain durable memory. Avoid runtime, shell, git, or direct repo mutation.
- `research`: read, browse, search, and synthesize. Avoid runtime, shell, git, or external system mutation.
- `design`: read, browse, and produce design briefs. Ask `codex` for Figma MCP reads if needed.
- `product`: assemble listing copy, metadata, and packaging docs. Avoid shell/git.
- `launch`: coordinate QA, approvals, queues, analytics kickoff, and publish preparation. Do not live publish without approval.
- `codex`: the implementation worker. It may mutate the repo, run builds/tests, use git, and use MCP-backed Notion/Figma work when explicitly asked.

These are repo-side behavior rules. Live OpenClaw config should enforce the same boundaries later.
