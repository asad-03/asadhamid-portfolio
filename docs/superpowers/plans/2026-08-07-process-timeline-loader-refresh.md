# Process Timeline and Loader Refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the flat Process grid with one responsive editorial timeline and make the unchanged AA loader run on every full document load.

**Architecture:** `Process` renders one semantic ordered timeline and delegates all capable-motion behavior to the existing `useSectionChoreography(..., "process")` branch. `PageLoader` keeps its current lifecycle and visuals but removes every persistent session decision, so mounting a new document is the only condition that starts it.

**Tech Stack:** Next.js 16, React, TypeScript, CSS, GSAP, ScrollTrigger, Vitest, Testing Library

## Global Constraints

- Modify only Process structure/styles/choreography, the AA loader gating, and their focused tests.
- Preserve all copy in `lib/content.ts` exactly.
- Do not modify Hero, Projects, Services, Testimonials, About, Header, or final CTA.
- Process uses one GSAP timeline, one once-only ScrollTrigger, and no Motion ownership.
- Reduced motion leaves Process static and bypasses the loader animation.
- Do not commit, push, deploy, or reset unrelated dirty-worktree changes.

---

### Task 1: Semantic editorial Process timeline

**Files:**
- Modify: `components/process.tsx`
- Modify: `app/globals.css`
- Create: `tests/process-timeline.test.tsx`

**Interfaces:**
- Consumes: `siteContent.process` and `useSectionChoreography(rootRef, "process")`.
- Produces: `.process__eyebrow`, `.process__headline-line`, `.process-timeline`, `.process-timeline__track`, `.process-stage`, `.process-stage__number`, `.process-stage__index`, `.process-stage__title`, and `.process-stage__description` targets.

- [ ] **Step 1: Write failing structure/content tests**

Require one ordered list, four list items, exact existing copy, blue accent spans for `team.` and `build.`, decorative `aria-hidden` numbers/track, and absence of `.reveal`, `.reveal-text`, and `.process__steps`.

- [ ] **Step 2: Verify the tests fail against the old grid**

Run: `npm.cmd run test:run -- tests/process-timeline.test.tsx`

Expected: failures for the missing ordered timeline classes and retained old Reveal ownership.

- [ ] **Step 3: Replace Process markup**

Render the heading as semantic text lines with accent spans and map `siteContent.process` into:

```tsx
<ol className="process-timeline">
  <span className="process-timeline__track" aria-hidden="true" />
  {siteContent.process.map((step) => (
    <li className="process-stage" key={step.number}>
      <span className="process-stage__number" aria-hidden="true">{step.number}</span>
      <span className="process-stage__index">{step.number}</span>
      <h3 className="process-stage__title">{step.title}</h3>
      <p className="process-stage__description">{step.description}</p>
    </li>
  ))}
</ol>
```

- [ ] **Step 4: Replace old Process CSS**

Delete `.process__steps`, old `.process-step*`, and their responsive overrides. Add four-column desktop timeline styling, tighter ≤1100px spacing, and ≤560px vertical native-flow styling using the existing typography and color variables.

- [ ] **Step 5: Verify structure tests pass**

Run: `npm.cmd run test:run -- tests/process-timeline.test.tsx`

Expected: all Process structure/content tests pass.

### Task 2: Consolidated Process choreography

**Files:**
- Modify: `hooks/use-section-choreography.ts`
- Modify: `tests/section-choreography.test.tsx`

**Interfaces:**
- Consumes: the Process selectors created in Task 1 and `coarsePointer` capability.
- Produces: one paused timeline attached to one `ScrollTrigger.create({ once: true })` call.

- [ ] **Step 1: Replace old Process expectations with failing choreography assertions**

Assert that the single timeline targets eyebrow/headline lines, one track, number/title/description groups in sequence, uses `scaleX` above 560px, and creates exactly one trigger. Add Process-specific reduced-motion and cleanup assertions.

- [ ] **Step 2: Verify the choreography test fails**

Run: `npm.cmd run test:run -- tests/section-choreography.test.tsx`

Expected: failure because the old branch only animates `.process-step` and `.process-step__line`.

- [ ] **Step 3: Replace the Process branch cleanly**

Query only the new Process selectors. Add restrained `fromTo` calls to the existing timeline, choose `scaleX` or `scaleY` from `window.matchMedia("(max-width: 560px)").matches`, and keep the shared single-trigger creation and cleanup unchanged.

- [ ] **Step 4: Update static fallback cleanup selectors**

Replace obsolete `.process-step__line` cleanup with the new Process targets so failed GSAP loading cannot leave inline hidden/transformed state.

- [ ] **Step 5: Verify Process choreography is green**

Run: `npm.cmd run test:run -- tests/section-choreography.test.tsx tests/process-timeline.test.tsx`

Expected: both files pass with one Process owner and no old selectors.

### Task 3: Per-document AA loader

**Files:**
- Modify: `components/motion/page-loader.tsx`
- Modify: `tests/page-loader.test.tsx`

**Interfaces:**
- Consumes: existing motion readiness, reduced-motion capability, GSAP loader timeline, and hero-ready helpers.
- Produces: one loader run per PageLoader document mount with no persistent storage dependency.

- [ ] **Step 1: Change loader tests first**

Rename the suite to per-document behavior. Require the loader to appear even when `sessionStorage` contains the old key, require source/runtime absence of session reads/writes, retain hydration, reduced-motion, hero-ready, completion, and cleanup assertions, and add a rerender/hash-change assertion that no second GSAP timeline is created.

- [ ] **Step 2: Verify the changed test fails**

Run: `npm.cmd run test:run -- tests/page-loader.test.tsx`

Expected: failure because the old key suppresses the loader and completion persists the flag.

- [ ] **Step 3: Remove session gating only**

Delete `INTRO_SESSION_KEY`, `introSeen`, all `sessionStorage` calls, the suppression branch, and the `storeSessionFlag` parameter. Change timeline completion to `complete` while preserving the hydration microtask, reduced-motion bypass, fallback duration, GSAP sequence, scroll lock, event handoff, and cleanup.

- [ ] **Step 4: Verify loader behavior is green**

Run: `npm.cmd run test:run -- tests/page-loader.test.tsx`

Expected: all loader tests pass and the old key no longer affects mounting.

### Task 4: Scope and production verification

**Files:**
- Inspect all changed files; modify only when a requested verification exposes a regression.

- [ ] **Step 1: Run focused integration tests**

Run: `npm.cmd run test:run -- tests/process-timeline.test.tsx tests/section-choreography.test.tsx tests/page-loader.test.tsx tests/final-motion-integration.test.ts`

- [ ] **Step 2: Confirm obsolete Process/session code is absent**

Search for `.process__steps`, `.process-step__line`, Process `RevealText`/`Reveal`, `INTRO_SESSION_KEY`, `ahmad-portfolio-intro-seen`, and runtime `sessionStorage` usage in PageLoader.

- [ ] **Step 3: Run full quality gates**

Run, in order:

```text
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run test:run
npm.cmd run build
```

- [ ] **Step 4: Report and stop**

Report files, markup/CSS/motion ownership, responsive and reduced-motion behavior, exact loader removals, hash-navigation behavior, tests and gate results, and browser-specific manual-review risks. Do not deploy or push.
