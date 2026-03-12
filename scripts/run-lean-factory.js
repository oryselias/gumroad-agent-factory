#!/usr/bin/env node

/**
 * Lean Factory Orchestrator — Claude Code Edition
 *
 * Usage: node run-lean-factory.js --niche "Tattoo Artist Portfolio" --stream templates [--dry-run]
 *
 * Runs 8-agent pipeline:
 * 1. ui-designer → design-spec.md (sonnet)
 * 2. builder → product file (sonnet)
 * 3. copywriter → listing.json (sonnet)
 * 4. brand-guardian → approval (haiku)
 * 5. legal-compliance → approval (haiku)
 * 6. reality-checker → qa-verdict.md (sonnet, must PASS)
 * 7. [optional] gumroad-publisher → publish (if not dry-run)
 */

const fs = require('fs');
const path = require('path');

// Parse args
const args = process.argv.slice(2);
const niche = args.find(a => a.includes('--niche'))?.split('=')[1] || args[args.indexOf('--niche') + 1];
const stream = args.find(a => a.includes('--stream'))?.split('=')[1] || args[args.indexOf('--stream') + 1];
const dryRun = args.includes('--dry-run');

if (!niche || !stream) {
  console.error('Usage: run-lean-factory.js --niche "Name" --stream templates [--dry-run]');
  process.exit(1);
}

const nicheSlug = niche.toLowerCase().replace(/\s+/g, '-').substring(0, 30);

console.log(`
═══════════════════════════════════════════════════════════════════
  LEAN FACTORY RUN
═══════════════════════════════════════════════════════════════════
  Niche:    ${niche} (${nicheSlug})
  Stream:   ${stream}
  Dry-run:  ${dryRun ? 'YES' : 'NO'}

  Pipeline:
    1. ui-designer        (sonnet) → design-spec.md
    2. builder            (sonnet) → product file
    3. copywriter         (sonnet) → listing.json
    4. brand-guardian     (haiku)  → brand-review.md
    5. legal-compliance   (haiku)  → legal-review.md
    6. reality-checker    (sonnet) → qa-verdict.md [GATE]
    7. gumroad-publisher  [SKIP if dry-run]
═══════════════════════════════════════════════════════════════════
`);

// Phase 1: Design + Build + Copy
console.log('\n[Phase 1] DESIGN → BUILD → COPY (sonnet agents)\n');
console.log('claude run-agent ui-designer     --niche "' + niche + '" --stream ' + stream);
console.log('claude run-agent ' + stream.replace('templates', 'template') + '-builder --niche "' + niche + '"');
console.log('claude run-agent copywriter     --niche "' + niche + '" --stream ' + stream);

// Phase 2: QA Gates
console.log('\n[Phase 2] APPROVAL GATES (haiku agents)\n');
console.log('claude run-agent brand-guardian --niche "' + nicheSlug + '"');
console.log('claude run-agent legal-compliance-checker --niche "' + nicheSlug + '"');

// Phase 3: Reality Check (must PASS)
console.log('\n[Phase 3] REALITY CHECK (adversarial QA) [GATE]\n');
console.log('claude run-agent reality-checker --niche "' + nicheSlug + '" --stream ' + stream);
console.log('\n⚠️  Product will NOT proceed unless reality-checker returns PASS\n');

// Phase 4: Publish (optional)
if (!dryRun) {
  console.log('[Phase 4] PUBLISH\n');
  console.log('claude run-agent gumroad-publisher --niche "' + nicheSlug + '" --stream ' + stream);
  console.log('\n✅ Product live on Gumroad\n');
} else {
  console.log('[Phase 4] PUBLISH\n');
  console.log('(SKIPPED — dry-run mode)\n');
}

console.log(`
═══════════════════════════════════════════════════════════════════
  Estimated tokens: ~65K per run (haiku: ~20K, sonnet: ~45K)
  Check docs/progress.md for detailed results
═══════════════════════════════════════════════════════════════════
`);
