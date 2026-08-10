# Agency Compactness Refinement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the existing burgundy Agency section approximately 35–40% more compact without changing its markup, copy, motion ownership, or editorial identity.

**Architecture:** Keep the existing `Agencies` component and `useAgencyMotion` hook intact. Express the approved refinement entirely through section-scoped CSS, replacing viewport-spanning decoration with content-bounded rules and removing height-forcing pillar declarations.

**Tech Stack:** Next.js 16, React 19, CSS, Vitest.

## Global Constraints

- Do not change Agency markup or centralized content.
- Preserve the burgundy/cream design and page position.
- Preserve one paused GSAP timeline and one once-only ScrollTrigger in `useAgencyMotion`.
- Preserve the reduced-motion static fallback.
- Do not touch Hero, Testimonials, Services, or any other section.
- Do not use Git, commit, push, or deploy.

---

### Task 1: Lock the compact Agency CSS contract

**Files:**
- Create: `tests/agency-compactness-styles.test.ts`
- Modify: `app/globals.css:1115-1251, 2013-2020, 2080-2101, 2377-2388`

**Interfaces:**
- Consumes: Existing `.agencies*` class names rendered by `components/agencies.tsx`.
- Produces: A compact, responsive burgundy Agency composition with content-bounded rules.

- [ ] **Step 1: Write the failing CSS contract test**

Add focused assertions for the approved section padding, intro spacing, heading scale, upper-section backdrop, absent pillar minimum height, compact pillar padding, subtle even-item stagger, compact title/body typography, removal of the crosshair background, content-bounded pillar rules, and mobile backdrop sizing.

- [ ] **Step 2: Run the focused test to verify RED**

Run: `npm.cmd run test:run -- tests/agency-compactness-styles.test.ts`

Expected: FAIL because the current CSS still has the tall section spacing, forced pillar minimum height, large even-item offset, and full-section crosshair.

- [ ] **Step 3: Apply the minimal section-scoped CSS refinement**

Set `.agencies` padding to `clamp(4.75rem, 7vw, 7rem)`, reduce intro and pillar spacing, use `clamp(2.5rem, 3.6vw, 4.25rem)` for the heading, reduce and top-confine the decorative word/accent, remove the pillar minimum height, compact pillar padding, reduce title/body spacing, and keep faint rules only on the pillar grid.

- [ ] **Step 4: Run the focused test to verify GREEN**

Run: `npm.cmd run test:run -- tests/agency-compactness-styles.test.ts`

Expected: PASS.

- [ ] **Step 5: Run complete validation**

Run, in order:

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run test:run
npm.cmd run build
```

Expected: all commands exit successfully.

## Self-Review

- Spec coverage: all requested sizing, spacing, rule, typography, desktop/tablet/mobile, and preservation constraints are covered by the single CSS task.
- Placeholder scan: no placeholders remain.
- Type consistency: no TypeScript interface changes are introduced.
