# Paired Project Grid Regression Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restore natural two-column placement for Projects 2–5 and present every project scope as lightweight semantic tags without altering portfolio structure or behavior.

**Architecture:** Remove the generated grid divider and explicit row assignments from the existing CSS. Let the four unchanged `.project-card` siblings auto-place into a 2 × 2 grid, place the desktop divider on cards 3–4, and reset that divider at the existing single-column breakpoint.

**Tech Stack:** Next.js App Router, React, TypeScript, native CSS, Vitest, Testing Library.

## Global Constraints

- Do not modify project component markup or `lib/content.ts`.
- Preserve the approved 1 + 2 + 2 + 1 structure, project order, copy, screenshots, URLs, colors, typography, motion, and external-link behavior.
- Preserve `.project-media__browser { aspect-ratio: 1920 / 1080; }`, `object-fit: cover`, and `object-position: top center`.
- Do not use pseudo-elements, generated grid children, absolute dividers, explicit paired-card grid rows, fixed card widths, or negative margins.
- Scope tags remain semantic, non-interactive `<li>` elements.

---

### Task 1: Add paired-grid and scope semantics regression tests

**Files:**
- Modify: `tests/projects.test.tsx`

**Interfaces:**
- Consumes: the current `Projects` render tree and `siteContent.projects`.
- Produces: regression coverage for paired siblings, unique titles, all-six scope semantics, and the absence of a DOM divider.

- [ ] **Step 1: Add a paired sibling test**

Render `<Projects />`, select `.projects__pairs`, and assert:

```ts
const pairs = container.querySelector(".projects__pairs");
expect(pairs).not.toBeNull();
expect(pairs?.children).toHaveLength(4);
expect(Array.from(pairs?.children ?? []).every((child) => child.matches(".project-card"))).toBe(true);
expect(pairs?.querySelector(".projects__pairs-divider")).not.toBeInTheDocument();
```

Assert the four direct card headings equal:

```ts
["Amanda Jean NYC", "INCRELEX", "Otto Tiles & Design", "Aldan American"]
```

and that each title appears once in the complete portfolio.

- [ ] **Step 2: Add an all-six scope semantics test**

For every `siteContent.projects` record, locate its `ul` by the accessible name `${project.title} services`, assert exactly three direct `li` children, and assert that none of those items contains an anchor or button.

- [ ] **Step 3: Run the focused rendering test**

Run: `npm.cmd run test:run -- tests/projects.test.tsx`

Expected: existing markup assertions pass because the component structure is already correct. This establishes the markup baseline before the CSS regression test; no production markup change is authorized.

### Task 2: Add failing CSS regression tests

**Files:**
- Modify: `tests/project-styles.test.ts`
- Test: `app/globals.css`

**Interfaces:**
- Consumes: source rules in `app/globals.css`.
- Produces: a failing contract for natural grid placement, second-row card borders, mobile resets, scope tags, and preserved 16:9 media.

- [ ] **Step 1: Replace the pseudo-divider expectations**

Assert that the stylesheet contains neither `.projects__pairs::before` nor `.projects__pairs::after`, and that no `.projects__pairs > .project-card` selector contains `grid-row`.

- [ ] **Step 2: Add natural placement and divider assertions**

Assert:

```css
.projects__pairs {
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.project-card {
  min-width: 0;
  width: 100%;
}

.projects__pairs > .project-card:nth-child(n + 3) {
  border-top: 1px solid var(--line);
  padding-top: clamp(2rem, 3vw, 3rem);
}
```

Within `@media (max-width: 820px)`, assert that the same second-row selector uses `border-top: 0` and `padding-top: 0`.

- [ ] **Step 3: Add scope-tag CSS assertions**

Assert the scope list uses a wrapping `0.5rem` gap and `1rem` top margin. Assert scope `li` rules include inline-flex layout, `min-height: 30px`, `max-width: 100%`, `border: 1px solid var(--line)`, a subtle white surface, compact padding, `font-weight: 600`, `white-space: normal`, and `overflow-wrap: anywhere`.

- [ ] **Step 4: Retain the media contract assertions**

Keep the existing assertions for `aspect-ratio: 1920 / 1080`, absence of older ratios, `object-fit: cover`, and `object-position: top center`.

- [ ] **Step 5: Run RED**

Run: `npm.cmd run test:run -- tests/project-styles.test.ts`

Expected: FAIL because the stylesheet still contains `.projects__pairs::before`, explicit `grid-row` rules, lacks `width: 100%`, lacks second-row card borders, and uses plain scope text.

### Task 3: Implement the minimal CSS correction

**Files:**
- Modify: `app/globals.css:784-815`
- Modify: `app/globals.css:936-951`
- Modify: `app/globals.css:1697-1714`
- Test: `tests/project-styles.test.ts`
- Test: `tests/projects.test.tsx`

**Interfaces:**
- Consumes: the unchanged four-card `.projects__pairs` markup.
- Produces: natural 2 × 2 grid placement, second-row structural borders, mobile whitespace separation, and wrapping semantic tags.

- [ ] **Step 1: Restore natural grid auto-placement**

Delete `.projects__pairs::before` and both paired-card `grid-row` rules. Add `position: relative` only if required by another existing non-divider behavior; otherwise leave it absent. Update `.project-card` to:

```css
.project-card {
  min-width: 0;
  width: 100%;
  border: 0;
  padding-block: 0;
}
```

- [ ] **Step 2: Add the second-row divider**

Add:

```css
.projects__pairs > .project-card:nth-child(n + 3) {
  border-top: 1px solid var(--line);
  padding-top: clamp(2rem, 3vw, 3rem);
}
```

- [ ] **Step 3: Reset the divider in the existing single-column query**

Replace the old pseudo-element and grid-row reset rules inside `@media (max-width: 820px)` with:

```css
.projects__pairs > .project-card:nth-child(n + 3) {
  border-top: 0;
  padding-top: 0;
}
```

- [ ] **Step 4: Style semantic scope tags**

Implement the exact wrapping list and tag properties approved in `docs/superpowers/specs/2026-07-22-paired-project-grid-regression-design.md`, without changing JSX.

- [ ] **Step 5: Run GREEN**

Run: `npm.cmd run test:run -- tests/project-styles.test.ts tests/projects.test.tsx`

Expected: both test files pass.

### Task 4: Complete verification and responsive review

**Files:**
- Verify: `app/globals.css`
- Verify: `components/projects.tsx`
- Verify: `components/projects/project-card.tsx`
- Verify: `components/projects/project-meta.tsx`

**Interfaces:**
- Consumes: the completed CSS-only correction.
- Produces: full automated and visual evidence.

- [ ] **Step 1: Run the complete verification suite**

```powershell
npm.cmd run test:run
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run build
```

Expected: every command exits with code 0.

- [ ] **Step 2: Review desktop and laptop widths**

At 1440, 1280, and 1024 pixels, verify Projects 2–3 occupy equal first-row columns, Projects 4–5 occupy equal second-row columns, the divider appears only above Projects 4–5, all scope tags wrap cleanly, media remains 16:9, and no overlap or horizontal overflow occurs.

- [ ] **Step 3: Review single-column widths**

At 768, 430, 390, and 360 pixels, verify one card per row, no second-row borders or padding, full-width 16:9 media, readable wrapping tags, and no horizontal overflow.

- [ ] **Step 4: Report unavailable capabilities honestly**

If no browser backend is connected, do not claim visual review passed. Report the completed CSS/rendering contracts separately from the unavailable screenshot-based viewport inspection.
