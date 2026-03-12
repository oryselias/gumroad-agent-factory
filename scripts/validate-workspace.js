import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { bootstrapWorkspace } from './bootstrap-workspace.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.join(__dirname, '..');

const REQUIRED_DIRECTORIES = [
  'products/templates',
  'products/planners',
  'products/art',
  'products/prompts',
  'products/ebooks',
  'logs/approvals',
  'logs/content',
  'logs/feedback',
  'logs/reddit-queue',
  'logs/support-queue',
  'logs/tiktok-queue',
  'logs/twitter-queue',
  'skills/gumroad-factory',
];

const REQUIRED_JSON_FILES = [
  'logs/published.json',
  'logs/analytics.json',
  'logs/finance.json',
  'logs/niche-brief.json',
];

function exists(relativePath) {
  return fs.existsSync(path.join(ROOT, relativePath));
}

function isDirectory(relativePath) {
  return exists(relativePath) && fs.statSync(path.join(ROOT, relativePath)).isDirectory();
}

function validateJsonFile(relativePath) {
  const fullPath = path.join(ROOT, relativePath);
  JSON.parse(fs.readFileSync(fullPath, 'utf8'));
}

function printList(label, items) {
  if (items.length === 0) {
    console.log(`${label}: none`);
    return;
  }

  console.log(`${label}:`);
  for (const item of items) {
    console.log(`- ${item}`);
  }
}

export function validateWorkspace() {
  bootstrapWorkspace();

  const failures = [];
  const warnings = [];

  for (const directory of REQUIRED_DIRECTORIES) {
    if (!isDirectory(directory)) {
      failures.push(`Missing directory: ${directory}`);
    }
  }

  for (const relativePath of REQUIRED_JSON_FILES) {
    if (!exists(relativePath)) {
      failures.push(`Missing JSON file: ${relativePath}`);
      continue;
    }

    try {
      validateJsonFile(relativePath);
    } catch (error) {
      failures.push(`Invalid JSON in ${relativePath}: ${error.message}`);
    }
  }

  if (!exists('AGENTS.md')) {
    failures.push('Missing AGENTS.md');
  }

  if (!exists('.env')) {
    warnings.push('No .env file found. Copy .env.example to .env before real publishing.');
  }

  if (!process.env.GUMROAD_ACCESS_TOKEN) {
    warnings.push('GUMROAD_ACCESS_TOKEN is not set. Dry runs will work, live publish will not.');
  }

  if (!exists('.claude/agents/trend-researcher.md')) {
    warnings.push('Legacy agent briefs are missing. The OpenClaw skill can still run, but specialist references will be reduced.');
  }

  console.log('Workspace validation summary');
  console.log('==========================');
  printList('Failures', failures);
  printList('Warnings', warnings);

  if (failures.length > 0) {
    process.exitCode = 1;
  } else {
    console.log('Status: OK');
  }

  return { failures, warnings };
}

const entryFile = process.argv[1] || '';
if (entryFile.includes('validate-workspace.js')) {
  validateWorkspace();
}
