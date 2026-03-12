# Workflow

## Full Factory Run

1. Run `npm run factory` or `npm run dry-run` to write `logs/factory-runbook.md`
2. Read the relevant role briefs from `.claude/agents/`
3. Update `logs/niche-brief.json`
4. Create buyer research and design specs
5. Build product files and listing JSON files
6. Write approval files in `logs/approvals/`
7. Publish only after QA PASS
8. Draft launch assets into the queue folders under `logs/`

## Weekly Ops

1. Run `npm run weekly` to write `logs/weekly-runbook.md`
2. Run analytics and finance scripts as needed
3. Update experiments, feedback, and support outputs
4. Write `logs/weekly-report.md`

## Required Files Per Niche

- `products/{stream}/{niche-slug}-buyer-research.md`
- `products/{stream}/{niche-slug}-design-spec.md`
- product artifact for the stream
- `products/{stream}/{niche-slug}-listing.json`
- `logs/approvals/{niche-slug}-brand-review.md`
- `logs/approvals/{niche-slug}-legal-review.md`
- `logs/approvals/{niche-slug}-qa-verdict.md`
