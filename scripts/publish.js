import { createProduct, uploadFile, publishProduct, getProduct } from './gumroad-api.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const LOG_FILE = path.join(__dirname, '../logs/published.json');

function loadLog() {
  if (!fs.existsSync(LOG_FILE)) {
    fs.mkdirSync(path.dirname(LOG_FILE), { recursive: true });
    fs.writeFileSync(LOG_FILE, '[]');
  }
  return JSON.parse(fs.readFileSync(LOG_FILE, 'utf8'));
}

function appendLog(entry) {
  const log = loadLog();
  log.push(entry);
  fs.writeFileSync(LOG_FILE, JSON.stringify(log, null, 2));
}

function isDuplicate(niche) {
  const log = loadLog();
  return log.some(product => product.niche === niche && product.status !== 'failed');
}

function resolveProductPath(listing) {
  const extension = listing.file_extension || '';
  if (!listing.stream || !listing.niche || !extension) {
    return null;
  }

  return path.join(__dirname, `../products/${listing.stream}/${listing.niche}${extension}`);
}

function validatePublishInput(listing, filePath) {
  const { title, description, price, tags, stream, niche } = listing;

  if (!title || !description || !stream || !niche) {
    throw new Error('Listing must include title, description, stream, and niche.');
  }

  if (!Array.isArray(tags)) {
    throw new Error('Listing tags must be an array.');
  }

  if (typeof price !== 'number') {
    throw new Error('Listing price must be a number.');
  }

  if (isDuplicate(niche)) {
    throw new Error(`Duplicate niche detected: "${niche}" is already in logs/published.json.`);
  }

  if (!fs.existsSync(filePath)) {
    throw new Error(`Product file not found: ${filePath}`);
  }

  const fileSize = fs.statSync(filePath).size;
  if (fileSize === 0) {
    throw new Error(`Product file is empty: ${filePath}`);
  }

  if (title.length > 100) {
    console.warn(`Title is long (${title.length} chars). Consider shortening it before publishing.`);
  }

  return {
    title,
    description,
    price,
    tags,
    stream,
    niche,
    filePath,
    fileSize,
  };
}

function parseArgs(argv) {
  const args = { dryRun: argv.includes('--dry-run') };

  const listingIdx = argv.indexOf('--listing');
  if (listingIdx >= 0 && argv[listingIdx + 1]) {
    args.listingPath = argv[listingIdx + 1];
  }

  const fileIdx = argv.indexOf('--file');
  if (fileIdx >= 0 && argv[fileIdx + 1]) {
    args.filePath = argv[fileIdx + 1];
  }

  return args;
}

export async function publishToGumroad(listing, filePath, options = {}) {
  const validated = validatePublishInput(listing, filePath);

  console.log(`
Publishing: ${validated.title}`);
  console.log(`Stream: ${validated.stream} | Niche: ${validated.niche} | Price: $${validated.price}`);

  if (options.dryRun) {
    return {
      ...validated,
      status: 'dry_run',
      validated_at: new Date().toISOString(),
    };
  }

  let product;

  try {
    product = await createProduct({
      name: validated.title,
      description: validated.description,
      price: validated.price,
      tags: validated.tags,
    });

    await uploadFile(product.id, validated.filePath);

    const published = await publishProduct(product.id);
    const verified = await getProduct(product.id);
    if (!verified.published) {
      throw new Error('Product created but not published. Check the Gumroad dashboard.');
    }

    const logEntry = {
      id: product.id,
      title: validated.title,
      stream: validated.stream,
      niche: validated.niche,
      price: validated.price,
      url: `https://gumroad.com/l/${published.short_url}`,
      file: validated.filePath,
      published_at: new Date().toISOString(),
      sales: 0,
      revenue: 0,
    };
    appendLog(logEntry);

    console.log(`Success: ${logEntry.url}`);
    console.log(`Product ID: ${product.id}`);

    return logEntry;
  } catch (err) {
    console.error(`Publish failed: ${err.message}`);
    appendLog({
      id: product?.id || null,
      title: validated.title,
      stream: validated.stream,
      niche: validated.niche,
      status: 'failed',
      error: err.message,
      attempted_at: new Date().toISOString(),
    });
    throw err;
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));

  if (!args.listingPath) {
    throw new Error('Usage: node scripts/publish.js --listing <path> [--file <path>] [--dry-run]');
  }

  const listingPath = path.resolve(process.cwd(), args.listingPath);
  const listing = JSON.parse(fs.readFileSync(listingPath, 'utf8'));
  const filePath = args.filePath
    ? path.resolve(process.cwd(), args.filePath)
    : resolveProductPath(listing);

  if (!filePath) {
    throw new Error('Could not infer the product artifact path. Pass --file explicitly.');
  }

  const result = await publishToGumroad(listing, filePath, { dryRun: args.dryRun });

  if (args.dryRun) {
    console.log('Dry run passed.');
    console.log(`Artifact: ${result.filePath}`);
    console.log(`Size: ${result.fileSize} bytes`);
  }
}

const entryFile = process.argv[1] || '';
if (entryFile.includes('publish.js')) {
  main().catch(err => {
    console.error(err.message);
    process.exit(1);
  });
}
