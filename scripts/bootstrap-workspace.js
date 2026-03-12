import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.join(__dirname, '..');

const DIRECTORIES = [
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
];

const FILE_DEFAULTS = {
  'logs/published.json': [],
  'logs/analytics.json': [],
  'logs/finance.json': [],
  'logs/niche-brief.json': {
    generated_at: null,
    niches: [],
  },
  'logs/growth-experiments.md': '# Growth Experiments\n',
  'logs/weekly-report.md': '# Weekly Report\n',
};

function ensureDirectory(relativePath) {
  const fullPath = path.join(ROOT, relativePath);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
    return true;
  }
  return false;
}

function ensureFile(relativePath, defaultValue) {
  const fullPath = path.join(ROOT, relativePath);
  ensureDirectory(path.dirname(relativePath));

  if (fs.existsSync(fullPath)) {
    return false;
  }

  const content = typeof defaultValue === 'string'
    ? defaultValue
    : JSON.stringify(defaultValue, null, 2);

  fs.writeFileSync(fullPath, content);
  return true;
}

export function bootstrapWorkspace() {
  let createdDirectories = 0;
  let createdFiles = 0;

  for (const directory of DIRECTORIES) {
    if (ensureDirectory(directory)) {
      createdDirectories += 1;
    }
  }

  for (const [relativePath, defaultValue] of Object.entries(FILE_DEFAULTS)) {
    if (ensureFile(relativePath, defaultValue)) {
      createdFiles += 1;
    }
  }

  return { createdDirectories, createdFiles };
}

const entryFile = process.argv[1] || '';
if (entryFile.includes('bootstrap-workspace.js')) {
  const result = bootstrapWorkspace();
  console.log(`Workspace ready. Created ${result.createdDirectories} directories and ${result.createdFiles} files.`);
}
