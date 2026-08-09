# About Typography Balance Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reduce the About statement’s visual dominance and bring the paragraph, portrait, and stats into a more balanced viewport composition.

**Architecture:** Change only existing `.about__statement h2` and `.about__body` CSS declarations across desktop, tablet, and mobile breakpoints. Add a source-level style contract test so no markup or animation change is needed.

**Tech Stack:** CSS, Vitest, Next.js.

## Global Constraints

- Preserve About structure, portrait, stats, copy, colors, markup, fonts, and GSAP ownership.
- Production changes are limited to `app/globals.css`.
- Desktop target is roughly four to five balanced headline lines.
- Stop after validation for manual visual review.

---

### Task 1: Responsive About typography

**Files:**
- Create: `tests/about-typography-styles.test.ts`
- Modify: `app/globals.css:1407-1415,1517-1523,1989-1995, max-width 560px About rules`

**Interfaces:**
- Consumes: existing `.about__statement h2` and `.about__body` selectors.
- Produces: desktop, tablet, and mobile font-size/measure/line-height rules plus reduced paragraph spacing.

- [ ] **Step 1: Write the failing CSS contract test**

Require desktop `font-size: clamp(3rem, 3.4vw, 3.75rem)`, `max-width: 11ch`, and `line-height: 0.99`; tablet `clamp(2.6rem, 5.5vw, 3.5rem)` and `12ch`; mobile `clamp(2.25rem, 9vw, 3rem)`, `1.02`, and `14ch`; and `.about__body` top margin within the approved reduced range.

- [ ] **Step 2: Run the test and verify RED**

Run: `npm.cmd run test:run -- tests/about-typography-styles.test.ts`

Expected: failure because current desktop/tablet values are larger, mobile has no dedicated headline rule, and paragraph spacing is wider.

- [ ] **Step 3: Implement the CSS-only typography refinement**

Update the desktop and tablet declarations, add the dedicated mobile declaration, and reduce `.about__body` margin-top. Do not modify any other About selector.

- [ ] **Step 4: Run focused tests and verify GREEN**

Run: `npm.cmd run test:run -- tests/about-typography-styles.test.ts tests/phase-9-about.test.tsx tests/typography-motion.test.tsx`

Expected: all focused tests pass.

### Task 2: Full validation and handoff

**Files:** No production changes expected.

- [ ] **Step 1: Audit scope**

Confirm the task diff changes only About typography declarations in `app/globals.css`, the focused test, and planning documents. Confirm no diff to `components/about.tsx` or animation hooks from this task.

- [ ] **Step 2: Run validation gates**

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run test:run
npm.cmd run build
```

Expected: all commands exit zero. If the sandbox blocks existing Google font requests, repeat the identical build with approved network access.

- [ ] **Step 3: Report and stop**

Report exact responsive values, spacing change, tests, validation results, and remaining manual visual-review risk. Do not commit, push, merge, deploy, or clean the workspace.

