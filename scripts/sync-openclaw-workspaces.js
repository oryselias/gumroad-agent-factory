import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.join(__dirname, '..');
const WORKSPACES_ROOT = path.join(ROOT, 'openclaw', 'workspaces');
const REFERENCES_ROOT = path.join(ROOT, 'openclaw', 'references');
const DEFAULT_TARGET = path.join(ROOT, 'openclaw', '.generated', 'agents');
const AGENTS = ['main', 'research', 'design', 'product', 'launch', 'codex'];
const MARKDOWN_EXTENSIONS = new Set(['.md', '.txt']);

function parseArgs(argv) {
  const parsed = {
    target: DEFAULT_TARGET,
    repoPath: ROOT,
  };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    const next = argv[index + 1];

    if (arg === '--target' && next) {
      parsed.target = path.resolve(next);
      index += 1;
    } else if (arg === '--repo-path' && next) {
      parsed.repoPath = path.resolve(next);
      index += 1;
    }
  }

  return parsed;
}

function ensureDirectory(directoryPath) {
  fs.mkdirSync(directoryPath, { recursive: true });
}

function renderContent(content, repoPath) {
  return content
    .replaceAll('__REPO_PATH__', repoPath)
    .replaceAll('__PROJECT_NAME__', path.basename(repoPath));
}

function copyDirectory(sourceDir, targetDir, repoPath) {
  ensureDirectory(targetDir);

  for (const entry of fs.readdirSync(sourceDir, { withFileTypes: true })) {
    const sourcePath = path.join(sourceDir, entry.name);
    const targetPath = path.join(targetDir, entry.name);

    if (entry.isDirectory()) {
      copyDirectory(sourcePath, targetPath, repoPath);
      continue;
    }

    if (MARKDOWN_EXTENSIONS.has(path.extname(entry.name))) {
      const content = fs.readFileSync(sourcePath, 'utf8');
      fs.writeFileSync(targetPath, renderContent(content, repoPath));
    } else {
      fs.copyFileSync(sourcePath, targetPath);
    }
  }
}

function syncWorkspaces(targetRoot, repoPath) {
  let workspaceCount = 0;
  let referenceCount = 0;

  for (const agent of AGENTS) {
    const sourceWorkspace = path.join(WORKSPACES_ROOT, agent);
    const targetWorkspace = path.join(targetRoot, agent, 'agent');
    const targetShared = path.join(targetWorkspace, '_shared');

    copyDirectory(sourceWorkspace, targetWorkspace, repoPath);
    copyDirectory(REFERENCES_ROOT, targetShared, repoPath);
    workspaceCount += 1;
    referenceCount += fs.readdirSync(REFERENCES_ROOT).length;
  }

  return { workspaceCount, referenceCount };
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const result = syncWorkspaces(args.target, args.repoPath);
  console.log(`Synced ${result.workspaceCount} agent workspaces into ${args.target}`);
  console.log(`Copied shared references ${result.referenceCount} times`);
}

main();
