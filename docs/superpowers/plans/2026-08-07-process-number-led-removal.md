# Process Number-Led Structural Removal Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remove the duplicate Process timeline indicator and make the oversized numbers the sole progression device.

**Architecture:** Simplify the existing semantic list so each stage contains only number, title, and description. Retain the existing Process timeline object and ScrollTrigger, but build stage-local number/title/description animation calls in DOM order.

**Tech Stack:** Next.js, React, CSS, GSAP, ScrollTrigger, Vitest.

## Global Constraints

- Do not change the Process heading or `lib/content.ts` wording.
- Do not touch any other section.
- Keep four-column desktop and vertical mobile layouts.
- Keep one scoped GSAP timeline and one once-only ScrollTrigger.
- Keep the reduced-motion early return and static rendering.
- Remove all Process timeline vocabulary, line, node, marker, and duplicate index code.

---

### Task 1: Remove timeline markup and CSS

**Files:**
- Modify: `tests/process-timeline.test.tsx`
- Modify: `tests/process-styles.test.ts`
- Modify: `components/process.tsx`
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: `siteContent.process` and existing `.process-stage` elements.
- Produces: `.process-stages`, `.process-stages__list`, and stage-local number/copy markup.

- [ ] **Step 1: Write failing structure and CSS removal tests**

Require the neutral wrapper/list names, exact stage text without duplicate indices, absence of track/marker/point/index DOM, absence of timeline selectors and pseudo-elements in CSS, four-column desktop grid, block mobile list, and normal-flow decorative numbers.

- [ ] **Step 2: Run focused tests and verify RED**

Run: `npm.cmd run test:run -- tests/process-timeline.test.tsx tests/process-styles.test.ts`

Expected: failures because timeline markup/CSS and duplicate indices still exist.

- [ ] **Step 3: Implement the structural and CSS removal**

Remove the track and marker subtree, rename wrapper/list classes, delete all obsolete selectors/overrides, remove the connecting border, and place `.process-stage__number` in normal flow immediately before `.process-stage__copy`. Preserve desktop/tablet/mobile layout and spacing variation using padding/margins only.

- [ ] **Step 4: Run focused tests and verify GREEN**

Run: `npm.cmd run test:run -- tests/process-timeline.test.tsx tests/process-styles.test.ts`

Expected: all structure/style tests pass.

### Task 2: Enforce stage-by-stage GSAP ordering

**Files:**
- Modify: `tests/section-choreography.test.tsx`
- Modify: `hooks/use-section-choreography.ts`

**Interfaces:**
- Consumes: each `.process-stage` with one number, title, and description.
- Produces: ordered stage-local `timeline.fromTo` calls and the unchanged ScrollTrigger.

- [ ] **Step 1: Write the failing motion-order test**

Assert one timeline, one once-only ScrollTrigger, no track/point targets, and call target order `01 number, 01 title, 01 description, 02 number, 02 title, 02 description, 03..., 04...`.

- [ ] **Step 2: Run the choreography test and verify RED**

Run: `npm.cmd run test:run -- tests/section-choreography.test.tsx`

Expected: failure because the current implementation groups all numbers, titles, and descriptions and still animates track/nodes.

- [ ] **Step 3: Implement the minimal stage-local sequence**

Query `.process-stage` elements, iterate in DOM order, query number/title/description within each stage, and append their restrained `fromTo` calls to the existing timeline. Remove track, point, mobile-axis, and obsolete cleanup-selector logic. Do not alter ScrollTrigger creation.

- [ ] **Step 4: Run all Process-focused tests and verify GREEN**

Run: `npm.cmd run test:run -- tests/process-timeline.test.tsx tests/process-styles.test.ts tests/section-choreography.test.tsx`

Expected: all focused tests pass.

### Task 3: Full verification and handoff

**Files:** No production changes expected.

- [ ] **Step 1: Audit scope and obsolete vocabulary**

Search Process production files for `timeline`, `track`, `marker`, `point`, and `index`; verify none remain in Process selectors/logic and confirm no diff to `lib/content.ts` or adjacent components.

- [ ] **Step 2: Run all requested gates**

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run test:run
npm.cmd run build
```

Expected: every command exits zero. If the sandbox blocks the existing Google Fonts fetch, repeat the identical build with approved network access.

- [ ] **Step 3: Report and stop**

Report structural removal, CSS cleanup, stage-by-stage motion ordering, reduced-motion behavior, red/green evidence, gate results, and manual visual-review risk. Do not commit, push, merge, deploy, or clean the workspace.

