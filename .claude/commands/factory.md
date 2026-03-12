# /factory — Run the Lean Factory Pipeline

Build ONE digital product end-to-end: research niche, design system, build product, write copy, QA gate, publish.

## Usage
```
/factory templates
/factory ebooks --dry-run
/factory prompts --niche ai-resume-prompts
```

## Arguments
- First arg: **stream** (required) — one of: `templates`, `planners`, `prompts`, `art`, `ebooks`
- `--dry-run` — skip Gumroad publish, just build and QA
- `--niche <slug>` — skip trend research, use this niche directly

## Builder Map
| Stream | Builder Agent | File Extension |
|--------|--------------|---------------|
| templates | template-builder | .html |
| planners | planner-builder | .md |
| prompts | prompt-pack-builder | .zip |
| art | image-prompt-engineer | .zip |
| ebooks | ebook-builder | .md |

## Pipeline

Execute these steps sequentially. Each step spawns a subagent. Do not proceed to the next step until the current one completes and you've verified the output file exists.

### Step 1: Trend Research (skip if --niche provided)
- **Agent:** `trend-researcher` | **Model:** `haiku`
- **Prompt:** Research ONE niche for the {stream} stream. Read `logs/published.json` to avoid duplicates. Write a single entry to `logs/niche-brief.json`. Only research this one stream, not all five.
- **After:** Read `logs/niche-brief.json`, extract the niche slug for this stream. Use this slug for ALL subsequent steps.

If `--niche` was provided, skip this step. Write a minimal niche brief to `logs/niche-brief.json` with the provided slug and stream, then proceed.

### Step 2: Buyer Research
- **Agent:** `ux-researcher` | **Model:** `haiku`
- **Prompt:** Validate buyer demand for niche "{niche-slug}" in the {stream} stream. Read `logs/niche-brief.json` for context. Write to `products/{stream}/{niche-slug}-buyer-research.md`.
- **GATE:** If the verdict says "DO NOT BUILD" — STOP and tell the user why. Do not continue.

### Step 3: Design Spec
- **Agent:** `ui-designer` | **Model:** `sonnet`
- **Prompt:** Create a complete design system spec for niche "{niche-slug}" in the {stream} stream. Read the niche brief at `logs/niche-brief.json` and buyer research at `products/{stream}/{niche-slug}-buyer-research.md`. Read brand guidelines at `brand/brand-guidelines.md`. Write to `products/{stream}/{niche-slug}-design-spec.md`.
- This MUST run on sonnet. The design spec drives all downstream quality — haiku produces generic tokens.

### Step 4: Build Product
- **Agent:** `{builder-from-table-above}` | **Model:** `sonnet`
- **Prompt:** Build a complete {stream} product for niche "{niche-slug}". Read the niche brief at `logs/niche-brief.json`, buyer research at `products/{stream}/{niche-slug}-buyer-research.md`, and design spec at `products/{stream}/{niche-slug}-design-spec.md`. The design spec is the source of truth — implement every token, hover state, and transition exactly as specified. Write product to `products/{stream}/{niche-slug}{ext}` and initial listing to `products/{stream}/{niche-slug}-listing.json`.
- This is the most important step. Give it full file paths so it reads everything.

### Step 5: Write Copy
- **Agent:** `copywriter` | **Model:** `sonnet`
- **Prompt:** Write premium Gumroad listing copy for "{niche-slug}" in the {stream} stream. Read the current listing JSON at `products/{stream}/{niche-slug}-listing.json` and buyer research at `products/{stream}/{niche-slug}-buyer-research.md`. Overwrite the listing JSON with final copy including title, tagline, description, feature_bullets, faq, tags, and thumbnail_text.

### Steps 6+7: Brand + Legal Check (PARALLEL)
Spawn BOTH agents in a single message with two Agent tool calls:

- **Agent:** `brand-guardian` | **Model:** `haiku`
  **Prompt:** Check the product at `products/{stream}/{niche-slug}{ext}` and listing at `products/{stream}/{niche-slug}-listing.json` against brand guidelines at `brand/brand-guidelines.md` and design spec at `products/{stream}/{niche-slug}-design-spec.md`. Write verdict to `logs/approvals/{niche-slug}-brand-review.md`. Include "APPROVED" if passing.

- **Agent:** `legal-compliance-checker` | **Model:** `haiku`
  **Prompt:** Check the listing at `products/{stream}/{niche-slug}-listing.json` and product at `products/{stream}/{niche-slug}{ext}` for compliance. Verify license statement, refund policy, AI disclosure if needed, no misleading claims. Write verdict to `logs/approvals/{niche-slug}-legal-review.md`. Include "CLEAR" if passing.

Wait for BOTH to complete before proceeding.

### Step 8: QA Gate
- **Agent:** `reality-checker` | **Model:** `sonnet`
- **Prompt:** Run adversarial QA on the {stream} product "{niche-slug}". Read: product at `products/{stream}/{niche-slug}{ext}`, design spec at `products/{stream}/{niche-slug}-design-spec.md`, listing at `products/{stream}/{niche-slug}-listing.json`, brand review at `logs/approvals/{niche-slug}-brand-review.md`, legal review at `logs/approvals/{niche-slug}-legal-review.md`, published products at `logs/published.json`. Default to FAIL. Write verdict to `logs/approvals/{niche-slug}-qa-verdict.md`.
- This MUST run on sonnet. Haiku misses hardcoded values and content claim mismatches.
- **GATE:** If verdict is FAIL — STOP. Report the specific issues to the user. Do not publish.

### Step 9: Publish (skip if --dry-run)
- Run: `node scripts/publish.js --listing products/{stream}/{niche-slug}-listing.json --file products/{stream}/{niche-slug}{ext}`
- If `--dry-run`, skip this step and tell the user: "Dry run complete. Product passed QA. Run `/factory {stream} --niche {niche-slug}` without --dry-run to publish."

## After Completion
Report to the user:
1. What niche was built
2. What files were created (with paths)
3. QA verdict (PASS/CONDITIONAL PASS/FAIL)
4. If published: the Gumroad URL
5. If dry-run: reminder to publish when ready

## Rules
1. ONE product per run. Never run multiple streams.
2. STOP on "DO NOT BUILD" from buyer research.
3. STOP on "FAIL" from reality-checker.
4. Never downgrade ui-designer or reality-checker to haiku.
5. Pass the niche-slug explicitly to every agent.
6. Verify each output file exists before proceeding to the next step.
