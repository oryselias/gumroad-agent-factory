# Factory Runbook

Generated: 2026-03-11T18:43:38.798Z
Mode: live
Stream: all
Catalog size: 0

## OpenClaw Prompt

```text
Run the Gumroad factory for stream "all" in live mode.
Follow AGENTS.md, use the gumroad-factory skill, and read only the legacy role briefs needed for each phase.
Write all outputs back into this repository.
```

## Steps

1. **Market Research**
   Agents: trend-researcher
   Output: logs/niche-brief.json
   Action: Read `.claude/agents/trend-researcher.md`, avoid duplicates from `logs/published.json`, and write one validated niche per stream.

2. **Buyer Research**
   Agents: ux-researcher
   Output: products/{stream}/{niche-slug}-buyer-research.md
   Action: Read `.claude/agents/ux-researcher.md` and create buyer research for each active niche.

3. **Design Direction**
   Agents: ui-designer
   Output: products/{stream}/{niche-slug}-design-spec.md
   Action: Read `.claude/agents/ui-designer.md` and create a design spec for each active niche.

4. **Build Templates**
   Agents: template-builder, whimsy-injector
   Output: products/templates/{niche-slug}.html and listing JSON
   Action: Read `.claude/agents/template-builder.md` and `.claude/agents/whimsy-injector.md`, then build the template artifact and listing metadata.

5. **Build Planners**
   Agents: planner-builder
   Output: products/planners/{niche-slug}.md and listing JSON
   Action: Read `.claude/agents/planner-builder.md` and build the planner artifact plus listing metadata.

6. **Build Prompt Packs**
   Agents: prompt-pack-builder
   Output: products/prompts/{niche-slug}.* and listing JSON
   Action: Read `.claude/agents/prompt-pack-builder.md` and create the prompt pack plus listing metadata.

7. **Build Art Packs**
   Agents: image-prompt-engineer
   Output: products/art/{niche-slug}.* and listing JSON
   Action: Read `.claude/agents/image-prompt-engineer.md` and create the art pack brief plus listing metadata.

8. **Build eBooks**
   Agents: ebook-builder
   Output: products/ebooks/{niche-slug}.md and listing JSON
   Action: Read `.claude/agents/ebook-builder.md` and create the ebook artifact plus listing metadata.

9. **Listing Copy**
   Agents: copywriter
   Output: products/{stream}/{niche-slug}-listing.json
   Action: Read `.claude/agents/copywriter.md` and overwrite each listing JSON with final sales copy.

10. **Brand, Legal, and QA**
   Agents: brand-guardian, legal-compliance-checker, reality-checker
   Output: logs/approvals/{niche-slug}-*.md
   Action: Read the three approval briefs and produce brand, legal, and QA verdict files. Do not continue unless QA says PASS.

11. **Publish to Gumroad**
   Agents: gumroad-publisher
   Output: logs/published.json
   Action: Read `.claude/agents/gumroad-publisher.md` and publish each approved listing with `npm run publish -- --listing <path> [--file <path>]`.

12. **Launch Marketing**
   Agents: twitter-engager, reddit-community-builder, tiktok-strategist, content-creator
   Output: queue files under logs/
   Action: Write draft launch content only. Save all outputs into the queue folders in `logs/` for human review.

