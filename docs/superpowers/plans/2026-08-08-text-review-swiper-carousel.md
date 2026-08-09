# Text Review Swiper Carousel Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the testimonial video carousel with an accessible editorial text-review Swiper showing exactly 3/2/1 cards on desktop/tablet/mobile.

**Architecture:** `lib/content.ts` owns the minimal placeholder review records. `components/testimonials.tsx` renders Swiper React slides and accessible controls, while `hooks/use-testimonial-motion.ts` owns entrance-only GSAP behavior. Swiper exclusively owns translation and interaction.

**Tech Stack:** Next.js 16, React 19, TypeScript, Swiper React, GSAP/ScrollTrigger, CSS, Vitest, Testing Library

## Global Constraints

- Change only testimonial-specific code and focused tests; preserve surrounding portfolio architecture.
- Review records contain only `id`, `quote`, and `client`, with five explicitly temporary records isolated in `lib/content.ts`.
- No autoplay, video, poster, audio, rating, avatar, company, role, duration, fake identity, fake praise, or testimonial claim.
- Swiper owns translation, dragging, touch, arrows, pagination, and keyboard navigation.
- GSAP owns entrance only and does nothing for reduced-motion users.
- Slides per view are exactly 3 desktop, 2 tablet, and 1 mobile with no partial-card peek.

---

### Task 1: Text-review data contract

**Files:**
- Modify: `tests/content.test.ts`
- Modify: `lib/content.ts`

**Interfaces:**
- Produces: `TestimonialReview = { id: string; quote: string; client: string }`
- Produces: `siteContent.testimonials` as five immutable `TestimonialReview` records

- [ ] **Step 1: Write failing content tests**

Assert there are five unique records, every record has exactly `client`, `id`, and `quote`, all quote/client pairs are identical temporary values, and the values are marked as pending rather than testimonial claims. Do not duplicate the complete placeholder strings in the test. Assert obsolete video, label, poster, duration, identity metadata, rating, avatar, company, and role fields are absent.

- [ ] **Step 2: Run the focused content test and verify RED**

Run: `npm.cmd run test:run -- tests/content.test.ts`

Expected: testimonial assertions fail because records still contain `video` and `label`.

- [ ] **Step 3: Implement the minimal data model**

Replace `TestimonialVideo` with `TestimonialReview`, and replace the five records with the exact user-approved quote and client placeholders. Repeat only the identifier from `client-01` through `client-05`; keep the full placeholder literals in this file and nowhere else.

- [ ] **Step 4: Re-run the focused content test and verify GREEN**

Run: `npm.cmd run test:run -- tests/content.test.ts`

Expected: all content tests pass.

### Task 2: Swiper review rendering and interaction

**Files:**
- Modify: `package.json`
- Modify: `package-lock.json`
- Modify: `tests/testimonials.test.tsx`
- Modify: `components/testimonials.tsx`

**Interfaces:**
- Consumes: `siteContent.testimonials: readonly TestimonialReview[]`
- Produces: labeled review carousel region containing real `blockquote` and client text
- Produces: Swiper breakpoints `{ 768: { slidesPerView: 2 }, 1101: { slidesPerView: 3 } }` with default `slidesPerView={1}`

- [ ] **Step 1: Install Swiper**

Run: `npm.cmd install swiper`

Expected: `swiper` is added to dependencies and the lockfile records the installed version.

- [ ] **Step 2: Replace video tests with failing review-carousel tests**

Test real rendered review text and attribution, zero `<video>` elements, labeled previous/next buttons, accessible pagination, and `data-cursor-mode="drag"` on the interaction surface. Capture the Swiper boundary configuration to verify `slidesPerView: 1`, tablet `2`, desktop `3`, `allowTouchMove: true`, `simulateTouch: true`, `autoplay: false`, clickable pagination, navigation elements, and enabled keyboard options. Remove all tests for play, pause, audio, preload, video exclusivity, custom swipe thresholds, and scroll-to-card behavior.

- [ ] **Step 3: Run the component test and verify RED**

Run: `npm.cmd run test:run -- tests/testimonials.test.tsx`

Expected: review and Swiper assertions fail against the video implementation.

- [ ] **Step 4: Implement the minimal Swiper component**

Import `Swiper`/`SwiperSlide`, `A11y`/`Keyboard`/`Navigation`/`Pagination`, and Swiper core/pagination CSS. Use refs for the existing custom arrow buttons, wire them during `onBeforeInit`, and render each record as:

```tsx
<article className="testimonial-review-card">
  <blockquote>{testimonial.quote}</blockquote>
  <p className="testimonial-review-card__client">— {testimonial.client}</p>
</article>
```

Set `slidesPerView={1}`, `spaceBetween={16}`, `breakpoints={{ 768: { slidesPerView: 2, spaceBetween: 24 }, 1101: { slidesPerView: 3, spaceBetween: 28 } }}`, `autoplay={false}`, `allowTouchMove`, `simulateTouch`, `keyboard={{ enabled: true, onlyInViewport: true }}`, `pagination={{ clickable: true }}`, non-looping navigation, and the A11y module. Delete all testimonial video refs, playback state, handlers, audio changes, preload attributes, pointer threshold code, scroll code, and Play/Pause cursor refresh logic.

- [ ] **Step 5: Re-run the component test and verify GREEN**

Run: `npm.cmd run test:run -- tests/testimonials.test.tsx`

Expected: all carousel component tests pass.

### Task 3: Editorial responsive styles

**Files:**
- Modify: `tests/testimonial-styles.test.ts`
- Modify: `app/globals.css`

**Interfaces:**
- Consumes: `.testimonials__swiper`, `.testimonial-review-card`, `.testimonials__pagination`, `.testimonials__nav`
- Produces: full-width integer slide layout without document overflow

- [ ] **Step 1: Write failing style tests**

Assert the old video-card/media/control selectors are absent; the Swiper wrapper stays under Swiper transform ownership; review cards use a subtle rule and heading font for quote text; clients and controls use the UI font; navigation buttons meet the existing minimum target size; pagination bullets have usable hit areas; and mobile rules do not use viewport widths that create partial peeks.

- [ ] **Step 2: Run the style test and verify RED**

Run: `npm.cmd run test:run -- tests/testimonial-styles.test.ts`

Expected: assertions fail because video styling and the native rail remain.

- [ ] **Step 3: Implement editorial CSS**

Keep `.testimonials` on `var(--paper)`. Constrain the carousel to `var(--container)` with gutter padding and `min-width: 0`. Style review cards with a fine top border, squared or minimally rounded geometry, generous clamp-based padding/min-height, quote typography in `var(--font-heading)`, client/control typography in `var(--font-ui)`, burgundy active accents, and no gradients/media framing. Style Swiper bullets and navigation disabled/focus/hover states. Remove all obsolete viewport, rail, video media, play-control, and mobile `82vw` rules.

- [ ] **Step 4: Re-run the style test and verify GREEN**

Run: `npm.cmd run test:run -- tests/testimonial-styles.test.ts`

Expected: all testimonial style tests pass.

### Task 4: Entrance-only testimonial motion

**Files:**
- Modify: `tests/testimonial-motion.test.tsx`
- Modify: `hooks/use-testimonial-motion.ts`
- Modify: `components/testimonials.tsx`

**Interfaces:**
- Consumes: `rootRef`, `cardRefs`
- Produces: `useTestimonialMotion({ rootRef, cardRefs })`

- [ ] **Step 1: Replace active-slide/depth tests with failing entrance tests**

Verify capable motion creates one `gsap.set` and one entrance tween for review cards plus one ScrollTrigger, never queries or animates `.swiper-wrapper`, and cleans up the trigger, tween, context, and card tweens on unmount. Verify reduced motion and coarse pointer render static cards and do not load GSAP. Verify GSAP load failure removes entrance inline styles.

- [ ] **Step 2: Run the motion test and verify RED**

Run: `npm.cmd run test:run -- tests/testimonial-motion.test.tsx`

Expected: entrance-only assertions fail because the hook still observes scrolling, tracks active slides, and installs media depth listeners.

- [ ] **Step 3: Simplify the motion hook**

Remove `viewportRef`, `activeIndex`, `onActiveIndexChange`, scroll timers, active-card scaling, quick setters, pointer listeners, and media selectors. For capable non-reduced motion, set only the cards to `{ y: 30, autoAlpha: 0 }`, tween to `{ y: 0, autoAlpha: 1, duration: 0.68, stagger: 0.08, ease: "power3.out", paused: true }`, and attach the tween to a once-only ScrollTrigger. Preserve failure recovery and full cleanup.

- [ ] **Step 4: Re-run the motion test and verify GREEN**

Run: `npm.cmd run test:run -- tests/testimonial-motion.test.tsx`

Expected: all testimonial motion tests pass.

### Task 5: Cursor contract and full validation

**Files:**
- Modify only if a focused assertion requires it: `tests/custom-cursor.test.tsx`

**Interfaces:**
- Preserves: generic Drag cursor mode and unrelated cursor modes
- Removes: testimonial-specific Play/Pause cursor consumption

- [ ] **Step 1: Add or update the focused cursor assertion**

Ensure the review carousel surface resolves to the existing Drag state and contains no testimonial Play/Pause mode. Do not remove generic shared Play/Pause cursor support without evidence of no other consumer.

- [ ] **Step 2: Run all focused testimonial and cursor tests**

Run: `npm.cmd run test:run -- tests/content.test.ts tests/testimonials.test.tsx tests/testimonial-styles.test.ts tests/testimonial-motion.test.tsx tests/custom-cursor.test.tsx`

Expected: all focused tests pass with no warnings.

- [ ] **Step 3: Run lint**

Run: `npm.cmd run lint`

Expected: exit code 0.

- [ ] **Step 4: Run typecheck**

Run: `npm.cmd run typecheck`

Expected: exit code 0.

- [ ] **Step 5: Run the complete test suite**

Run: `npm.cmd run test:run`

Expected: all tests pass; report the exact file and test counts.

- [ ] **Step 6: Run the production build**

Run: `npm.cmd run build`

Expected: Next.js production build exits 0.

- [ ] **Step 7: Audit the final diff**

Run: `git diff --check` and inspect `git diff --` for the scoped files. Confirm no testimonial video fields/elements/playback logic remain, no Swiper wrapper translation is overridden, all five placeholders live only in `lib/content.ts`, and no surrounding sections changed.
