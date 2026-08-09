# Process Editorial Progression Refinement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Strengthen the existing Process timeline composition and progression without changing its markup, content, ownership, or responsive modes.

**Architecture:** Use a CSS pseudo-element for the static neutral base and retain the existing track element as the GSAP-owned blue progress layer. Tighten and offset stages entirely through layout spacing; update only the Process branch of the existing choreography hook so nodes animate directly.

**Tech Stack:** Next.js, React, CSS, GSAP, ScrollTrigger, Vitest.

## Global Constraints

- Existing Process markup and content stay unchanged.
- One existing GSAP timeline remains the sole Process animation owner.
- One existing once-only ScrollTrigger remains in place; no pinning.
- Alternating offsets use spacing only, never transforms.
- Reduced motion remains fully static and skips GSAP initialization.
- Production edits are limited to `app/globals.css` Process rules and the Process branch of `hooks/use-section-choreography.ts`.

---

### Task 1: Editorial rule and node styling

**Files:**
- Create: `tests/process-styles.test.ts`
- Modify: `app/globals.css:1160-1276,1849-1878,2161-2229`

**Interfaces:**
- Consumes: existing `.process-timeline`, `.process-timeline__track`, `.process-stage`, and `.process-stage__point` selectors.
- Produces: static neutral base, blue progress layer, filled blue nodes, compact stage composition, and spacing-only alternating offsets.

- [ ] **Step 1: Write failing source-level CSS contract tests**

Assert that `.process-timeline::before` exists with a neutral background, `.process-timeline__track` uses `var(--blue)`, `.process-stage__point` has a filled `var(--blue)` background, stages 02/04 use margin or padding offsets, and mobile resets those offsets.

- [ ] **Step 2: Run the focused test and verify RED**

Run: `npm.cmd run test:run -- tests/process-styles.test.ts`

Expected: failures for the missing base pseudo-element, neutral track, outlined nodes, and absent alternating offsets.

- [ ] **Step 3: Implement the minimal Process-only CSS refinement**

Add the base pseudo-element; make the existing track blue; align filled nodes to the rule; position numbers behind the marker/title unit; tighten copy spacing; add desktop and tablet spacing-only offsets and remove them on mobile. Do not add transforms to stage offsets.

- [ ] **Step 4: Run the focused test and verify GREEN**

Run: `npm.cmd run test:run -- tests/process-styles.test.ts tests/process-timeline.test.tsx`

Expected: both files pass.

### Task 2: Node-specific Process choreography

**Files:**
- Modify: `tests/section-choreography.test.tsx:110-205`
- Modify: `hooks/use-section-choreography.ts:43-153`

**Interfaces:**
- Consumes: four existing `.process-stage__point` elements.
- Produces: sequential node activation inside the existing Process timeline.

- [ ] **Step 1: Change the choreography contract test to require node targets**

Require a `fromTo` call targeting all `.process-stage__point` elements with restrained `scaleX`/`scaleY` and `autoAlpha` activation. Retain assertions for exactly one timeline and one once-only ScrollTrigger.

- [ ] **Step 2: Run the focused test and verify RED**

Run: `npm.cmd run test:run -- tests/section-choreography.test.tsx`

Expected: the node activation assertion fails because the current timeline targets marker containers.

- [ ] **Step 3: Update only the existing Process timeline branch**

Replace the marker query with `.process-stage__point` and animate both scale axes from a restrained reduced size to `1`, with sequential stagger. Preserve the progress, number, title, and description order and the existing trigger creation.

- [ ] **Step 4: Run the Process-focused regression set and verify GREEN**

Run: `npm.cmd run test:run -- tests/process-styles.test.ts tests/process-timeline.test.tsx tests/section-choreography.test.tsx`

Expected: all focused tests pass.

### Task 3: Full validation

**Files:** No production changes expected.

- [ ] **Step 1: Audit Process scope and obsolete accents**

Search Process selectors for `lime`, `green`, `teal`, duplicate triggers, and stage transforms. Confirm markup and `lib/content.ts` are unchanged.

- [ ] **Step 2: Run all requested gates**

Run, in order:

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run test:run
npm.cmd run build
```

Expected: all commands exit zero. If the build cannot fetch existing Google fonts in the sandbox, rerun the same build with approved network access.

- [ ] **Step 3: Report and stop for manual visual review**

Report files changed, precise visual refinements, motion ownership, responsive behavior, red/green evidence, all gate results, and remaining subjective browser-review risk. Do not deploy or push.

