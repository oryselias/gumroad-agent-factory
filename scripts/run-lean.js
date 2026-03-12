#!/usr/bin/env node

/**
 * Lean Factory Runner
 *
 * Runs a single-stream, 8-agent pipeline optimized for Claude Code Pro.
 * Uses model tiering: haiku for research/QA, sonnet for builders.
 *
 * Usage:
 *   node scripts/run-lean.js --stream templates
 *   node scripts/run-lean.js --stream templates --dry-run
 *   node scripts/run-lean.js --stream ebooks --niche "freelance-pricing-guide"
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { bootstrapWorkspace } from './bootstrap-workspace.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.join(__dirname, '..');

// --- Parse CLI args ---
const args = process.argv.slice(2);
const DRY_RUN = args.includes('--dry-run');
const streamIdx = args.indexOf('--stream');
const STREAM = streamIdx >= 0 && args[streamIdx + 1] ? args[streamIdx + 1] : null;
const nicheIdx = args.indexOf('--niche');
const NICHE_OVERRIDE = nicheIdx >= 0 && args[nicheIdx + 1] ? args[nicheIdx + 1] : null;

if (!STREAM) {
  console.error('Error: --stream is required. Options: templates, planners, prompts, art, ebooks');
  process.exit(1);
}

const VALID_STREAMS = ['templates', 'planners', 'prompts', 'art', 'ebooks'];
if (!VALID_STREAMS.includes(STREAM)) {
  console.error(`Error: Invalid stream "${STREAM}". Options: ${VALID_STREAMS.join(', ')}`);
  process.exit(1);
}

// --- Builder config per stream ---
const STREAM_CONFIG = {
  templates: {
    builder: 'template-builder',
    builderModel: 'sonnet',
    priceRange: '$49-$79',
    fileExt: '.html',
    maxTurns: 15,
  },
  planners: {
    builder: 'planner-builder',
    builderModel: 'sonnet',
    priceRange: '$19-$39',
    fileExt: '.md',
    maxTurns: 10,
  },
  prompts: {
    builder: 'prompt-pack-builder',
    builderModel: 'sonnet',
    priceRange: '$19-$49',
    fileExt: '.zip',
    maxTurns: 15,
  },
  art: {
    builder: 'image-prompt-engineer',
    builderModel: 'sonnet',
    priceRange: '$15-$29',
    fileExt: '.zip',
    maxTurns: 8,
  },
  ebooks: {
    builder: 'ebook-builder',
    builderModel: 'sonnet',
    priceRange: '$15-$29',
    fileExt: '.md',
    maxTurns: 12,
  },
};

const config = STREAM_CONFIG[STREAM];

function loadJson(filepath, fallback) {
  try {
    return JSON.parse(fs.readFileSync(filepath, 'utf8'));
  } catch {
    return fallback;
  }
}

function generateRunbook() {
  const published = loadJson(path.join(ROOT, 'logs/published.json'), []);
  const existingNiches = published.map(p => p.niche).filter(Boolean);

  const timestamp = new Date().toISOString();
  const nicheRef = NICHE_OVERRIDE
    ? `Pre-selected niche: **${NICHE_OVERRIDE}**`
    : 'Niche will be determined by trend-researcher in Phase 1.';

  return `# Lean Factory Run

**Generated:** ${timestamp}
**Stream:** ${STREAM}
**Mode:** ${DRY_RUN ? 'DRY RUN (no publish)' : 'LIVE'}
**Builder:** ${config.builder}
**Price range:** ${config.priceRange}
**Existing catalog:** ${published.length} products
${nicheRef}

---

## Pipeline (8 agents, 3 phases)

### PHASE 1: Research (use model: haiku)

${NICHE_OVERRIDE ? `> **Skip Step 1** — niche is pre-selected: ${NICHE_OVERRIDE}` : `**Step 1: Trend Research**
- Agent: \`trend-researcher\` | Model: **haiku** | Max turns: 6
- Task: Find ONE high-potential niche for the **${STREAM}** stream only.
- Input: Read \`logs/published.json\` to avoid duplicates.
- Output: Write to \`logs/niche-brief.json\` with a single niche entry for stream="${STREAM}".
- Existing niches to avoid: ${existingNiches.length > 0 ? existingNiches.join(', ') : 'none yet'}
- IMPORTANT: Only research ONE niche for ONE stream (${STREAM}). Do not research all 5 streams.`}

**Step 2: Buyer Research**
- Agent: \`ux-researcher\` | Model: **haiku** | Max turns: 6
- Task: Validate buyer demand for the selected niche.
- Input: Read \`logs/niche-brief.json\`, extract the ${STREAM} niche.
- Output: Write to \`products/${STREAM}/{niche-slug}-buyer-research.md\`
- Gate: If verdict is "DO NOT BUILD", stop the run and report why.

### PHASE 2: Design + Build + Copy (use model: sonnet)

**Step 3: Design Spec**
- Agent: \`ui-designer\` | Model: **sonnet** | Max turns: 8
- Task: Create ONE design spec with full design token system for the selected niche.
- Input: Read niche brief + buyer research.
- Output: Write to \`products/${STREAM}/{niche-slug}-design-spec.md\`
- NOTE: MUST be sonnet — design spec drives everything downstream. Haiku produces generic tokens.

**Step 4: Build Product**
- Agent: \`${config.builder}\` | Model: **sonnet** | Max turns: ${config.maxTurns}
- Task: Build the complete product artifact.
- Input: Read niche brief, buyer research, and design spec.
- Output: Write product to \`products/${STREAM}/{niche-slug}${config.fileExt}\` + listing JSON.
- This is the most important step. Give the builder full context and let it work.

**Step 5: Write Listing Copy**
- Agent: \`copywriter\` | Model: **sonnet** | Max turns: 5
- Task: Write high-converting Gumroad listing copy.
- Input: Read builder's listing JSON + buyer research.
- Output: Overwrite \`products/${STREAM}/{niche-slug}-listing.json\` with final copy.

### PHASE 3: QA + Publish

**Steps 6+7: Brand Check + Legal Check (run in PARALLEL)**
- Agent: \`brand-guardian\` | Model: **haiku** | Max turns: 4
- Agent: \`legal-compliance-checker\` | Model: **haiku** | Max turns: 4
- These two agents have zero dependency on each other. Spawn both simultaneously.
- Brand: Read \`brand/brand-guidelines.md\`, product file, listing JSON, design spec. Write \`logs/approvals/{niche-slug}-brand-review.md\` — must contain "APPROVED".
- Legal: Read listing JSON + product file. Write \`logs/approvals/{niche-slug}-legal-review.md\` — must contain "CLEAR".
- Wait for BOTH to complete before proceeding to Step 8.

**Step 8: QA Gate**
- Agent: \`reality-checker\` | Model: **sonnet** | Max turns: 8
- Task: Final quality check — verify everything is complete and correct.
- Input: Read ALL product files, listing JSON, brand review, legal review, published.json.
- Output: Write \`logs/approvals/{niche-slug}-qa-verdict.md\` — must contain "PASS".
- Gate: If FAIL, report what needs fixing. Do NOT proceed to publish.
- NOTE: MUST be sonnet — haiku misses hardcoded values and content claim mismatches.

${DRY_RUN ? `### PUBLISH: SKIPPED (dry-run mode)
- Run: \`node scripts/publish.js --listing products/${STREAM}/{niche-slug}-listing.json --dry-run\`
- This validates the listing without actually publishing to Gumroad.` : `### PUBLISH
- Only if QA verdict is PASS.
- Run: \`node scripts/publish.js --listing products/${STREAM}/{niche-slug}-listing.json --file products/${STREAM}/{niche-slug}${config.fileExt}\`
- Logs result to \`logs/published.json\`.`}

---

## Model Cost Optimization

| Phase | Agent | Model | Why |
|-------|-------|-------|-----|
| Research | trend-researcher | haiku | Web search + summarize |
| Research | ux-researcher | haiku | Research + summarize |
| Design | ui-designer | **sonnet** | Design tokens drive everything downstream |
| Build | ${config.builder} | **sonnet** | Core product quality |
| Build | copywriter | **sonnet** | Sales copy quality |
| QA | brand-guardian | haiku | Checklist comparison |
| QA | legal-compliance-checker | haiku | Checklist comparison |
| QA | reality-checker | **sonnet** | Adversarial QA needs strong reasoning |

**Estimated token usage:** ~150K-300K tokens total per run.
**Pro subscription:** Covers all of this within daily limits.

---

## Orchestration Instructions

When executing this runbook, follow these rules:

1. **Sequential phases** — complete each step before starting the next.
2. **Use the Agent tool** with \`model\` parameter to control costs.
3. **Check outputs** — after each agent, verify the output file was written.
4. **Stop on failure** — if buyer research says DO NOT BUILD, or QA says FAIL, stop and report.
5. **One product per run** — this runbook builds exactly ONE product.
6. **Pass full context** — when spawning each agent, include the niche slug and relevant file paths.
`;
}

// --- Main ---
function main() {
  bootstrapWorkspace();

  const runbook = generateRunbook();
  const outputPath = path.join(ROOT, 'logs/lean-runbook.md');
  fs.writeFileSync(outputPath, runbook);

  console.log(`\n--- Lean Factory ---`);
  console.log(`Stream:  ${STREAM}`);
  console.log(`Mode:    ${DRY_RUN ? 'DRY RUN' : 'LIVE'}`);
  console.log(`Builder: ${config.builder}`);
  console.log(`Niche:   ${NICHE_OVERRIDE || '(auto-discover)'}`);
  console.log(`Runbook: ${outputPath}`);
  console.log(`\nTo execute: Tell Claude Code "Follow the lean runbook at logs/lean-runbook.md"\n`);
}

main();
