# Phase 8 Final Motion Integration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Consolidate remaining page and section animation under GSAP, retain Motion only for the mobile menu, and verify the complete motion lifecycle.

**Architecture:** A GSAP section choreography hook owns one trigger per section and targets marked descendants. GSAP-backed Reveal wrappers provide semantic target markers without independent triggers; marquee loops and the page refresh coordinator are isolated owners with symmetric cleanup.

**Tech Stack:** React 19, TypeScript, GSAP 3, ScrollTrigger, Motion 12 for `site-header.tsx` only, Vitest, Testing Library.

## Global Constraints

- Do not modify `lib/content.ts`.
- Preserve content, URLs, six-project order, five testimonial videos, playback, cursor modes, magnetic behavior, typography, Lenis, and responsive fallbacks.
- Use one scoped GSAP choreography trigger per section, not one trigger per child.
- Keep Motion exclusively in `components/site-header.tsx`.
- Reduced motion keeps all content static, visible, and in normal document flow.

---

### Task 1: Lock ownership and fallback behavior with tests

**Files:**
- Create: `tests/section-choreography.test.tsx`
- Create: `tests/marquee-motion.test.tsx`
- Create: `tests/final-motion-integration.test.tsx`
- Modify: `tests/project-styles.test.ts`

**Interfaces:**
- Consumes: rendered Services, Process, About, Contact, Marquee, ProjectMedia, and HomePage.
- Produces: regression coverage for grouped triggers, static fallbacks, cleanup, content contracts, and Motion ownership.

- [ ] Add failing tests that require one trigger per section, correct target offsets, progressive process-line animation, static reduced-motion rendering, and cleanup.
- [ ] Add failing tests that require one linear marquee tween, preserved direction/speed, one reduced-motion item set, and tween/context cleanup.
- [ ] Add failing integration tests for six projects, five videos, contact destinations, semantic controls, one runtime Motion import, and coordinated final refresh.
- [ ] Run the focused tests and confirm failures identify the missing GSAP owners and obsolete Motion imports.

### Task 2: Implement grouped section choreography

**Files:**
- Create: `hooks/use-section-choreography.ts`
- Modify: `components/reveal.tsx`
- Modify: `components/services.tsx`
- Modify: `components/process.tsx`
- Modify: `components/about.tsx`
- Modify: `components/contact.tsx`
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: a section root ref and `SectionChoreography` variant (`services`, `process`, `about`, `contact`).
- Produces: one scoped timeline/ScrollTrigger per section and full cleanup.

- [ ] Replace Motion Reveal behavior with a visible semantic `.reveal` target wrapper.
- [ ] Convert affected sections to client components with one root ref and one `useSectionChoreography` call.
- [ ] Implement the approved target offsets, stagger, mask, and structural-border behavior without touching RevealText, KineticText, or Magnetic transforms.
- [ ] Verify reduced motion and failed GSAP loading leave all targets visible and style-free.

### Task 3: Migrate marquee and project media ownership

**Files:**
- Create: `hooks/use-marquee-motion.ts`
- Modify: `components/marquee.tsx`
- Modify: `components/projects/project-media.tsx`
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: marquee track ref, duration, direction, and motion capabilities.
- Produces: one repeat-infinite linear GSAP tween or one static item set.

- [ ] Implement one GSAP loop per marquee with cleanup and no ScrollTrigger.
- [ ] Render one item set for reduced motion and duplicated sets only for looping motion.
- [ ] Replace ordinary project `motion.div` with a semantic `div` and remove obsolete viewport animation code.
- [ ] Confirm `site-header.tsx` is the only remaining runtime Motion import.

### Task 4: Coordinate final layout refresh and audit lifecycle

**Files:**
- Create: `components/motion/layout-readiness.tsx`
- Modify: `app/page.tsx`
- Modify: section/project typography hooks only where redundant refreshes are proven safe to remove.

**Interfaces:**
- Consumes: `document.fonts.ready`, window load state, and the shared GSAP loader.
- Produces: one final layout-ready `ScrollTrigger.refresh()` with cancelled/unmounted guards.

- [ ] Add the coordinator under MotionProvider and test one refresh across load/font readiness.
- [ ] Retain measurement-driven project refreshes and remove only redundant general readiness refreshes.
- [ ] Audit contexts, triggers, quick setters, ResizeObservers, listeners, timers, Lenis ticker subscriptions, media preload, image loading, `will-change`, and horizontal overflow protections.

### Task 5: Validate final integration

**Files:**
- Review all Phase 8 files and existing integration tests.

**Interfaces:**
- Consumes: completed Phase 8 implementation.
- Produces: final verified application for manual review.

- [ ] Run focused Phase 8 tests.
- [ ] Run `npm.cmd run lint`.
- [ ] Run `npm.cmd run typecheck`.
- [ ] Run `npm.cmd run test:run`.
- [ ] Run `npm.cmd run build`.
- [ ] Report ownership, choreography, cleanup, fallbacks, performance observations, and exact validation results; stop for manual review.
