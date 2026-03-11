// scripts/publish.js
// End-to-end: take a product file + listing JSON → live on Gumroad

import { createProduct, uploadFile, publishProduct, getProduct } from './gumroad-api.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const LOG_FILE = path.join(__dirname, '../logs/published.json');

// ── LOAD LOG ─────────────────────────────────────────────────────────────────
function loadLog() {
  if (!fs.existsSync(LOG_FILE)) {
    fs.mkdirSync(path.dirname(LOG_FILE), { recursive: true });
    fs.writeFileSync(LOG_FILE, '[]');
  }
  return JSON.parse(fs.readFileSync(LOG_FILE, 'utf8'));
}

// ── SAVE LOG ──────────────────────────────────────────────────────────────────
function appendLog(entry) {
  const log = loadLog();
  log.push(entry);
  fs.writeFileSync(LOG_FILE, JSON.stringify(log, null, 2));
}

// ── CHECK DUPLICATE ───────────────────────────────────────────────────────────
function isDuplicate(niche) {
  const log = loadLog();
  return log.some(p => p.niche === niche);
}

// ── MAIN PUBLISH FLOW ─────────────────────────────────────────────────────────
/**
 * Publish a product to Gumroad.
 * 
 * @param {object} listing - From the copywriter agent
 *   { title, description, price, tags, stream, niche }
 * @param {string} filePath - Path to the product file
 * @returns {object} Published product info
 */
export async function publishToGumroad(listing, filePath) {
  const { title, description, price, tags, stream, niche } = listing;

  // ── VALIDATIONS ─────────────────────────────────────────────────────────
  console.log(`\n📦 Publishing: ${title}`);
  console.log(`   Stream: ${stream} | Niche: ${niche} | Price: $${price}`);

  if (isDuplicate(niche)) {
    throw new Error(`Duplicate niche detected: "${niche}" — already in catalog`);
  }

  if (!fs.existsSync(filePath)) {
    throw new Error(`Product file not found: ${filePath}`);
  }

  const fileSize = fs.statSync(filePath).size;
  if (fileSize === 0) {
    throw new Error(`Product file is empty: ${filePath}`);
  }

  if (title.length > 100) {
    console.warn(`⚠️  Title is long (${title.length} chars) — consider shortening`);
  }

  // ── PUBLISH SEQUENCE ────────────────────────────────────────────────────
  let product;

  try {
    // Step 1: Create draft
    product = await createProduct({ name: title, description, price, tags });

    // Step 2: Upload file
    await uploadFile(product.id, filePath);

    // Step 3: Publish
    const published = await publishProduct(product.id);

    // Step 4: Verify
    const verified = await getProduct(product.id);
    if (!verified.published) {
      throw new Error('Product created but not published — check Gumroad dashboard');
    }

    // Step 5: Log success
    const logEntry = {
      id: product.id,
      title,
      stream,
      niche,
      price,
      url: `https://gumroad.com/l/${published.short_url}`,
      file: filePath,
      published_at: new Date().toISOString(),
      sales: 0,
      revenue: 0,
    };
    appendLog(logEntry);

    console.log(`\n🎉 SUCCESS!`);
    console.log(`   URL: ${logEntry.url}`);
    console.log(`   ID:  ${product.id}`);

    return logEntry;

  } catch (err) {
    console.error(`\n❌ PUBLISH FAILED: ${err.message}`);

    // Log failure for tracking
    appendLog({
      id: product?.id || null,
      title,
      stream,
      niche,
      status: 'failed',
      error: err.message,
      attempted_at: new Date().toISOString(),
    });

    throw err;
  }
}
