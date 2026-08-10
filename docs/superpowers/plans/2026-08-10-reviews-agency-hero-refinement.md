# Reviews, Agency, and Hero Refinement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restore five approved text testimonials, redesign Agencies as a full-burgundy editorial stage, and reduce only the Hero headline-to-intro gap.

**Architecture:** Keep `siteContent` as the data source, `TestimonialCarousel` as the Swiper boundary, and `useAgencyMotion` as the Agency section's sole animation owner. Limit layout changes to Agency CSS/markup and the Hero intro margin.

**Tech Stack:** Next.js 16, React 19, TypeScript, GSAP/ScrollTrigger, Swiper, Vitest, Testing Library, CSS.

## Global Constraints

- Preserve project architecture, Hero copy, CTA spacing, loader, Lenis, cursor, magnetic behavior, fonts, brand palette, and unrelated sections.
- Testimonials use five approved existing records unchanged, 3/2/1 slides, manual drag/swipe, arrows, pagination, keyboard support, no autoplay, and no video.
- Agency uses a full burgundy background, cream type, low-contrast decorative word, split intro, ruled staggered 2×2 pillars, no icons, no rounded cards, one paused timeline, and one once-only trigger.
- Reduced motion leaves all content visible and bypasses Agency GSAP.
- Do not commit, push, deploy, create worktrees, or modify Git/remotes.

---

### Task 1: Write the failing restoration and redesign contracts

**Files:**
- Modify: `tests/content.test.ts`
- Modify: `tests/testimonials.test.tsx`
- Modify: `tests/agencies.test.tsx`
- Modify: `tests/section-choreography.test.tsx`
- Modify: `tests/hero.test.ts`

**Interfaces:**
- Consumes: `siteContent`, `Testimonials`, `Agencies`, `useAgencyMotion`, and `app/globals.css`.
- Produces: literal behavior contracts for approved testimonials, Swiper visibility/configuration, Agency composition/motion, and Hero spacing.

- [ ] **Step 1: Add testimonial data and rendered-carousel expectations**

Assert the exact five existing names and quotes, five semantic review cards, visible arrows and pagination, no video, and unchanged manual 3/2/1 Swiper props.

- [ ] **Step 2: Add Agency design and motion expectations**

Assert the decorative word is `aria-hidden`, four semantic pillars remain, burgundy/cream styling exists without border radius or icons, and the one timeline calls targets in the approved sequence.

- [ ] **Step 3: Add a Hero spacing contract**

Assert `.hero__intro` uses a smaller headline-connection margin while `.hero__actions` retains its current margin declaration.

- [ ] **Step 4: Run the focused suite and confirm RED**

Run: `npm.cmd run test:run -- tests/content.test.ts tests/testimonials.test.tsx tests/agencies.test.tsx tests/section-choreography.test.tsx tests/hero.test.ts`

Expected: FAIL because testimonial data is empty, the carousel is suppressed, Agency styling/motion is still plain, and Hero spacing is unchanged.

### Task 2: Restore approved testimonial data and carousel rendering

**Files:**
- Modify: `lib/content.ts`
- Modify: `components/testimonials.tsx`

**Interfaces:**
- Produces: five `TestimonialReview` records and an always-rendered `TestimonialCarousel` for the non-empty approved dataset.

- [ ] **Step 1: Restore the exact approved records in `siteContent.testimonials`**

Use the existing five IDs, quotes, and client names without copy edits.

- [ ] **Step 2: Remove empty-placeholder suppression from `Testimonials`**

Render `TestimonialCarousel` from the centralized records while retaining all existing Swiper props and accessibility controls.

- [ ] **Step 3: Run testimonial/content tests**

Run: `npm.cmd run test:run -- tests/content.test.ts tests/testimonials.test.tsx tests/testimonial-motion.test.tsx tests/testimonial-styles.test.ts`

Expected: PASS.

### Task 3: Implement the premium Agency section

**Files:**
- Modify: `components/agencies.tsx`
- Modify: `hooks/use-agency-motion.ts`
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: existing `siteContent.agencies` and motion capabilities.
- Produces: the burgundy editorial markup/style treatment and approved one-timeline sequence.

- [ ] **Step 1: Add decorative and motion-target markup**

Add an `aria-hidden` background word and class individual eyebrow, heading, intro-copy, rule-layer, number, and copy targets without changing content semantics.

- [ ] **Step 2: Build the full-burgundy editorial layout**

Use cream text, restrained tonal surfaces, thin light rules, a staggered 2×2 desktop grid, and a clean single-column responsive sequence. Explicitly avoid icons, rounded corners, and card shadows.

- [ ] **Step 3: Refine the single owned timeline**

Create one `gsap.timeline({ paused: true })`, sequence eyebrow; heading+intro; decorative layer; and pillar 01–04 number+copy. Retain one `ScrollTrigger.create({ once: true })`, cleanup, and reduced-motion early return.

- [ ] **Step 4: Run Agency tests**

Run: `npm.cmd run test:run -- tests/agencies.test.tsx tests/section-choreography.test.tsx`

Expected: PASS.

### Task 4: Tighten Hero spacing and validate all regressions

**Files:**
- Modify: `app/globals.css`

**Interfaces:**
- Produces: a smaller `.hero__intro` top margin at desktop and responsive layouts without changing `.hero__actions` spacing.

- [ ] **Step 1: Reduce only the Hero intro top margin**

Adjust the existing desktop and responsive `.hero__intro` margins; do not change headline, copy, CTA rules, or grid ownership.

- [ ] **Step 2: Run Hero tests**

Run: `npm.cmd run test:run -- tests/hero.test.ts tests/hero-motion.test.tsx tests/magnetic.test.tsx`

Expected: PASS.

- [ ] **Step 3: Run final validation**

Run: `npm.cmd run lint`

Run: `npm.cmd run typecheck`

Run: `npm.cmd run test:run`

Run: `npm.cmd run build`

Expected: every command exits 0; all tests pass; the production page includes review cards and the revised Agency markup.

