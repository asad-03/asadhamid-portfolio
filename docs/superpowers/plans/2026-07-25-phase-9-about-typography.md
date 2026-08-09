# Phase 9 About and Typography Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refresh global typography with Bricolage Grotesque and Manrope and rebuild About as a cinematic layered editorial section.

**Architecture:** RootLayout exposes Next Font CSS variables, while existing CSS role selectors consume display and body variables. About retains its content source but gains distinct content, visual-frame, portrait, decorative, and stat layers controlled by the existing single-trigger section choreography hook.

**Tech Stack:** Next.js, React, TypeScript, CSS, GSAP, ScrollTrigger, Vitest, Testing Library

## Global Constraints

- Do not modify `lib/content.ts`.
- Preserve all existing content and approved interactions outside About.
- GSAP is the sole owner of About transforms and opacity.
- Reduced-motion content remains static and visible.
- Do not pin the About section.

---

### Task 1: Typography contract

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/globals.css`
- Create: `tests/phase-9-about.test.tsx`

**Interfaces:**
- Produces: `--font-display` and `--font-sans` CSS variables from Next Font.
- Consumes: existing display and body typography selectors.

- [ ] Write a source-level test requiring Bricolage Grotesque and Manrope imports, root CSS variables, and the expected display/body role assignments.
- [ ] Run `npm.cmd run test:run -- tests/phase-9-about.test.tsx` and verify it fails because the fonts are absent.
- [ ] Configure both fonts in `app/layout.tsx` and update the root font role variables and weights in CSS.
- [ ] Re-run the focused test and verify the typography contract passes.

### Task 2: Cinematic About structure

**Files:**
- Modify: `components/about.tsx`
- Modify: `app/globals.css`
- Test: `tests/phase-9-about.test.tsx`

**Interfaces:**
- Produces: `.about__backdrop-word`, `.about__portrait-frame`, `.about__portrait`, and asymmetric `.about__stat` layers.
- Consumes: `siteContent.about`, `siteContent.stats`, existing portrait assets, `RevealText`, and `Marquee`.

- [ ] Add tests for semantic heading structure, preserved body/stat content, decorative word accessibility, and separate frame/portrait layers.
- [ ] Run the focused test and verify it fails on the missing layered structure.
- [ ] Implement the semantic layered markup and responsive CSS with no new content source.
- [ ] Re-run the focused test and verify the structure passes.

### Task 3: About choreography

**Files:**
- Modify: `hooks/use-section-choreography.ts`
- Modify: `tests/section-choreography.test.tsx`

**Interfaces:**
- Consumes: the new About layer selectors.
- Produces: one once-only ScrollTrigger and scoped GSAP timeline with complete cleanup.

- [ ] Update the choreography test to require frame masking, portrait/decorative depth offsets, and stat stagger from one timeline.
- [ ] Run the focused test and verify it fails against the old About targets.
- [ ] Replace the old About branch with the new layer sequence and expand static fallback cleanup selectors.
- [ ] Re-run the focused tests and verify reduced motion and cleanup remain correct.

### Task 4: Integration verification

**Files:**
- Modify only files required to address discovered regressions.

- [ ] Run `npm.cmd run lint`.
- [ ] Run `npm.cmd run typecheck`.
- [ ] Run `npm.cmd run test:run`.
- [ ] Run `npm.cmd run build`.
- [ ] Inspect the resulting diff and confirm `lib/content.ts` and unrelated interaction systems remain untouched.
