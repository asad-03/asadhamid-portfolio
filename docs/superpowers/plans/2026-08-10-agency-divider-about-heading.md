# Agency Divider and About Heading Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remove the redundant Agency intro divider and correct the About heading measure and responsive type scale without changing either section’s structure.

**Architecture:** Keep all React markup, content, imagery, and motion hooks unchanged. Modify only existing section-scoped CSS declarations and protect the approved results with parsed CSSOM regression tests.

**Tech Stack:** Next.js 16, React 19, CSS, Vitest, JSDOM CSSOM.

## Global Constraints

- Change only Agency divider styling and About heading styling.
- Preserve the existing approximately 56/44 About desktop grid.
- Preserve Agency and About content, colors, imagery, and GSAP ownership.
- Do not add manual line breaks.
- Do not use Git, commit, push, or deploy.

---

### Task 1: Add failing visual-contract tests

**Files:**
- Modify: `tests/agency-compactness-styles.test.ts`
- Modify: `tests/about-typography-styles.test.ts`

**Interfaces:**
- Consumes: Parsed CSS rules from `app/globals.css`.
- Produces: Regression coverage for the absent Agency intro border and responsive About heading measure/type.

- [ ] Update the Agency test to require no `.agencies__intro` bottom border while retaining the pillar separators.
- [ ] Update the About test to require the approved desktop, tablet, and mobile headline declarations.
- [ ] Run `npm.cmd run test:run -- tests/agency-compactness-styles.test.ts tests/about-typography-styles.test.ts` and confirm failures against the current CSS.

### Task 2: Apply the minimal CSS implementation

**Files:**
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: Existing `.agencies__intro` and `.about__headline` selectors.
- Produces: The approved visual refinements without markup or motion changes.

- [ ] Remove only the Agency intro bottom border.
- [ ] Apply the desktop About heading measure, type scale, line height, and balanced wrapping.
- [ ] Apply the approved tablet and mobile overrides.
- [ ] Run the two focused tests and confirm they pass.

### Task 3: Validate the complete application

**Files:**
- Verify only; no additional production changes expected.

**Interfaces:**
- Consumes: The completed CSS and regression coverage.
- Produces: Fresh lint, typecheck, test, and build evidence.

- [ ] Run `npm.cmd run lint`.
- [ ] Run `npm.cmd run typecheck`.
- [ ] Run `npm.cmd run test:run`.
- [ ] Run `npm.cmd run build`.
- [ ] Confirm only the approved CSS selectors and focused tests changed in this pass.

## Self-Review

- Spec coverage: both requested refinements and all preservation constraints are represented.
- Placeholder scan: no placeholders remain.
- Type consistency: no TypeScript or component interfaces change.
