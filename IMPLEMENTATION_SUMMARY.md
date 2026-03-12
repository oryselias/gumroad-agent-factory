# Factory Upgrade Summary

**Status:** ✅ Complete — Ready for first dry-run

## What Changed

### 1. Agent Definitions (Upgraded for $59 Quality)

**ui-designer.md (sonnet)**
- Added complete design token system (typography, colors, spacing, shadows, easing, radius)
- Mandatory light + dark theme toggle with localStorage persistence
- Semantic color naming (--color-primary, --bg-elevated, --text-secondary)
- 4px base grid for spacing tokens
- Full component specifications (buttons, cards, nav, forms)
- Micro-interactions: scroll reveal, hover states, entrance animations
- Accessibility non-negotiables: WCAG AA, 44px touch targets, prefers-reduced-motion

**template-builder.md (sonnet)**
- CSS architecture: reset → tokens → dark theme → reduced motion → base → layout → components → animations
- Theme toggle implementation (JavaScript class + localStorage)
- Scroll reveal implementation (IntersectionObserver + stagger)
- Code quality rules: ZERO hardcoded values, all colors/spacing/transitions via tokens
- MUST DO: hover/focus/active states on every interactive element
- MUST NOT: hardcoded colors, spacing, transitions, cursor-pointer-only feedback, flat elements
- Section checklist: 8 required sections (nav, hero, social proof, features, about, testimonials, CTA, footer)

**reality-checker.md (sonnet, adversarial)**
- Default verdict: FAIL
- Systematic checks: structure, design token compliance, theme system, interactivity, animation, accessibility, responsive, code cleanliness
- Scoring: 100% = PASS (verify hard), 90–99% = CONDITIONAL PASS, <90% = FAIL
- Specific violations checked: hardcoded hex/rgb values, hardcoded px spacing, hardcoded transitions, missing hover states, missing theme toggle

**copywriter.md (upgraded from haiku → sonnet)**
- Copy quality directly impacts conversion
- Premium positioning: highlight dark/light theme, responsive, custom animations, accessibility
- "BUILT FOR PROFESSIONALS" section emphasizing design tokens, WCAG AA, prefers-reduced-motion
- Benefits-first language, 3 FAQ objection handlers

**brand-guidelines.md (updated)**
- Never ship: templates without theme toggle, hardcoded colors, hardcoded spacing, missing hover states, missing scroll reveals, broken mobile layouts
- Visual standards: 4px grid, semantic color naming, 3+ shadow levels, WCAG AA contrast, 44px touch targets
- Typography: Google Fonts only, display + body font pairing, CSS custom properties

### 2. Project Context (Token Efficiency)

**CLAUDE.md (5k tokens, auto-loaded)**
- Quick reference for entire factory
- 8-agent lean pipeline with model assignments
- Quality standards per stream
- File structure
- Key decisions (design tokens, theme toggle, reality-checker scoring)

**docs/progress.md (session history)**
- Latest session notes
- Quality metrics table
- Token usage estimates
- Known issues & TODOs

**.claude/session-summary.md (persistent context)**
- Quick context restore for next session
- Key files to reference
- Recent changes
- Next steps

### 3. Orchestration

**scripts/run-lean-factory.js**
- Single command to run full 7-phase pipeline
- Usage: `node run-lean-factory.js --niche "Name" --stream templates [--dry-run]`
- Displays phase-by-phase breakdown
- Estimates ~65K tokens per complete run

## Quality Metrics

| Metric | Before | After |
|--------|--------|-------|
| **Theme Toggle** | ❌ Missing | ✅ Mandatory (localStorage + prefers-color-scheme) |
| **Hover States** | ❌ Partial | ✅ Every interactive element (hover + focus-visible + active) |
| **Design Tokens** | ❌ Hardcoded values | ✅ Full system (colors, spacing, shadows, easing, radius) |
| **Accessibility** | ⚠️ Basic | ✅ WCAG AA, 44px targets, prefers-reduced-motion, semantic HTML |
| **QA Gate** | ⚠️ Lenient | ✅ Adversarial (default FAIL, specific evidence required) |
| **Copy Model** | haiku | ✅ sonnet (premium positioning) |

## Cost Impact

| Component | Model | Cost/run |
|-----------|-------|----------|
| Trend + UX research (2 agents) | haiku | ~$0.05 |
| Design + Build + Copy (3 agents) | sonnet | ~$0.15 |
| QA gates (3 agents) | haiku+sonnet | ~$0.10 |
| **Total per run** | — | **~$0.30** (haiku/sonnet mix) |
| **Cost per week (2–3 runs)** | — | **~$0.60–$0.90** |

(Plus existing Claude Pro subscription ~$20/month)

## Next Steps

1. **First dry-run:** `node scripts/run-lean-factory.js --niche "Tattoo Artist Portfolio" --stream templates --dry-run`
2. **Verify quality gate:** Does reality-checker pass the template?
3. **Measure actual token usage:** Check OpenRouter/Claude Pro dashboard
4. **Review outputs:** Does design spec produce $59-quality templates?
5. **Iterate:** Refine agents based on real results

## Key Files Modified

```
.claude/
├── CLAUDE.md (new — 5k token project memory)
├── agents/
│   ├── ui-designer.md (major upgrade)
│   ├── template-builder.md (major upgrade)
│   ├── reality-checker.md (major upgrade — adversarial)
│   └── copywriter.md (upgraded model: haiku → sonnet)
├── session-summary.md (new — persistent context)
└── worktrees/nostalgic-ride/
    └── brand/brand-guidelines.md (updated)

docs/
└── progress.md (new — session history)

scripts/
└── run-lean-factory.js (new — orchestrator)
```

## Design Philosophy

- **Design tokens everywhere:** No hardcoded colors, spacing, or transitions. Everything is a variable.
- **Theme toggle mandatory:** Light + Dark + System with localStorage persistence. Non-negotiable.
- **Adversarial QA:** Reality-checker defaults to FAIL. Burden of proof on builder.
- **Premium positioning:** Copy emphasizes accessibility, design systems, micro-interactions.
- **Token efficiency:** ~65K tokens per complete run. Session context auto-loads from CLAUDE.md + session-summary.md.

---

**Ready to ship.** First dry-run will validate this approach.
