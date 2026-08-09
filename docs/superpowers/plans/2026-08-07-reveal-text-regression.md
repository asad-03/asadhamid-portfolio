# RevealText Regression Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Prove and fix the RevealText heading regression while independently resolving the confirmed testimonial GSAP warning and reporting font/LCP findings.

**Architecture:** Preserve the existing RevealText component and hook contract. Use one focused behavioral test and one temporary Services-only diagnostic pass to identify the failing boundary, then make the smallest ownership/timing correction and remove instrumentation.

**Tech Stack:** Next.js, React, TypeScript, GSAP 3.15, ScrollTrigger, Vitest, Testing Library

## Global Constraints

- Do not rewrite RevealText.
- Do not globally replace or normalize transforms.
- Do not add eager loading to Project 3 or Project 6 without above-the-fold evidence.
- Preserve all unrelated dirty-worktree changes.
- Remove all temporary diagnostics before final verification.

---

### Task 1: Reproduce and protect RevealText behavior

**Files:**
- Modify: `tests/typography-motion.test.tsx`
- Temporarily modify: `hooks/use-reveal-text.ts`

**Interfaces:**
- Consumes: `useMotionContext`, `loadGsap`, `.reveal-text__word`, viewport geometry.
- Produces: a regression test covering capable entrance state, below-line trigger ownership, reduced-motion fallback, and cleanup.

- [ ] Add the focused behavioral regression test for the confirmed broken state.
- [ ] Run `npm.cmd run test:run -- tests/typography-motion.test.tsx` and verify the new assertion fails for the expected reason.
- [ ] Add Services-only diagnostics for the requested geometry, trigger, tween, computed-style, font, and lifecycle values.
- [ ] Run the local page once through the broken Services heading and capture the evidence.
- [ ] Remove all temporary diagnostics.

### Task 2: Implement the minimal heading fix

**Files:**
- Modify only the RevealText production file proven responsible.
- Test: `tests/typography-motion.test.tsx`

**Interfaces:**
- Preserves: the approved entrance values, selectors, masks, spaces, geometry branches, reduced-motion behavior, and cleanup.
- Produces: visible, once-only RevealText entrances on capable viewports.

- [ ] Implement one root-cause correction.
- [ ] Re-run the focused test and verify it passes.
- [ ] Run all typography/layout readiness tests and verify no regression.

### Task 3: Resolve the independent GSAP warning

**Files:**
- Modify: `hooks/use-testimonial-motion.ts`
- Modify: `tests/testimonial-motion.test.tsx`

**Interfaces:**
- Consumes: GSAP `quickTo` controllers for testimonial media depth.
- Produces: compatible independent scale-axis controllers if the compound alias is confirmed unsupported.

- [ ] Add a focused test that rejects compound `quickTo(..., "scale")` ownership and requires both scale axes.
- [ ] Run the focused test and verify it fails for the warning-producing call.
- [ ] Replace only the testimonial-media scale controller with `scaleX` and `scaleY` controllers.
- [ ] Re-run the focused testimonial test and verify it passes without the warning path.

### Task 4: Investigate fonts and LCP independently

**Files:**
- Modify only if evidence proves a configuration defect.

**Interfaces:**
- Consumes: Next Font output, browser performance/resource state, LayoutReadiness, initial viewport image geometry.
- Produces: evidence-backed findings without speculative eager loading or redundant refreshes.

- [ ] Verify font variables/classes and map the warned `.woff2` assets to Bricolage/Manrope output.
- [ ] Verify `document.fonts.ready`, window readiness, and the general `ScrollTrigger.refresh()` order.
- [ ] Reproduce initial-load and scrolled-navigation LCP behavior for project-03.webp and project-06.webp.
- [ ] Record whether either image is genuinely in the initial viewport.

### Task 5: Full verification and report

**Files:**
- No diagnostics remain.

- [ ] Check requested headings and loading/scrolling/responsive/reduced-motion scenarios in the browser.
- [ ] Run `npm.cmd run lint`.
- [ ] Run `npm.cmd run typecheck`.
- [ ] Run `npm.cmd run test:run`.
- [ ] Run `npm.cmd run build`.
- [ ] Report root cause, exact warning path, independence/relationship, changed files/lines, font/LCP findings, test totals, and build result; then stop for manual review.
