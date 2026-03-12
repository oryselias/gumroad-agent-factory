# Next Session Checklist

## Start Here

1. **Load context:**
   - `@CLAUDE.md` — 5k token project memory (auto-loads with session)
   - `@session-summary.md` — what happened last session
   - `@IMPLEMENTATION_SUMMARY.md` — detailed change log

2. **Pick a niche** (or use a pre-written brief):
   - Templates: tattoo artist portfolio, therapist website, freelancer landing page, etc.
   - Planners: client CRM for coaches, content calendar, project dashboard
   - Prompts: ChatGPT prompts for X, LinkedIn copywriting library, resume optimization
   - Art: Midjourney prompts for interiors, fashion illustration styles, product photography
   - eBooks: Getting freelance clients, starting a newsletter, first product launch

3. **Run the factory:**
   ```bash
   node scripts/run-lean-factory.js --niche "Your Niche" --stream templates --dry-run
   ```

## First Run Objectives

- [ ] **ui-designer** produces a spec with:
  - Design tokens (typography, colors, spacing, shadows, easing)
  - Dark theme overrides
  - Component specifications
  - Micro-interactions

- [ ] **template-builder** produces HTML with:
  - `:root` block containing ALL tokens from spec
  - ZERO hardcoded colors/spacing/transitions
  - Theme toggle (localStorage + prefers-color-scheme)
  - Every interactive element has hover/focus/active states
  - Scroll reveals with IntersectionObserver
  - Custom cursor (hidden on touch)
  - prefers-reduced-motion support

- [ ] **copywriter** produces listing copy that:
  - Emphasizes premium features (theme toggle, responsive, custom animations, accessibility)
  - Uses benefit-first language
  - Includes 3 FAQ objection handlers

- [ ] **reality-checker** does an evidence-based review:
  - Scores design token compliance (count tokens, check for hardcoded values)
  - Verifies every interactive element has states
  - Checks theme system implementation
  - Returns PASS or specific FAIL items

- [ ] Check actual token usage:
  - Did it match the ~65K estimate?
  - Which agent used the most?
  - Can we optimize any agent's prompts?

## Quality Gate Criteria

**PASS if:**
- ✅ Design tokens everywhere (no hardcoded hex/rgb/px values)
- ✅ Theme toggle working (light/dark/system, localStorage persistence)
- ✅ Every button/card/link/nav item has visible hover state
- ✅ Scroll reveals present (IntersectionObserver + stagger)
- ✅ Custom cursor (desktop) hidden on touch
- ✅ prefers-reduced-motion respected
- ✅ Mobile responsive (375px → 768px → 1024px)
- ✅ WCAG AA contrast + 44px touch targets
- ✅ Listing copy mentions design system + accessibility
- ✅ No `console.log` or debug code
- ✅ File >15KB (premium size)

**FAIL if:**
- ❌ Any hardcoded colors (#333, rgb(50,50,50)) in component styles
- ❌ Any hardcoded spacing (padding: 20px, margin: 10px) in component styles
- ❌ Any hardcoded transitions (transition: 0.3s ease) outside :root
- ❌ Theme toggle missing or non-functional
- ❌ Any interactive element without hover state
- ❌ prefers-reduced-motion not respected
- ❌ Mobile layout broken

## Token Budget

| Agent | Model | Est. Tokens |
|-------|-------|-------------|
| trend-researcher | haiku | 2K |
| ux-researcher | haiku | 2K |
| ui-designer | sonnet | 4K |
| template-builder | sonnet | 20K |
| copywriter | sonnet | 3K |
| brand-guardian | haiku | 1K |
| legal-compliance | haiku | 1K |
| reality-checker | sonnet | 8K |
| **TOTAL** | — | **~41K** |

(Plus Claude Pro subscription: ~$20/month)

## If Reality-Checker Fails

1. Read the specific issues it lists
2. Return the template to the **builder** with exact line numbers and fixes
3. Builder makes the changes
4. reality-checker runs again
5. Repeat until PASS

This is normal. First implementations always have issues.

## After First PASS

1. Review the template in a browser (take screenshot)
2. Test theme toggle manually
3. Check mobile (375px, 768px, 1024px)
4. Measure lighthouse scores (performance, accessibility)
5. Update `docs/progress.md` with results
6. Decide: is this $59-quality? Would you buy it?

## If Quality is Good

- [ ] Configure Gumroad API token
- [ ] Re-run without `--dry-run` to publish
- [ ] Track sales for 1 week
- [ ] Gather feedback from analytics

## Session End

1. Update `docs/progress.md` with metrics
2. Run `/compact` to summarize work
3. Append summary to `session-summary.md`
4. Commit changes to git

---

**Goal:** Prove that 2–3 high-quality products per week is achievable at <$0.50/product cost (not counting Pro subscription).
