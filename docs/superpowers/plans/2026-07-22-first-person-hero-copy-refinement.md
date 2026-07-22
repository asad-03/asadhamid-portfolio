# First-Person Hero and Copy Refinement Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reduce the hero display scale and make visible owner-perspective copy consistently first-person without changing layout or behavior.

**Architecture:** Keep the current CSS token and content/component boundaries. Change only the three existing hero tokens, the centralized About biography, the About kicker, and testimonial introduction copy.

**Tech Stack:** Next.js App Router, React, TypeScript, CSS, Vitest, Testing Library.

## Global Constraints

- Do not change project content, testimonial data or behavior, layout, navigation, contact details, or animation code.
- Preserve intentional identity, metadata, alt-text, WhatsApp CTA, and prefilled-message uses of Ahmad's name.
- Run `npm.cmd run test:run`, `npm.cmd run typecheck`, `npm.cmd run lint`, and `npm.cmd run build`.

---

### Task 1: Hero typography regression

**Files:**
- Modify: `tests/hero.test.ts`
- Modify: `app/globals.css`

- [ ] Add assertions for root `clamp(2.25rem, 4.25vw, 4rem)`, tablet `clamp(2.25rem, 5.5vw, 2.875rem)`, mobile `clamp(1.875rem, 9vw, 2.5rem)`, and absence of all old tokens.
- [ ] Run `npm.cmd run test:run -- tests/hero.test.ts` and confirm failure against the current tokens.
- [ ] Update only the three `--font-hero` declarations.
- [ ] Rerun the focused hero test and confirm it passes.

### Task 2: First-person and testimonial copy

**Files:**
- Modify: `tests/content.test.ts`
- Modify: `tests/testimonials.test.tsx`
- Modify: `tests/hero.test.ts`
- Modify: `lib/content.ts`
- Modify: `components/about.tsx`
- Modify: `components/testimonials.tsx`

- [ ] Add assertions for the approved About biography, `About me`, testimonial kicker/heading/support, one complete hero `h1`, five videos, and carousel controls.
- [ ] Assert visible owner prose excludes `Ahmad works`, `Ahmad builds`, `Ahmad helps`, `His approach`, and testimonial copy excludes `UGC`.
- [ ] Run the focused tests and confirm they fail on old wording.
- [ ] Apply exactly the approved copy.
- [ ] Rerun focused tests and confirm they pass.

### Task 3: Full verification and responsive review

**Files:**
- No production changes expected.

- [ ] Run the four required verification commands and require exit code 0.
- [ ] Attempt browser review at 1440, 1280, 1024, 768, 430, 390, and 360 pixels for clipping, portrait collision, copy wrapping, overflow, and unchanged carousel behavior.
- [ ] Report browser unavailability explicitly if the browser backend cannot connect.
