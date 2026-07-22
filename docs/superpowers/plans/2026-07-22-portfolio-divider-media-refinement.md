# Portfolio Divider and Media Refinement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reduce divider noise in Selected Work and enforce one consistent 1920 / 1080 project-media frame without changing markup, content, motion, or responsive structure.

**Architecture:** Keep the existing project components unchanged and implement the refinement entirely in `app/globals.css`. Use section/group-level borders plus a grid-positioned `.projects__pairs::before` divider on multi-column layouts; use whitespace only after the layout collapses to one column.

**Tech Stack:** Next.js, React, TypeScript, native responsive CSS, Vitest.

## Global Constraints

- Preserve the existing 1 + 2 + 2 + 1 project component structure.
- Do not change project content, screenshots, ordering, typography, colors, motion, links, cursor behavior, or accessibility labels.
- Keep browser-frame borders and browser chrome inside the 1920 / 1080 media frame.
- Use `object-fit: cover` and `object-position: top center` for every project screenshot.
- Hide the paired-row structural divider at the existing single-column breakpoint.

---

### Task 1: Lock the project CSS contract

**Files:**
- Create: `tests/project-styles.test.ts`
- Inspect: `app/globals.css`

**Interfaces:**
- Consumes: project selectors in `app/globals.css`.
- Produces: regression coverage for divider placement, spacing, and project-media aspect ratio.

- [ ] **Step 1: Write failing source-contract tests**

Read `app/globals.css` and assert that `.project-media__browser` uses `aspect-ratio: 1920 / 1080`, that no project-media selector uses `16 / 10` or `4 / 3`, that card/topline/scope-item borders are absent, that the project-link underline remains, and that `.projects__pairs::before` is hidden within the single-column media query.

- [ ] **Step 2: Run the focused test and verify RED**

Run: `npm.cmd run test:run -- tests/project-styles.test.ts`

Expected: FAIL because the current stylesheet contains `16 / 10`, two `4 / 3` overrides, featured/card/meta borders, and no grid-level paired-row divider.

### Task 2: Implement the CSS-only refinement

**Files:**
- Modify: `app/globals.css:751-972`
- Modify: `app/globals.css:1671-1684`
- Modify: `app/globals.css:1801-1821`
- Test: `tests/project-styles.test.ts`

**Interfaces:**
- Consumes: the unchanged `.projects__grid`, `.featured-project`, `.projects__pairs`, `.project-card`, `.project-media__browser`, and `.project-meta*` markup.
- Produces: four intentional structural dividers on multi-column layouts and stable 16:9 media at every breakpoint.

- [ ] **Step 1: Replace card-level borders with group spacing**

Set `.projects__grid` to `gap: clamp(4rem, 7vw, 7rem)`, `.projects__pairs` to `row-gap: clamp(4rem, 6vw, 6rem)` and `column-gap: clamp(1.25rem, 2.5vw, 2.5rem)`, and `.project-card` to zero borders and zero block padding.

- [ ] **Step 2: Add only structural dividers**

Add a bottom divider and spacing to `.projects__intro`, a bottom divider to `.featured-project--opening`, a top divider to `.featured-project--closing`, and a single grid-level `.projects__pairs::before` assigned to row 2 while cards 1–2 occupy row 1 and cards 3–4 occupy row 3. The pseudo-element spans `grid-column: 1 / -1`, has zero height, and cannot exceed the grid width.

- [ ] **Step 3: Simplify metadata dividers**

Remove the border and associated divider padding from `.project-meta__topline`; set `.project-meta__scope` border and padding to zero; remove the scope-item underline and padding. Preserve `.project-meta__link { border-bottom: 1px solid currentColor; }`.

- [ ] **Step 4: Enforce one media ratio**

Set `.project-media__browser { aspect-ratio: 1920 / 1080; }`, delete the card-level and mobile `4 / 3` overrides, and retain the current positioned wrapper, browser chrome, `object-fit: cover`, and `object-position: top center`.

- [ ] **Step 5: Simplify the single-column layout**

At the existing breakpoint where `.projects__pairs` becomes one column, remove explicit grid-row assignments, hide `.projects__pairs::before`, and use deliberate vertical spacing between cards.

- [ ] **Step 6: Run the focused test and verify GREEN**

Run: `npm.cmd run test:run -- tests/project-styles.test.ts tests/projects.test.tsx`

Expected: both files pass, confirming the new CSS contract and unchanged 1 + 2 + 2 + 1 rendered structure.

### Task 3: Verify production behavior

**Files:**
- Verify: `app/globals.css`
- Verify: `components/projects.tsx`
- Verify: `components/projects/*`

**Interfaces:**
- Consumes: the completed stylesheet.
- Produces: test, type, lint, build, and responsive-review evidence.

- [ ] **Step 1: Run the complete automated suite**

Run in order:

```powershell
npm.cmd run test:run
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run build
```

Expected: every command exits with code 0.

- [ ] **Step 2: Review responsive layouts**

Inspect `/` at 1440, 1280, 1024, 768, 430, 390, and 360 pixels. Verify the four desktop structural dividers, whitespace-only single-column separation, stable 16:9 media, intact browser frames, no horizontal overflow, and unchanged project links and composition.
