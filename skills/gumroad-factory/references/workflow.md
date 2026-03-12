# Workflow (Hybrid Pipeline)

## Full Factory Run — Templates

```
Claude Code                          Antigravity
────────────                        ────────────
1. trend-researcher (haiku)
   → logs/niche-brief.json
2. ux-researcher (haiku)
   → products/templates/{slug}-buyer-research.md
3. ui-designer (sonnet)
   → products/templates/{slug}-design-spec.md
   → handoff/inbox/{slug}-spec.md
                                    4. BUILD from spec
                                       → handoff/outbox/{slug}/
                                         (index.html, styles.css, script.js, assets/)
5. copywriter (sonnet)
   → products/templates/{slug}-listing.json
6. brand-guardian (haiku)            ← parallel
   → logs/approvals/{slug}-brand-review.md
7. legal-compliance (haiku)          ← parallel
   → logs/approvals/{slug}-legal-review.md
8. reality-checker (sonnet)
   → logs/approvals/{slug}-qa-verdict.md
9. Package ZIP + publish to Gumroad
```

## Full Factory Run — Non-Templates

Same as above, but Step 4 uses Claude Code builder agent directly (no Antigravity handoff).
- planners → planner-builder
- prompts → prompt-pack-builder
- art → image-prompt-engineer
- ebooks → ebook-builder

## Weekly Ops

1. analytics-tracker → logs/analytics.json
2. finance-tracker → logs/finance.json
3. experiment-tracker → logs/growth-experiments.md
4. feedback-synthesizer → logs/feedback/
5. growth-hacker → pricing recommendations
6. support-responder → logs/support-queue/
7. executive-summary-generator → logs/weekly-report.md

## Required Files Per Niche

- `products/{stream}/{slug}-buyer-research.md`
- `products/{stream}/{slug}-design-spec.md`
- `handoff/outbox/{slug}/` (for templates — multi-file build)
- `products/{stream}/{slug}-listing.json`
- `logs/approvals/{slug}-brand-review.md`
- `logs/approvals/{slug}-legal-review.md`
- `logs/approvals/{slug}-qa-verdict.md`
