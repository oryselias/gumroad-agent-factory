import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const FINANCE_LOG = path.join(__dirname, '../logs/finance.json');
const ANALYTICS_LOG = path.join(__dirname, '../logs/analytics.json');

const MODEL_PROVIDER_NAME = process.env.MODEL_PROVIDER_NAME || 'OpenClaw';
const MODEL_COST_PER_FACTORY_RUN = Number(process.env.MODEL_COST_PER_FACTORY_RUN || 1.5);
const ART_TOOL_MONTHLY_COST = Number(process.env.ART_TOOL_MONTHLY_COST || 10);
const OTHER_TOOL_MONTHLY_COST = Number(process.env.OTHER_TOOL_MONTHLY_COST || 0);
const GUMROAD_FEE_RATE = Number(process.env.GUMROAD_FEE_RATE || 0.10);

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
  const gross = salesData.reduce((sum, sale) => {
    if (typeof sale.revenue_total === 'number') return sum + sale.revenue_total;
    const price = sale.price || 0;
    const quantity = sale.sales_total || sale.quantity || 0;
    return sum + (price * quantity);
  }, 0);

  const gumroadFees = gross * GUMROAD_FEE_RATE;
  const netRevenue = gross - gumroadFees;

  const apiCosts = MODEL_COST_PER_FACTORY_RUN * runsThisWeek;
  const toolCosts = (ART_TOOL_MONTHLY_COST + OTHER_TOOL_MONTHLY_COST) / 4;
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
  if (margin < 40 && margin !== 0) flags.push('Margin below 40%. Review runtime costs and pricing.');
  if (netProfit < 0) flags.push('Negative profit this week. Factory costs exceed revenue.');

  const zeroSales = salesData.filter(product => {
    const totalSales = product.sales_total || product.total_sales || 0;
    const daysLive = product.days_live || 0;
    return totalSales === 0 && daysLive >= 30;
  });

  zeroSales.forEach(product => {
    const name = product.title || product.name || 'Unknown product';
    const days = product.days_live || 0;
    flags.push(`"${name}" has 0 sales after ${days} days. Consider cutting.`);
  });

  return flags;
}

function generateReport(pnl) {
  return `
## Finance Report - ${pnl.week}

### Revenue
| Item | Amount |
|------|--------|
| Gross Revenue | $${pnl.gross} |
| Gumroad Fees (${(GUMROAD_FEE_RATE * 100).toFixed(0)}%) | -$${pnl.gumroad_fees} |
| Net Revenue | $${pnl.net_revenue} |

### Costs
| Item | Amount |
|------|--------|
| ${MODEL_PROVIDER_NAME} runtime | $${pnl.costs.api} |
| Tool Subscriptions | $${pnl.costs.tools} |
| **Total Costs** | **$${pnl.costs.total}** |

### **Net Profit: $${pnl.net_profit} (${pnl.margin_pct}% margin)**

${pnl.flags.length > 0 ? '### Flags
' + pnl.flags.map(flag => `- ${flag}`).join('
') : '### No flags - healthy operation'}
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
