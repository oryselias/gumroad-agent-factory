// scripts/run-factory.js
// Gumroad Factory — Main Orchestrator
// Run with: node scripts/run-factory.js [--stream <type>] [--dry-run] [--weekly]

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Parse CLI args
const args = process.argv.slice(2);
const DRY_RUN = args.includes('--dry-run');
const WEEKLY = args.includes('--weekly');
const streamIdx = args.indexOf('--stream');
const STREAM = streamIdx >= 0 && args[streamIdx + 1] ? args[streamIdx + 1] : 'all';

const PUBLISHED_LOG = path.join(__dirname, '../logs/published.json');

function loadJSON(filepath, fallback = []) {
  try { return JSON.parse(fs.readFileSync(filepath, 'utf8')); }
  catch { return fallback; }
}

function printBanner() {
  console.log(`
========================================
  GUMROAD PRODUCT FACTORY
  26-Agent Autonomous Revenue System
========================================
Mode: ${DRY_RUN ? 'DRY RUN (no publish)' : 'LIVE'}
Stream: ${STREAM}
${WEEKLY ? 'Weekly ops mode' : 'Full production run'}
`);
}

function printPhase(n, name, agents) {
  console.log(`\n${'─'.repeat(50)}`);
  console.log(`PHASE ${n}: ${name}`);
  console.log(`Agents: ${agents.join(', ')}`);
  console.log('─'.repeat(50));
}

function getPhasePrompt(phase) {
  const prompts = {
    research: `Activate trend-researcher. Read logs/published.json to avoid duplicates,
then find 5 hot niches across all 5 product streams (templates, planners, art, prompts, ebooks).
Output to logs/niche-brief.json.`,

    ux_validate: `For each niche in logs/niche-brief.json, activate ux-researcher
to validate buyer demand and competitor landscape.
Save products/{stream}/{niche-slug}-buyer-research.md per niche.`,

    design: `For each niche, activate ui-designer to create design specs.
Read the niche brief and buyer research.
Output products/{stream}/{niche-slug}-design-spec.md per product.`,

    build_templates: `Activate template-builder for any template niches.
Read design-spec.md and buyer-research.md. Build the full HTML template.
Then activate whimsy-injector to add personality touches.`,

    build_planners: `Activate planner-builder for any planner niches.
Read design-spec.md and buyer-research.md. Build the full Notion spec.`,

    build_prompts: `Activate prompt-pack-builder for any prompt pack niches.
Read buyer-research.md. Build the full prompt library (50+ prompts).`,

    build_art: `Activate image-prompt-engineer for any art pack niches.
Read design-spec.md. Generate 12 coherent Midjourney prompts.`,

    build_ebooks: `Activate ebook-builder for any ebook niches.
Read buyer-research.md. Write the full guide (1,500+ words).`,

    brand_qa: `Activate brand-guardian to check all built products against brand guidelines.
Then activate legal-compliance-checker on all listing JSONs.
Then activate reality-checker for final QA gate. Nothing proceeds without PASS.`,

    copy: `Activate copywriter for all products that passed QA.
Write title, description, bullets, FAQ, and tags for each listing JSON.`,

    publish: `${DRY_RUN ? '[DRY RUN - skip this step]' :
      'Activate gumroad-publisher for each approved product. Run node scripts/publish.js per product. Log live URLs to logs/published.json.'}`,

    marketing: `For each published product:
1. Activate twitter-engager — write launch thread to logs/twitter-queue/
2. Activate tiktok-strategist — write 3 video scripts to logs/tiktok-queue/
3. Queue reddit-community-builder for 24h post-launch
4. Queue content-creator for 48h post-launch`,
  };

  return prompts[phase] || `No prompt defined for phase: ${phase}`;
}

const ALL_STREAMS = ['templates', 'planners', 'prompts', 'art', 'ebooks'];

function shouldRunPhase(phaseId) {
  if (STREAM === 'all') return true;
  const streamPhases = {
    build_templates: 'templates',
    build_planners: 'planners',
    build_prompts: 'prompts',
    build_art: 'art',
    build_ebooks: 'ebooks',
  };
  // Non-build phases always run; build phases only run if stream matches
  if (!streamPhases[phaseId]) return true;
  return streamPhases[phaseId] === STREAM;
}

async function runFullFactory() {
  printBanner();

  const published = loadJSON(PUBLISHED_LOG);
  console.log(`\nExisting catalog: ${published.length} products`);
  console.log(`Streams: ${STREAM === 'all' ? ALL_STREAMS.join(', ') : STREAM}\n`);

  const phases = [
    { id: 'research', name: 'Market Research', agents: ['trend-researcher'] },
    { id: 'ux_validate', name: 'UX Validation', agents: ['ux-researcher'] },
    { id: 'design', name: 'Design Direction', agents: ['ui-designer'] },
    { id: 'build_templates', name: 'Build Templates', agents: ['template-builder', 'whimsy-injector'] },
    { id: 'build_planners', name: 'Build Planners', agents: ['planner-builder'] },
    { id: 'build_prompts', name: 'Build Prompt Packs', agents: ['prompt-pack-builder'] },
    { id: 'build_art', name: 'Build Art Packs', agents: ['image-prompt-engineer'] },
    { id: 'build_ebooks', name: 'Build eBooks', agents: ['ebook-builder'] },
    { id: 'brand_qa', name: 'Brand + Legal + QA Gate', agents: ['brand-guardian', 'legal-compliance-checker', 'reality-checker'] },
    { id: 'copy', name: 'Listing Copy', agents: ['copywriter'] },
    { id: 'publish', name: 'Publish to Gumroad', agents: ['gumroad-publisher'] },
    { id: 'marketing', name: 'Launch Marketing', agents: ['twitter-engager', 'tiktok-strategist'] },
  ];

  let phaseNum = 0;
  for (const phase of phases) {
    if (!shouldRunPhase(phase.id)) continue;
    phaseNum++;
    printPhase(phaseNum, phase.name, phase.agents);
    console.log('\nPrompt for Claude Code:');
    console.log('─'.repeat(40));
    console.log(getPhasePrompt(phase.id));
    console.log('─'.repeat(40));
  }

  console.log(`
========================================
  FACTORY RUN PLAN COMPLETE

  Next steps:
  1. Execute each phase in Claude Code
  2. Review logs/published.json
  3. Run weekly ops in 7 days:
     npm run weekly
========================================
`);
}

async function runWeeklyOps() {
  printBanner();
  console.log('WEEKLY OPS MODE\n');

  const weeklyPhases = [
    { name: 'Sales Analytics', agents: ['analytics-tracker'],
      prompt: 'Activate analytics-tracker. Run node scripts/analytics.js. Classify all products as winners/attention-needed/cut. Write report to logs/.' },
    { name: 'Finance P&L', agents: ['finance-tracker'],
      prompt: 'Activate finance-tracker. Run node scripts/finance.js. Calculate weekly P&L. Flag any profitability issues.' },
    { name: 'A/B Experiments', agents: ['experiment-tracker'],
      prompt: 'Activate experiment-tracker. Review logs/growth-experiments.md and logs/analytics.json. Conclude any experiments with 14+ days data. Design next experiment.' },
    { name: 'Customer Feedback', agents: ['feedback-synthesizer'],
      prompt: 'Activate feedback-synthesizer. Read logs/analytics.json for products with 5+ reviews. Extract improvement signals. Save to logs/feedback/.' },
    { name: 'Growth Strategy', agents: ['growth-hacker'],
      prompt: 'Activate growth-hacker. Review logs/analytics.json and logs/finance.json. Identify top bundle/upsell/pricing opportunity. Save recommendations to logs/growth-experiments.md.' },
    { name: 'Support Queue', agents: ['support-responder'],
      prompt: 'Activate support-responder. Review any pending messages in logs/support-queue/. Draft responses. Log feature requests.' },
    { name: 'CEO Briefing', agents: ['executive-summary-generator'],
      prompt: 'Activate executive-summary-generator. Read all weekly reports (analytics.json, finance.json, growth-experiments.md, feedback/). Write the weekly briefing to logs/weekly-report.md.' },
  ];

  weeklyPhases.forEach((phase, i) => {
    printPhase(i + 1, phase.name, phase.agents);
    console.log('\nPrompt for Claude Code:');
    console.log('─'.repeat(40));
    console.log(phase.prompt);
    console.log('─'.repeat(40));
  });
}

// Entry point
if (WEEKLY) {
  runWeeklyOps().catch(err => {
    console.error('Weekly ops failed:', err.message);
    process.exit(1);
  });
} else {
  runFullFactory().catch(err => {
    console.error('Factory run failed:', err.message);
    process.exit(1);
  });
}
