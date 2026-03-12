---
name: gumroad-factory
description: Run the Gumroad product factory hybrid pipeline. Use when asked to execute the factory, build products, run QA, publish to Gumroad, or manage the handoff between Claude Code and Antigravity.
---

# Gumroad Factory (Hybrid Pipeline)

## Architecture
Two-workspace pipeline:
- **Claude Code** (this repo): Research, design specs, copy, QA, publishing
- **Antigravity** (frontend-studio/): Frontend template builds
- **Handoff**: `handoff/inbox/` (specs) ↔ `handoff/outbox/` (builds)

## Running the Factory

### Full Product Run (Templates)
1. Read `.claude/CLAUDE.md` for pipeline overview
2. Run steps 1-3 (trend-researcher → ux-researcher → ui-designer) as Claude Code agents
3. Copy design spec to `handoff/inbox/{slug}-spec.md` for Antigravity
4. **PAUSE** — Tell user to run Antigravity on the spec
5. After delivery to `handoff/outbox/{slug}/`, run steps 5-8 (copywriter → brand → legal → reality-checker)
6. If QA passes, package and publish

### Full Product Run (Non-Templates)
Same as above but Step 4 uses Claude Code builder agents directly (no Antigravity handoff).

### Key References
- `.claude/agents/lean-factory.md` — Full orchestrator with step-by-step
- `skills/handoff-protocol/SKILL.md` — Spec format for Antigravity
- `brand/brand-guidelines.md` — Visual & voice rules
- `.claude/CLAUDE.md` — Quality standards per stream

### Builder Mapping
- templates → **Antigravity** (via handoff)
- planners → planner-builder (Claude Code)
- prompts → prompt-pack-builder (Claude Code)
- art → image-prompt-engineer (Claude Code)
- ebooks → ebook-builder (Claude Code)

### Publishing
- Prefer `npm run publish -- --listing <path> --dry-run` before a real publish
- Real publish requires `GUMROAD_ACCESS_TOKEN`
- Templates ship as ZIP (multi-file: HTML + CSS + JS + assets)

### Validation Rules
- Keep JSON logs parseable
- Verify handoff/outbox delivery before running QA
- reality-checker must PASS before publish
- brand-guardian must APPROVE before publish
- legal-compliance-checker must CLEAR before publish
