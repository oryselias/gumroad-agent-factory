import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.join(__dirname, '..');
const OPENCLAW_ROOT = path.join(ROOT, 'openclaw');
const WORKSPACES_ROOT = path.join(OPENCLAW_ROOT, 'workspaces');
const REFERENCES_ROOT = path.join(OPENCLAW_ROOT, 'references');
const AGENTS = ['main', 'research', 'design', 'product', 'launch', 'codex'];
const REQUIRED_AGENT_FILES = ['AGENTS.md', 'SOUL.md', 'USER.md', 'TOOLS.md', 'MEMORY.md', 'BOOT.md'];
const REQUIRED_REFERENCE_FILES = ['channel-map.md', 'token-memory-playbook.md', 'permission-model.md'];

function exists(relativePath) {
  return fs.existsSync(path.join(ROOT, relativePath));
}

function validate() {
  const failures = [];

  if (!fs.existsSync(OPENCLAW_ROOT)) {
    failures.push('Missing openclaw/ directory');
  }

  for (const file of REQUIRED_REFERENCE_FILES) {
    const fullPath = path.join(REFERENCES_ROOT, file);
    if (!fs.existsSync(fullPath)) {
      failures.push(`Missing shared reference: openclaw/references/${file}`);
    }
  }

  for (const agent of AGENTS) {
    for (const file of REQUIRED_AGENT_FILES) {
      const fullPath = path.join(WORKSPACES_ROOT, agent, file);
      if (!fs.existsSync(fullPath)) {
        failures.push(`Missing agent template: openclaw/workspaces/${agent}/${file}`);
      }
    }
  }

  if (!exists('scripts/sync-openclaw-workspaces.js')) {
    failures.push('Missing scripts/sync-openclaw-workspaces.js');
  }

  if (failures.length > 0) {
    console.log('OpenClaw workspace validation failed:');
    for (const failure of failures) {
      console.log(`- ${failure}`);
    }
    process.exitCode = 1;
    return;
  }

  console.log('OpenClaw workspace validation passed.');
}

validate();
