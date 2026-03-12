# Lean Factory Run

**Generated:** 2026-03-12T08:17:59.499Z
**Stream:** templates
**Mode:** DRY RUN (no publish)
**Builder:** template-builder
**Price range:** $49-$79
**Existing catalog:** 0 products
Niche will be determined by trend-researcher in Phase 1.

---

## Pipeline (8 agents, 3 phases)

### PHASE 1: Research (use model: haiku)

**Step 1: Trend Research**
- Agent: `trend-researcher` | Model: **haiku** | Max turns: 6
- Task: Find ONE high-potential niche for the **templates** stream only.
- Input: Read `logs/published.json` to avoid duplicates.
- Output: Write to `logs/niche-brief.json` with a single niche entry for stream="templates".
- Existing niches to avoid: none yet
- IMPORTANT: Only research ONE niche for ONE stream (templates). Do not research all 5 streams.

**Step 2: Buyer Research**
- Agent: `ux-researcher` | Model: **haiku** | Max turns: 6
- Task: Validate buyer demand for the selected niche.
- Input: Read `logs/niche-brief.json`, extract the templates niche.
- Output: Write to `products/templates/{niche-slug}-buyer-research.md`
- Gate: If verdict is "DO NOT BUILD", stop the run and report why.

**Step 3: Design Spec**
- Agent: `ui-designer` | Model: **haiku** | Max turns: 5
- Task: Create ONE design spec for the selected niche.
- Input: Read niche brief + buyer research.
- Output: Write to `products/templates/{niche-slug}-design-spec.md`

### PHASE 2: Build + Copy (use model: sonnet)

**Step 4: Build Product**
- Agent: `template-builder` | Model: **sonnet** | Max turns: 15
- Task: Build the complete product artifact.
- Input: Read niche brief, buyer research, and design spec.
- Output: Write product to `products/templates/{niche-slug}.html` + listing JSON.
- This is the most important step. Give the builder full context and let it work.

**Step 5: Write Listing Copy**
- Agent: `copywriter` | Model: **sonnet** | Max turns: 5
- Task: Write high-converting Gumroad listing copy.
- Input: Read builder's listing JSON + buyer research.
- Output: Overwrite `products/templates/{niche-slug}-listing.json` with final copy.

### PHASE 3: QA + Publish (use model: haiku)

**Step 6: Brand Check**
- Agent: `brand-guardian` | Model: **haiku** | Max turns: 4
- Task: Check product + listing against brand guidelines.
- Input: Read `brand/brand-guidelines.md`, product file, listing JSON, design spec.
- Output: Write `logs/approvals/{niche-slug}-brand-review.md` — must contain "APPROVED".

**Step 7: Legal Check**
- Agent: `legal-compliance-checker` | Model: **haiku** | Max turns: 4
- Task: Check listing for compliance issues.
- Input: Read listing JSON + product file.
- Output: Write `logs/approvals/{niche-slug}-legal-review.md` — must contain "CLEAR".

**Step 8: QA Gate**
- Agent: `reality-checker` | Model: **haiku** | Max turns: 6
- Task: Final quality check — verify everything is complete and correct.
- Input: Read ALL product files, listing JSON, brand review, legal review, published.json.
- Output: Write `logs/approvals/{niche-slug}-qa-verdict.md` — must contain "PASS".
- Gate: If FAIL, report what needs fixing. Do NOT proceed to publish.

### PUBLISH: SKIPPED (dry-run mode)
- Run: `node scripts/publish.js --listing products/templates/{niche-slug}-listing.json --dry-run`
- This validates the listing without actually publishing to Gumroad.

---

## Model Cost Optimization

| Phase | Agent | Model | Why |
|-------|-------|-------|-----|
| Research | trend-researcher | haiku | Web search + summarize |
| Research | ux-researcher | haiku | Research + summarize |
| Research | ui-designer | haiku | Structured spec from inputs |
| Build | template-builder | **sonnet** | Core product quality |
| Build | copywriter | **sonnet** | Sales copy quality |
| QA | brand-guardian | haiku | Checklist comparison |
| QA | legal-compliance | haiku | Checklist comparison |
| QA | reality-checker | haiku | File verification |

**Estimated token usage:** ~150K-300K tokens total per run.
**Pro subscription:** Covers all of this within daily limits.

---

## Orchestration Instructions

When executing this runbook, follow these rules:

1. **Sequential phases** — complete each step before starting the next.
2. **Use the Agent tool** with `model` parameter to control costs.
3. **Check outputs** — after each agent, verify the output file was written.
4. **Stop on failure** — if buyer research says DO NOT BUILD, or QA says FAIL, stop and report.
5. **One product per run** — this runbook builds exactly ONE product.
6. **Pass full context** — when spawning each agent, include the niche slug and relevant file paths.
