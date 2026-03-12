# Gumroad Lean Factory — Setup Complete

**Status:** ✅ Ready for first run

You've just upgraded the factory from "26 agents, bloated, OpenClaw broken" to **8 lean, focused, quality-first agents** optimized for Claude Code.

## What You Have Now

### 1. **Quality-First Design System**
- Design tokens at the center (typography, colors, spacing, shadows, easing)
- Theme toggle mandatory (light/dark/system with localStorage)
- Every interactive element has hover/focus/active states
- Scroll reveals, custom cursor, accessibility built-in
- No hardcoded colors, spacing, or transitions — everything a variable

### 2. **Lean 8-Agent Pipeline**
```
Trend Research (haiku)
    ↓
UX Research (haiku)
    ↓
UI Design System Spec (sonnet) ← design tokens, theme toggle, micro-interactions
    ↓
Build Product (sonnet) ← implements spec verbatim
    ↓
Premium Copy (sonnet) ← benefit-focused, emphasizes quality
    ↓
Brand + Legal Check (haiku × 2) ← quick compliance gates
    ↓
Reality Check (sonnet) ← adversarial QA, defaults to FAIL
    ↓
Publish (optional, gumroad-publisher)
```

### 3. **Token Efficiency**
- **Per run:** ~41K tokens (haiku) + ~35K tokens (sonnet) = ~76K total
- **Per week (2–3 runs):** ~150–230K tokens
- **Cost:** Claude Pro ($20/month) + OpenRouter (~$0.50/run) = **~$25/month**
- **Context auto-loads:** CLAUDE.md (5k tokens) + session-summary.md

### 4. **Quality Gates**
- **Brand Guardian:** Checks visual consistency against brand-guidelines.md
- **Legal Compliance:** Checks AI disclosure, refund policy, license terms
- **Reality Checker:** Adversarial QA — searches for hardcoded values, missing hover states, theme toggle issues, accessibility failures
  - Defaults to FAIL
  - Produces evidence-based verdicts
  - Specific line-by-line feedback if issues found

### 5. **Documentation**
- `CLAUDE.md` — 5k token auto-loaded project memory
- `IMPLEMENTATION_SUMMARY.md` — full change log
- `NEXT_SESSION.md` — checklist for your next run
- `docs/progress.md` — session history
- `.claude/session-summary.md` — persistent context

---

## First Run (Copy-Paste Ready)

```bash
cd C:\Users\omkar\OneDrive\Desktop\gumroad-agent-factory
node scripts/run-lean-factory.js --niche "Tattoo Artist Portfolio" --stream templates --dry-run
```

This will print the exact agent commands to run sequentially:
1. ui-designer (will ask for niche brief input)
2. template-builder
3. copywriter
4. brand-guardian
5. legal-compliance-checker
6. reality-checker
7. (skip gumroad-publisher due to --dry-run)

**Expected outcome:** A design-spec.md + HTML template + listing.json + qa-verdict.md

---

## Quality Checklist (What Reality-Checker Verifies)

✅ **Design Tokens**
- [ ] `:root` contains all tokens from design spec
- [ ] ZERO hardcoded hex/rgb values in component styles
- [ ] ZERO hardcoded px spacing (padding, margin) in component styles
- [ ] ZERO hardcoded transitions outside :root

✅ **Theme System**
- [ ] `[data-theme="dark"]` CSS block present with overrides
- [ ] Theme toggle HTML (3 buttons: Light/Dark/System)
- [ ] ThemeManager JavaScript class with localStorage + prefers-color-scheme
- [ ] Body transition on theme change

✅ **Interactivity**
- [ ] Buttons: hover (transform + shadow), active, focus-visible
- [ ] Cards: hover (lift + shadow)
- [ ] Links: hover (color + underline animation)
- [ ] Nav items: hover + active indicator
- [ ] Images: hover (scale or overlay)
- [ ] Custom cursor on desktop, hidden on touch

✅ **Animation**
- [ ] Scroll reveal system (IntersectionObserver)
- [ ] Staggered entrance delays
- [ ] `prefers-reduced-motion: reduce` kills animations

✅ **Accessibility**
- [ ] `<html lang="en">`
- [ ] Viewport meta tag
- [ ] Keyboard navigation
- [ ] ARIA labels on interactive elements
- [ ] 44px minimum touch targets
- [ ] WCAG AA contrast

✅ **Code Quality**
- [ ] No `console.log` statements
- [ ] No inline styles
- [ ] Google Fonts with preconnect
- [ ] Single file (no external dependencies except fonts)
- [ ] Semantic HTML (header, nav, main, section, footer)

---

## If You Want to Customize

### Change a Design Token
Edit `ui-designer.md` — the spec template. Builders will implement your new tokens.

### Change Agent Behavior
Edit the agent definition in `.claude/agents/{agent-name}.md`. Agents are just markdown files with system prompts.

### Change Brand Guidelines
Edit `brand/brand-guidelines.md`. This is the source of truth for all visual/voice consistency.

### Change Reality-Checker Scoring
Edit the checklist in `reality-checker.md`. Add/remove checks as needed.

---

## What's NOT Included (Intentionally Cut)

- ❌ Twitter/TikTok/Reddit marketing agents (for phase 2)
- ❌ Finance tracking / analytics (for phase 2)
- ❌ Whimsy injector (for phase 2 — micro-interactions are now in template-builder)
- ❌ Frontend developer polish (not needed if templates are built correctly)
- ❌ Content repurposing (for phase 2)
- ❌ Growth hacking experiments (for phase 2)

**Why?** Focus on shipping 2–3 quality products per week with adversarial QA. Once you have proof of concept (products selling), scale up.

---

## Success Metrics

### Week 1
- [ ] First template produces a PASS from reality-checker
- [ ] Token usage matches estimate (~76K per run)
- [ ] Template looks like $500 custom work, not a free theme
- [ ] You'd personally buy it for $59

### Week 2–3
- [ ] 2–3 products shipped
- [ ] Gumroad API configured and working
- [ ] First sales feedback captured
- [ ] All templates follow the same quality bar

### Month 1
- [ ] 8–12 products published
- [ ] Top performer identified (>3 sales/week = winner)
- [ ] Winning niche gets a second product (sibling)
- [ ] Net cost: ~$25 (Claude Pro) + ~$10 (OpenRouter) = **$35/month**

---

## Files You Created This Session

```
.claude/
├── CLAUDE.md (NEW — 5k token project memory)
├── session-summary.md (NEW — persistent context)
├── agents/ui-designer.md (UPGRADED)
├── agents/template-builder.md (UPGRADED)
├── agents/reality-checker.md (UPGRADED — adversarial)
└── agents/copywriter.md (UPGRADED — haiku → sonnet)

brand/
└── brand-guidelines.md (UPDATED)

docs/
└── progress.md (NEW — session history)

scripts/
└── run-lean-factory.js (NEW — orchestrator)

Root:
├── README_SETUP.md (THIS FILE)
├── NEXT_SESSION.md (NEW — checklist)
├── IMPLEMENTATION_SUMMARY.md (NEW — change log)
└── (auto-committed to git)
```

---

## One More Thing

The most important upgrade: **Reality-Checker defaults to FAIL.**

This reverses the burden of proof. Instead of "the template looks good enough," it's "prove to me every requirement is met with evidence." You'll catch issues early (hardcoded colors, missing hover states, theme toggle bugs) before they reach customers.

First templates will probably need 2–3 revisions to PASS. That's normal and healthy.

---

## Next: Run Your First Template

1. Open `NEXT_SESSION.md` for the exact checklist
2. Run the factory command above
3. Follow the agents through the pipeline
4. Read the reality-checker verdict carefully
5. If FAIL, fix and retry
6. If PASS, review the outputs manually (browser test, mobile test, lighthouse)
7. Update `docs/progress.md` with results

**You're ready. Go build.**
