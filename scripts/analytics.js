// scripts/analytics.js
// Pulls Gumroad sales data and updates analytics log

import { getAllProducts, getSales } from './gumroad-api.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PUBLISHED_LOG = path.join(__dirname, '../logs/published.json');
const ANALYTICS_LOG = path.join(__dirname, '../logs/analytics.json');

function loadJSON(filepath, fallback = []) {
  try {
    return JSON.parse(fs.readFileSync(filepath, 'utf8'));
  } catch {
    return fallback;
  }
}

export async function runAnalytics() {
  console.log('\nRunning analytics...\n');

  const published = loadJSON(PUBLISHED_LOG)
    .filter(p => p.status !== 'failed');

  if (published.length === 0) {
    console.log('No published products yet. Skipping analytics.');
    fs.writeFileSync(ANALYTICS_LOG, '[]');
    return [];
  }

  let products, sales;
  try {
    products = await getAllProducts();
    const after = new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString();
    sales = await getSales({ after });
  } catch (err) {
    console.error('Failed to fetch data from Gumroad:', err.message);
    return [];
  }

  const productMap = Object.fromEntries(products.map(p => [p.id, p]));

  // Build per-product sales map
  const salesByProduct = {};
  for (const sale of sales) {
    if (!sale.product_id) continue;
    if (!salesByProduct[sale.product_id]) {
      salesByProduct[sale.product_id] = { total: 0, last7days: 0, revenue: 0 };
    }
    salesByProduct[sale.product_id].total++;
    salesByProduct[sale.product_id].revenue += sale.price / 100;
    const saleDate = new Date(sale.created_at);
    if (Date.now() - saleDate.getTime() < 7 * 24 * 60 * 60 * 1000) {
      salesByProduct[sale.product_id].last7days++;
    }
  }

  const results = published.map(p => {
    const gumroadData = productMap[p.id] || {};
    const salesData = salesByProduct[p.id] || { total: 0, last7days: 0, revenue: 0 };
    const daysLive = Math.floor((Date.now() - new Date(p.published_at).getTime()) / (1000 * 60 * 60 * 24));

    return {
      ...p,
      sales_total: salesData.total,
      sales_last7: salesData.last7days,
      revenue_total: salesData.revenue,
      views: gumroadData.views_count || 0,
      days_live: daysLive,
      status: classifyProduct(salesData, daysLive),
    };
  });

  fs.writeFileSync(ANALYTICS_LOG, JSON.stringify(results, null, 2));
  printReport(results);
  return results;
}

function classifyProduct(salesData, daysLive) {
  if (daysLive < 7) return 'new';
  if (salesData.last7days >= 3) return 'winner';
  if (salesData.total > 0 && daysLive < 30) return 'trending';
  if (salesData.total === 0 && daysLive >= 45) return 'cut';
  if (salesData.total === 0 && daysLive >= 14) return 'needs_attention';
  return 'active';
}

function printReport(results) {
  const winners = results.filter(p => p.status === 'winner');
  const needsAttention = results.filter(p => p.status === 'needs_attention');
  const cut = results.filter(p => p.status === 'cut');
  const totalRevenue = results.reduce((sum, p) => sum + p.revenue_total, 0);
  const last7Revenue = results.reduce((sum, p) => {
    if (p.sales_total > 0 && p.sales_last7 > 0) {
      const avgSaleValue = p.revenue_total / p.sales_total;
      return sum + (p.sales_last7 * avgSaleValue);
    }
    return sum;
  }, 0);

  console.log('='.repeat(40));
  console.log('  FACTORY ANALYTICS REPORT');
  console.log('='.repeat(40) + '\n');

  if (winners.length) {
    console.log('WINNERS (build siblings):');
    winners.forEach(p => console.log(`  - ${p.title}: ${p.sales_total} sales, $${p.revenue_total.toFixed(2)}`));
  }

  if (needsAttention.length) {
    console.log('\nNEEDS ATTENTION (fix listings):');
    needsAttention.forEach(p => console.log(`  - ${p.title}: ${p.views} views, 0 sales in ${p.days_live}d`));
  }

  if (cut.length) {
    console.log('\nCUT LIST (reprice or retire):');
    cut.forEach(p => console.log(`  - ${p.title}: 0 sales in ${p.days_live} days`));
  }

  console.log('\nPORTFOLIO SUMMARY:');
  console.log(`  Products live:       ${results.length}`);
  console.log(`  Total revenue:       $${totalRevenue.toFixed(2)}`);
  console.log(`  Revenue (7 days):    $${last7Revenue.toFixed(2)}`);
  console.log('='.repeat(40) + '\n');
}

// CLI entry point
const entryFile = process.argv[1] || '';
if (entryFile.includes('analytics.js')) {
  runAnalytics().catch(err => {
    console.error('Analytics failed:', err.message);
    process.exit(1);
  });
}
