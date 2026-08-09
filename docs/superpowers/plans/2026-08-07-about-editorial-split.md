# About Editorial Split Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the oversized About composition with a compact editorial split, normal-flow stat row, and one restrained About-specific GSAP sequence.

**Architecture:** `siteContent.about` exposes explicit headline/supporting/body fields. `About` renders one semantic heading and a two-column stage followed by a stat row. The existing section choreography hook remains the only GSAP owner and sequences all About targets through one timeline and one once-only ScrollTrigger.

**Tech Stack:** Next.js, React, TypeScript, CSS, GSAP, ScrollTrigger, Vitest, Testing Library

## Global Constraints

- Change only About layout, typography hierarchy, stats presentation, About content shape required by the split, and About-specific GSAP choreography.
- Preserve the existing blue background, portrait asset/cutout treatment, body paragraph, stats content, fonts, global motion architecture, marquee, and other sections.
- Do not pin or add heavy parallax.
- Reduced motion must remain static and fully visible without loading GSAP.

---

### Task 1: Define the hierarchy and editorial structure

**Files:**
- Modify: `tests/phase-9-about.test.tsx`
- Modify: `tests/about-typography-styles.test.ts`
- Modify: `lib/content.ts`
- Modify: `components/about.tsx`

**Interfaces:**
- Produces: `siteContent.about.headline`, `siteContent.about.supporting`, and unchanged `siteContent.about.body`
- Produces: `.about__headline`, `.about__supporting`, `.about__stats`, and `.about__stat`

- [ ] Write component tests asserting one `h2` with the approved main headline, a separate supporting statement, preserved body/stats, stats outside portrait visuals, and no `RevealText` ownership.
- [ ] Write CSS contract tests asserting the compact split and stat row have no dark background, border radius, blur, shadow, or absolute positioning.
- [ ] Run the focused tests and verify they fail because the old combined statement and stat cards still exist.
- [ ] Split the About content fields and update the component markup minimally.
- [ ] Run the focused tests and verify the structure tests pass.

### Task 2: Implement compact responsive styling

**Files:**
- Modify: `app/globals.css`
- Test: `tests/about-typography-styles.test.ts`

**Interfaces:**
- Consumes: About classes from Task 1
- Produces: desktop two-column stage, shorter portrait composition, four-column editorial stats, tablet/mobile two-column stats, and mobile native-flow order

- [ ] Extend the failing CSS tests with headline/supporting scales, reduced section/stage spacing, portrait sizing, stat separators, and mobile ordering.
- [ ] Run the CSS test and verify the old About rules fail the new contract.
- [ ] Replace only About-specific CSS and responsive overrides, removing obsolete long-heading and card assumptions.
- [ ] Run the CSS and component tests until green.

### Task 3: Consolidate About choreography

**Files:**
- Modify: `tests/section-choreography.test.tsx`
- Modify: `tests/typography-motion.test.tsx`
- Modify: `hooks/use-section-choreography.ts`

**Interfaces:**
- Consumes: `.section-kicker`, `.about__headline`, `.about__supporting`, `.about__portrait-frame`, `.about__portrait`, `.about__body`, and `.about__stat`
- Produces: one ordered About timeline and one once-only ScrollTrigger

- [ ] Write failing tests for ordered eyebrow, headline, supporting, portrait/frame, body, and stats calls; assert one timeline, one trigger, reduced-motion bypass, and cleanup.
- [ ] Run the focused motion tests and verify failure against the old choreography.
- [ ] Replace only the About branch of the section choreography and update its load-failure cleanup selectors.
- [ ] Run the focused About motion tests and verify they pass.

### Task 4: Validate scope and production readiness

**Files:**
- Review: `components/about.tsx`, `lib/content.ts`, `app/globals.css`, `hooks/use-section-choreography.ts`, and focused tests

- [ ] Run focused About tests.
- [ ] Run `npm.cmd run lint`.
- [ ] Run `npm.cmd run typecheck`.
- [ ] Run `npm.cmd run test:run`.
- [ ] Run `npm.cmd run build`.
- [ ] Audit the diff for dead About classes, unrelated changes, and whitespace errors; report exact results and stop for manual review.
