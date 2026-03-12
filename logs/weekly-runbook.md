# Weekly Ops Runbook

Generated: 2026-03-11T18:43:39.361Z

## OpenClaw Prompt

```text
Run the Gumroad weekly ops cycle in this workspace.
Follow AGENTS.md, use the gumroad-factory skill, and update the logs in place.
```

## Steps

1. **Sales Analytics**
   Agents: analytics-tracker
   Output: logs/analytics.json
   Action: Run `npm run analytics`, then read `.claude/agents/analytics-tracker.md` for interpretation and follow-up notes.

2. **Finance**
   Agents: finance-tracker
   Output: logs/finance.json
   Action: Run `npm run finance`, then read `.claude/agents/finance-tracker.md` for margin and cost guidance.

3. **Experiments**
   Agents: experiment-tracker
   Output: logs/growth-experiments.md
   Action: Review experiments and analytics, conclude mature tests, and propose the next pricing or bundling move.

4. **Customer Feedback**
   Agents: feedback-synthesizer
   Output: logs/feedback/
   Action: Summarize review or customer feedback signals into dated markdown files under `logs/feedback/`.

5. **Support**
   Agents: support-responder
   Output: logs/support-queue/
   Action: Draft support and refund responses into `logs/support-queue/` for human review.

6. **CEO Briefing**
   Agents: executive-summary-generator
   Output: logs/weekly-report.md
   Action: Summarize analytics, finance, experiments, and feedback into a short operating memo.

