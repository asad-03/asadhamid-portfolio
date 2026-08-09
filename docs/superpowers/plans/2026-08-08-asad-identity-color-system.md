# Asad Identity and Color System Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebrand the live portfolio identity to Asad Hamid and migrate its UI from blue/lime to semantic burgundy/cream tokens without changing content architecture, assets, layout, or motion.

**Architecture:** Keep `lib/content.ts` as the identity/contact source, update only pure owner-name references, and keep all unsupplied facts intact. Centralize the new palette in `app/globals.css`, rename the two legacy brand classes, and atomically migrate event contracts through their shared constants and tests.

**Tech Stack:** Next.js App Router, React, TypeScript, GSAP, Motion, Lenis, CSS custom properties, Vitest, Testing Library

## Global Constraints

- Runtime initials are `AH`.
- Do not modify Git, images, project records, project-specific accent data, testimonials, contact details, layout, breakpoints, typography, or motion architecture.
- Preserve loader timing, every-load behavior, reduced-motion bypass, cleanup, hero handoff, cursor modes, magnetic behavior, Lenis, project motion, and testimonial behavior.
- The static `app/icon.png` remains unchanged.
- Tests must fail for the missing rebrand before production changes are written.

---

### Task 1: Identity and event regression tests

**Files:**
- Create: `tests/asad-rebrand.test.tsx`
- Modify: `tests/page-loader.test.tsx`
- Modify: `tests/hero-motion.test.tsx`
- Modify: `tests/contact.test.tsx`
- Modify: `tests/magnetic.test.tsx`
- Modify: `tests/typography-motion.test.tsx`

**Interfaces:**
- Consumes: `siteContent`, `SiteHeader`, `Contact`, `PageLoader`, `heroReadyEvent`, and `cursorRefreshEvent`.
- Produces: Observable requirements for Asad identity, `AH` marks, and Asad-prefixed event behavior.

- [ ] **Step 1: Add Asad identity expectations**

Assert the real header exposes an `Asad Hamid home` link with visible `AH`, the contact footer renders `Asad Hamid`, and no rendered CTA contains `Message Ahmad`.

- [ ] **Step 2: Change loader expectations to the runtime AH mark**

Assert `.page-loader__mark` has text `AH`, retains decorative `aria-hidden` loader ownership, and emits `asad:hero-ready` on completion and reduced-motion bypass.

- [ ] **Step 3: Change event-contract expectations**

Dispatch `asad:hero-ready` in the hero motion test and assert the shared cursor event equals `asad:cursor-refresh` through a real testimonial/cursor interaction boundary where applicable.

- [ ] **Step 4: Verify the RED state**

Run `npm.cmd run test:run -- tests/asad-rebrand.test.tsx tests/page-loader.test.tsx tests/hero-motion.test.tsx tests/contact.test.tsx tests/magnetic.test.tsx tests/typography-motion.test.tsx`. Expected failures name Ahmad identity, `AA`/image loader output, and `ahmad:` event values.

### Task 2: Semantic palette regression test

**Files:**
- Create: `tests/asad-palette.test.ts`
- Test: `app/globals.css`

**Interfaces:**
- Consumes: Root CSS custom properties and live brand class selectors.
- Produces: A stable public styling contract for burgundy, dark burgundy, cream, ink, and removal of legacy brand tokens/classes.

- [ ] **Step 1: Add root-token expectations**

Assert `:root` defines `--brand: #7a1f3d`, `--brand-dark: #5e1730`, `--paper: #f5f0e8`, and `--ink: #171412`.

- [ ] **Step 2: Add legacy-token and class expectations**

Assert the live stylesheet contains no declarations or usages of `--blue`, `--blue-deep`, or `--lime`, exposes `.button--brand` and `.section--brand`, and no longer exposes `.button--blue` or `.section--blue`.

- [ ] **Step 3: Add section-specific color expectations**

Assert About uses the brand surface with cream/dark-burgundy details, Process uses `var(--brand)`, and cursor active/default styles resolve through semantic brand/cream tokens.

- [ ] **Step 4: Verify the RED state**

Run `npm.cmd run test:run -- tests/asad-palette.test.ts`. Expected failure reports missing semantic tokens and remaining blue/lime tokens.

### Task 3: Minimal runtime identity and event implementation

**Files:**
- Modify: `lib/content.ts`
- Modify: `app/layout.tsx`
- Modify: `components/site-header.tsx`
- Modify: `components/hero.tsx`
- Modify: `components/about.tsx`
- Modify: `components/contact.tsx`
- Modify: `components/motion/page-loader.tsx`
- Modify: `lib/animation/constants.ts`
- Modify: `hooks/use-cursor-state.ts`

**Interfaces:**
- Consumes: Failing identity/event tests.
- Produces: Asad Hamid live identity, `AH` runtime marks, and `asad:` internal event contracts.

- [ ] **Step 1: Replace pure owner-name references**

Change only owner-name text to Asad Hamid/Asad, including the WhatsApp greeting, accessibility labels, alt text, CTA wording, metadata title name, and Open Graph site name. Keep phone, email, LinkedIn, role, biography, domain, and project data unchanged.

- [ ] **Step 2: Replace runtime marks**

Change the header text mark to `AH` and replace the loader's static image rendering with a text `AH` inside the existing animated mark element. Do not modify `app/icon.png`.

- [ ] **Step 3: Rename both internal contracts atomically**

Set `heroReadyEvent` to `asad:hero-ready` and `cursorRefreshEvent` to `asad:cursor-refresh`; update every literal test event and keep producers/consumers on their shared constants.

- [ ] **Step 4: Verify GREEN for identity/events**

Re-run the focused command from Task 1 and require zero failures.

### Task 4: Minimal semantic color implementation

**Files:**
- Modify: `app/globals.css`
- Modify: `app/layout.tsx`
- Modify: `components/about.tsx`
- Modify: `components/hero.tsx`
- Modify: `components/site-header.tsx`

**Interfaces:**
- Consumes: Failing palette tests.
- Produces: Semantic burgundy/cream UI tokens and classes without layout changes.

- [ ] **Step 1: Migrate root tokens**

Replace blue/lime declarations with `--brand`, `--brand-dark`, cream/ink neutrals, cream-on-dark text tokens, and burgundy/ink-derived lines and shadows.

- [ ] **Step 2: Migrate selectors and component class names**

Rename `.button--blue` to `.button--brand` and `.section--blue` to `.section--brand` in CSS and JSX.

- [ ] **Step 3: Re-theme all legacy brand usages**

Map global blue usages to brand/brand-dark and lime usages to cream or burgundy according to surface contrast. Replace direct blue/lime RGB values and the About blue gradients/shadows with semantic burgundy/cream/ink treatments.

- [ ] **Step 4: Preserve project accent records**

Leave every `project.accent` value and project media asset unchanged.

- [ ] **Step 5: Verify GREEN for palette**

Run `npm.cmd run test:run -- tests/asad-palette.test.ts tests/about-typography-styles.test.ts tests/process-styles.test.ts tests/contact-styles.test.ts tests/custom-cursor.test.tsx` and require zero failures.

### Task 5: Full validation and final search

**Files:**
- Verify: `app/`, `components/`, `hooks/`, `lib/`, and `tests/`

**Interfaces:**
- Consumes: Completed identity and color migration.
- Produces: Manual-review evidence with known historical/asset exceptions.

- [ ] **Step 1: Search runtime identity and palette terms**

Search live source for Ahmad naming, `AA`, old event names, legacy tokens/classes, blue/lime values, and green/teal UI values. Classify allowed matches as contact data, asset filename, legacy regression key, historical docs, or project-specific accent data.

- [ ] **Step 2: Run required validation**

Run `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run test:run`, and `npm.cmd run build`.

- [ ] **Step 3: Report for manual review**

List modified files, visible replacements, mark/event migrations, final tokens, section re-themes, remaining exceptions, static AA asset work, and exact validation results; then stop.
