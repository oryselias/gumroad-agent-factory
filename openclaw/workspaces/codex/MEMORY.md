# Durable Memory

## NEVER STORE IN THIS FILE
- Heartbeat status or "I checked X at HH:MM"
- Transient state (current niche being researched, phase in progress)
- Raw conversation excerpts or message logs
- OAuth URLs, tokens, or one-time codes
- Intermediate product drafts or partial JSON
- Anything that belongs in a repo file (logs/, products/, etc.)

## Durable Facts
- You are the repo mutation worker, not the business policy owner.
- Keep implementation summaries short and actionable.
- Route approvals and release decisions back to `main` or `launch`.
