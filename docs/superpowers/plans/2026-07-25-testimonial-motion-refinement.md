# Testimonial Motion Refinement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refine the existing native testimonial carousel with GSAP-owned entrance, active emphasis, and restrained fine-pointer depth while preserving all five-video playback and navigation behavior.

**Architecture:** `Testimonials` retains content, playback, native scrolling, and semantic event handling. A focused `useTestimonialMotion` hook owns every testimonial card transform/opacity and synchronizes manual scrolling through an active-index callback; nested media layers isolate depth transforms from outer active-card transforms.

**Tech Stack:** React, TypeScript, GSAP, ScrollTrigger, Vitest, Testing Library, CSS scroll snap.

## Global Constraints

- Keep exactly five video-only testimonials and do not modify `lib/content.ts`.
- Preserve native horizontal scrolling, wrapping, keyboard navigation, playback exclusivity, audible user-triggered playback, and Play/Pause cursor modes.
- GSAP exclusively owns testimonial card transforms and opacity.
- Outer cards own active emphasis; nested media layers own depth.
- Depth is capped at 4px and approximately 1.01 scale and is disabled for coarse pointer and reduced motion.
- Do not add a carousel library or pinned horizontal ScrollTrigger.

---

### Task 1: Specify testimonial motion behavior

**Files:**
- Modify: `tests/testimonials.test.tsx`
- Create: `tests/testimonial-motion.test.tsx`

**Interfaces:**
- Consumes: rendered `.testimonials__viewport`, `.testimonial-video-card`, and `.testimonial-video-card__media` elements.
- Produces: behavioral coverage for manual-scroll active index, active emphasis, capability fallback, depth reset, and cleanup.

- [ ] **Step 1: Add failing integration tests**

Add tests that scroll the native viewport and assert the nearest card becomes `data-current="true"`, and that existing Previous/Next, keyboard, playback, and cursor behavior remain unchanged.

- [ ] **Step 2: Add failing hook ownership tests**

Mock `loadGsap` and motion capabilities, render the real component, and assert outer-card active tweens, nested-layer quick setters, reduced-motion static behavior, and cleanup.

- [ ] **Step 3: Run focused tests**

Run `npm.cmd test -- --run tests/testimonials.test.tsx tests/testimonial-motion.test.tsx tests/testimonial-styles.test.ts` and confirm failures identify the missing hook, media layer, and manual-scroll synchronization.

### Task 2: Implement GSAP testimonial motion

**Files:**
- Create: `hooks/use-testimonial-motion.ts`
- Modify: `components/testimonials.tsx`
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: root, viewport, card refs, `activeIndex`, and `onActiveIndexChange(index: number)`.
- Produces: once-only entrance, active emphasis, native-scroll index synchronization, optional depth response, and complete cleanup.

- [ ] **Step 1: Create the hook**

Use `useMotionContext`, `loadGsap`, a scoped GSAP context, one ScrollTrigger entrance, active-card tweens, debounced native-scroll centering, and per-media `quickTo` setters. Restore static visibility on failure and cleanup.

- [ ] **Step 2: Remove overlapping Motion ownership**

Replace `motion.article` and its scale animation with semantic `article`, add the nested media layer, and replace Motion pan handling with pointer threshold tracking that does not transform the rail.

- [ ] **Step 3: Preserve all existing interaction contracts**

Keep `toggleVideo`, native media events, navigation wrapping, keyboard guards, cursor data attributes, controls, URLs/content, and `scrollIntoView` semantics unchanged.

- [ ] **Step 4: Update styles**

Keep scroll snap and native overflow. Add media-layer geometry without CSS transform/opacity animation on the card or media layer.

- [ ] **Step 5: Run focused tests**

Run `npm.cmd test -- --run tests/testimonials.test.tsx tests/testimonial-motion.test.tsx tests/testimonial-styles.test.ts` and confirm all pass.

### Task 3: Validate Phase 7

**Files:**
- Review: `components/testimonials.tsx`
- Review: `hooks/use-testimonial-motion.ts`
- Review: `app/globals.css`

**Interfaces:**
- Consumes: completed Phase 7 implementation.
- Produces: verified lint, type safety, regression suite, and production bundle.

- [ ] **Step 1: Audit constraints**

Confirm five videos, no metadata, native overflow/snap, no testimonial Motion import, isolated transform layers, and static capability fallback.

- [ ] **Step 2: Run validation**

Run `npm.cmd run lint`, `npm.cmd run typecheck`, `npm.cmd run test:run`, and `npm.cmd run build`.

- [ ] **Step 3: Report and stop**

Report modified files, removed Motion ownership, active-card and carousel strategies, fallback behavior, and exact validation results. Stop for manual Phase 7 approval.
