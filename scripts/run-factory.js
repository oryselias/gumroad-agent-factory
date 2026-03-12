import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { bootstrapWorkspace } from './bootstrap-workspace.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const args = process.argv.slice(2);
const DRY_RUN = args.includes('--dry-run');
const WEEKLY = args.includes('--weekly');
const streamIdx = args.indexOf('--stream');
const STREAM = streamIdx >= 0 && args[streamIdx + 1] ? args[streamIdx + 1] : 'all';

const ROOT = path.join(__dirname, '..');
const PUBLISHED_LOG = path.join(ROOT, 'logs/published.json');
const FACTORY_RUNBOOK = path.join(ROOT, 'logs/factory-runbook.md');
const WEEKLY_RUNBOOK = path.join(ROOT, 'logs/weekly-runbook.md');

function loadJson(filepath, fallback = []) {
  try {
    return JSON.parse(fs.readFileSync(filepath, 'utf8'));
  } catch {
    return fallback;
  }
}

function shouldRunPhase(phaseId) {
  if (STREAM === 'all') {
    return true;
  }

  const streamPhases = {
    build_templates: 'templates',
    build_planners: 'planners',
    build_prompts: 'prompts',
    build_art: 'art',
    build_ebooks: 'ebooks',
  };

  if (!streamPhases[phaseId]) {
    return true;
  }

  return streamPhases[phaseId] === STREAM;
}

function factoryPhases() {
  return [
    {
      id: 'research',
      name: 'Market Research',
      agents: ['trend-researcher'],
      output: 'logs/niche-brief.json',
      prompt: 'Read `.claude/agents/trend-researcher.md`, avoid duplicates from `logs/published.json`, and write one validated niche per stream.',
    },
    {
      id: 'ux_validate',
      name: 'Buyer Research',
      agents: ['ux-researcher'],
      output: 'products/{stream}/{niche-slug}-buyer-research.md',
      prompt: 'Read `.claude/agents/ux-researcher.md` and create buyer research for each active niche.',
    },
    {
      id: 'design',
      name: 'Design Direction',
      agents: ['ui-designer'],
      output: 'products/{stream}/{niche-slug}-design-spec.md',
      prompt: 'Read `.claude/agents/ui-designer.md` and create a design spec for each active niche.',
    },
    {
      id: 'build_templates',
      name: 'Build Templates',
      agents: ['template-builder', 'frontend-developer', 'whimsy-injector'],
      output: 'products/templates/{niche-slug}.html and listing JSON',
      prompt: 'Read `.claude/agents/template-builder.md`, then `.claude/agents/frontend-developer.md`, then `.claude/agents/whimsy-injector.md`. Build the template, polish code quality, inject personality, and write listing metadata.',
    },
    {
      id: 'build_planners',
      name: 'Build Planners',
      agents: ['planner-builder'],
      output: 'products/planners/{niche-slug}.md and listing JSON',
      prompt: 'Read `.claude/agents/planner-builder.md` and build the planner artifact plus listing metadata.',
    },
    {
      id: 'build_prompts',
      name: 'Build Prompt Packs',
      agents: ['prompt-pack-builder'],
      output: 'products/prompts/{niche-slug}.* and listing JSON',
      prompt: 'Read `.claude/agents/prompt-pack-builder.md` and create the prompt pack plus listing metadata.',
    },
    {
      id: 'build_art',
      name: 'Build Art Packs',
      agents: ['image-prompt-engineer'],
      output: 'products/art/{niche-slug}.* and listing JSON',
      prompt: 'Read `.claude/agents/image-prompt-engineer.md` and create the art pack brief plus listing metadata.',
    },
    {
      id: 'build_ebooks',
      name: 'Build eBooks',
      agents: ['ebook-builder'],
      output: 'products/ebooks/{niche-slug}.md and listing JSON',
      prompt: 'Read `.claude/agents/ebook-builder.md` and create the ebook artifact plus listing metadata.',
    },
    {
      id: 'copy',
      name: 'Listing Copy',
      agents: ['copywriter'],
      output: 'products/{stream}/{niche-slug}-listing.json',
      prompt: 'Read `.claude/agents/copywriter.md` and overwrite each listing JSON with final sales copy.',
    },
    {
      id: 'brand_qa',
      name: 'Brand, Legal, and QA',
      agents: ['brand-guardian', 'legal-compliance-checker', 'reality-checker'],
      output: 'logs/approvals/{niche-slug}-*.md',
      prompt: 'Read the three approval briefs and produce brand, legal, and QA verdict files. Do not continue unless QA says PASS.',
    },
    {
      id: 'publish',
      name: 'Publish to Gumroad',
      agents: ['gumroad-publisher'],
      output: 'logs/published.json',
      prompt: DRY_RUN
        ? 'Skip live publishing. Instead, run `npm run publish -- --listing <path> --dry-run` for each approved listing.'
        : 'Read `.claude/agents/gumroad-publisher.md` and publish each approved listing with `npm run publish -- --listing <path> [--file <path>]`.',
    },
    {
      id: 'marketing',
      name: 'Launch Marketing',
      agents: ['twitter-engager', 'reddit-community-builder', 'tiktok-strategist', 'content-creator'],
      output: 'queue files under logs/',
      prompt: 'Write draft launch content only. Save all outputs into the queue folders in `logs/` for human review.',
    },
  ];
}

function weeklyPhases() {
  return [
    {
      name: 'Sales Analytics',
      agents: ['analytics-tracker'],
      output: 'logs/analytics.json',
      prompt: 'Run `npm run analytics`, then read `.claude/agents/analytics-tracker.md` for interpretation and follow-up notes.',
    },
    {
      name: 'Finance',
      agents: ['finance-tracker'],
      output: 'logs/finance.json',
      prompt: 'Run `npm run finance`, then read `.claude/agents/finance-tracker.md` for margin and cost guidance.',
    },
    {
      name: 'Experiments',
      agents: ['experiment-tracker'],
      output: 'logs/growth-experiments.md',
      prompt: 'Review experiments and analytics, conclude mature tests, and propose the next pricing or bundling move.',
    },
    {
      name: 'Customer Feedback',
      agents: ['feedback-synthesizer'],
      output: 'logs/feedback/',
      prompt: 'Summarize review or customer feedback signals into dated markdown files under `logs/feedback/`.',
    },
    {
      name: 'Support',
      agents: ['support-responder'],
      output: 'logs/support-queue/',
      prompt: 'Draft support and refund responses into `logs/support-queue/` for human review.',
    },
    {
      name: 'CEO Briefing',
      agents: ['executive-summary-generator'],
      output: 'logs/weekly-report.md',
      prompt: 'Summarize analytics, finance, experiments, and feedback into a short operating memo.',
    },
  ];
}

function formatFactoryRunbook(publishedCount) {
  const lines = [
    '# Factory Runbook',
    '',
    `Generated: ${new Date().toISOString()}`,
    `Mode: ${DRY_RUN ? 'dry-run' : 'live'}`,
    `Stream: ${STREAM}`,
    `Catalog size: ${publishedCount}`,
    '',
    '## OpenClaw Prompt',
    '',
    '```text',
    `Run the Gumroad factory for stream "${STREAM}" in ${DRY_RUN ? 'dry-run' : 'live'} mode.`,
    'Follow AGENTS.md, use the gumroad-factory skill, and read only the legacy role briefs needed for each phase.',
    'Write all outputs back into this repository.',
    '```',
    '',
    '## Steps',
    '',
  ];

  let index = 1;
  for (const phase of factoryPhases()) {
    if (!shouldRunPhase(phase.id)) {
      continue;
    }

    lines.push(`${index}. **${phase.name}**`);
    lines.push(`   Agents: ${phase.agents.join(', ')}`);
    lines.push(`   Output: ${phase.output}`);
    lines.push(`   Action: ${phase.prompt}`);
    lines.push('');
    index += 1;
  }

  return lines.join('\n');
}

function formatWeeklyRunbook() {
  const lines = [
    '# Weekly Ops Runbook',
    '',
    `Generated: ${new Date().toISOString()}`,
    '',
    '## OpenClaw Prompt',
    '',
    '```text',
    'Run the Gumroad weekly ops cycle in this workspace.',
    'Follow AGENTS.md, use the gumroad-factory skill, and update the logs in place.',
    '```',
    '',
    '## Steps',
    '',
  ];

  weeklyPhases().forEach((phase, index) => {
    lines.push(`${index + 1}. **${phase.name}**`);
    lines.push(`   Agents: ${phase.agents.join(', ')}`);
    lines.push(`   Output: ${phase.output}`);
    lines.push(`   Action: ${phase.prompt}`);
    lines.push('');
  });

  return lines.join('\n');
}

function main() {
  bootstrapWorkspace();

  const published = loadJson(PUBLISHED_LOG, []);

  if (WEEKLY) {
    const runbook = formatWeeklyRunbook();
    fs.writeFileSync(WEEKLY_RUNBOOK, `${runbook}\n`);
    console.log(`Weekly runbook written to ${WEEKLY_RUNBOOK}`);
    return;
  }

  const runbook = formatFactoryRunbook(published.length);
  fs.writeFileSync(FACTORY_RUNBOOK, `${runbook}\n`);
  console.log(`Factory runbook written to ${FACTORY_RUNBOOK}`);
}

main();
