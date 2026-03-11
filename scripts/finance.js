// scripts/finance.js
// P&L calculation: Gumroad revenue vs. API + tool costs

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const FINANCE_LOG = path.join(__dirname, '../logs/finance.json');
const ANALYTICS_LOG = path.join(__dirname, '../logs/analytics.json');

// Known costs (update monthly)
const MONTHLY_COSTS = {
  anthropic_api_per_run: 1.50,  // estimate per full factory run
  notion: 0,                     // free tier
  midjourney: 10,                // Basic plan
  other: 0
};

const GUMROAD_FEE_RATE = 0.10; // 10% standard

function loadJSON(filepath, fallback = []) {
  try {
    return JSON.parse(fs.readFileSync(filepath, 'utf8'));
  } catch {
    return fallback;
  }
}

function saveJSON(filepath, data) {
  const dir = path.dirname(filepath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(filepath, JSON.stringify(data, null, 2));
}

function calculatePnL(salesData, runsThisWeek = 1) {
  // Use revenue_total from analytics if available, otherwise calculate from price * sales_total
  const gross = salesData.reduce((sum, s) => {
    if (typeof s.revenue_total === 'number') return sum + s.revenue_total;
    const price = s.price || 0;
    const quantity = s.sales_total || s.quantity || 0;
    return sum + (price * quantity);
  }, 0);

  const gumroadFees = gross * GUMROAD_FEE_RATE;
  const netRevenue = gross - gumroadFees;

  const apiCosts = MONTHLY_COSTS.anthropic_api_per_run * runsThisWeek;
  const toolCosts = (MONTHLY_COSTS.midjourney + MONTHLY_COSTS.other) / 4; // weekly
  const totalCosts = apiCosts + toolCosts;

  const netProfit = netRevenue - totalCosts;
  const marginNum = gross > 0 ? (netProfit / gross) * 100 : 0;

  return {
    week: new Date().toISOString().split('T')[0],
    gross: parseFloat(gross.toFixed(2)),
    gumroad_fees: parseFloat(gumroadFees.toFixed(2)),
    net_revenue: parseFloat(netRevenue.toFixed(2)),
    costs: {
      api: parseFloat(apiCosts.toFixed(2)),
      tools: parseFloat(toolCosts.toFixed(2)),
      total: parseFloat(totalCosts.toFixed(2))
    },
    net_profit: parseFloat(netProfit.toFixed(2)),
    margin_pct: parseFloat(marginNum.toFixed(1)),
    flags: buildFlags(netProfit, marginNum, salesData)
  };
}

function buildFlags(netProfit, margin, salesData) {
  const flags = [];
  if (margin < 40 && margin !== 0) flags.push('Margin below 40% — review API costs and pricing');
  if (netProfit < 0) flags.push('Negative profit this week — factory costs exceed revenue');

  const zeroSales = salesData.filter(p => {
    const totalSales = p.sales_total || p.total_sales || 0;
    const daysLive = p.days_live || 0;
    return totalSales === 0 && daysLive >= 30;
  });
  zeroSales.forEach(p => {
    const name = p.title || p.name || 'Unknown product';
    const days = p.days_live || 0;
    flags.push(`"${name}" — 0 sales after ${days} days. Consider cutting.`);
  });

  return flags;
}

function generateReport(pnl) {
  return `
## Finance Report — ${pnl.week}

### Revenue
| Item | Amount |
|------|--------|
| Gross Revenue | $${pnl.gross} |
| Gumroad Fees (10%) | -$${pnl.gumroad_fees} |
| Net Revenue | $${pnl.net_revenue} |

### Costs
| Item | Amount |
|------|--------|
| Anthropic API | $${pnl.costs.api} |
| Tool Subscriptions | $${pnl.costs.tools} |
| **Total Costs** | **$${pnl.costs.total}** |

### **Net Profit: $${pnl.net_profit} (${pnl.margin_pct}% margin)**

${pnl.flags.length > 0 ? '### Flags\n' + pnl.flags.map(f => `- ${f}`).join('\n') : '### No flags — healthy operation'}
`;
}

async function main() {
  console.log('Calculating P&L...');

  const analytics = loadJSON(ANALYTICS_LOG);
  if (analytics.length === 0) {
    console.log('No analytics data yet. Run analytics first (npm run analytics).');
    return null;
  }

  const pnl = calculatePnL(analytics, 1);
  const report = generateReport(pnl);

  // Append to finance log
  const financeLog = loadJSON(FINANCE_LOG);
  financeLog.push(pnl);
  saveJSON(FINANCE_LOG, financeLog);

  console.log(report);
  console.log(`Finance log updated: ${FINANCE_LOG}`);

  return pnl;
}

const entryFile = process.argv[1] || '';
if (entryFile.includes('finance.js')) {
  main().catch(err => {
    console.error('Finance calculation failed:', err.message);
    process.exit(1);
  });
}

export { calculatePnL, generateReport };
