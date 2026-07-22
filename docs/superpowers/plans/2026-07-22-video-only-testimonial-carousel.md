# Video-Only Testimonial Carousel Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the testimonial content cards with five accessible video-only cards in a looping, controlled native-scroll carousel with safe audible playback.

**Architecture:** Store only `{ id, video, label }` testimonial records. Keep five real cards in one native horizontal scroll viewport, maintain one `activeIndex`, route buttons/keyboard/pan gestures through one modular `navigate(direction)` function, and use Motion `onPanEnd` only as swipe intent detection without drag transforms.

**Tech Stack:** Next.js App Router, React 19, TypeScript, Motion, native CSS, Vitest, Testing Library.

## Global Constraints

- Exactly five real video elements and five play/pause controls; no clones or hidden duplicates.
- No posters, quotes, identity metadata, duration, autoplay, or individual video looping.
- No new carousel dependency and no transform-driven positioning.
- Playback with sound begins only from a direct play-button click.
- Only one testimonial video may play at a time.
- `scrollIntoView({ block: "nearest", inline: "center" })` is the initial scroll implementation; use viewport-scoped horizontal `scrollTo` only if browser testing proves vertical movement.
- Keep the existing testimonial section heading and introduction.

---

### Task 1: Lock the minimal testimonial data contract

**Files:**
- Modify: `tests/content.test.ts`
- Modify later: `lib/content.ts`

**Interfaces:**
- Produces: `TestimonialVideo` with `id`, `video`, and `label` only.

- [ ] **Step 1: Add failing data tests**

Assert exactly five testimonials, five unique IDs, exact paths `/testimonials/client-01.mp4` through `/testimonials/client-05.mp4`, exact accessibility labels, and absence of `poster`, `quote`, `name`, `company`, `project`, `projectType`, and `duration`.

- [ ] **Step 2: Run RED**

Run: `npm.cmd run test:run -- tests/content.test.ts`

Expected: FAIL because only four records exist and obsolete fields remain.

- [ ] **Step 3: Migrate the type and records**

Replace `Testimonial` with:

```ts
export type TestimonialVideo = {
  id: string;
  video: string;
  label: string;
};
```

Create five sequential records and satisfy `TestimonialVideo[]`.

- [ ] **Step 4: Run GREEN**

Run: `npm.cmd run test:run -- tests/content.test.ts`

Expected: PASS.

### Task 2: Lock video-only rendering and media behavior

**Files:**
- Create: `tests/testimonials.test.tsx`
- Modify later: `components/testimonials.tsx`

**Interfaces:**
- Consumes: five `TestimonialVideo` records.
- Produces: five video-only cards, dynamic play/pause state, and two navigation controls.

- [ ] **Step 1: Mock media methods safely**

Use spies for `HTMLMediaElement.prototype.play` and `pause`; configure `play` to resolve. Override individual `paused`, `muted`, and `volume` properties where interaction tests require deterministic state.

- [ ] **Step 2: Add failing rendering tests**

Assert five videos with exact `src`, `preload="metadata"`, `playsInline`, accessibility labels, and no `poster`, `autoplay`, or `loop`. Assert five dynamic Play buttons plus always-enabled Previous/Next buttons with exact labels. Assert no blockquote, fallback, duration, index, identity, or metadata elements.

- [ ] **Step 3: Add failing playback tests**

Verify direct Play sets `muted=false` and `volume=1`, awaits `play`, and changes the selected label to Pause. Starting another video calls pause on the previous video. Verify pause and ended events restore Play. Rejecting `play()` leaves Play visible.

- [ ] **Step 4: Run RED**

Run: `npm.cmd run test:run -- tests/testimonials.test.tsx`

Expected: FAIL because the existing component renders four poster-backed content cards and muted playback.

### Task 3: Lock modular navigation, keyboard guards, and pan intent

**Files:**
- Extend: `tests/testimonials.test.tsx`
- Modify later: `components/testimonials.tsx`

**Interfaces:**
- Produces: `navigate(direction: -1 | 1)` and `getSwipeDirection(offsetX, velocityX): -1 | 0 | 1`.

- [ ] **Step 1: Add failing button wrap tests**

Navigate Next four times to index 4, then once more and assert index 0 is current. Navigate Previous from index 0 and assert index 4. Verify both buttons remain enabled, active playback is paused, `play()` is not called, and the target card receives `scrollIntoView` with `block: "nearest"`, `inline: "center"`, and standard `behavior: "smooth"`.

- [ ] **Step 2: Add failing keyboard tests**

Focus within the carousel and verify ArrowRight/ArrowLeft use the same index progression. Dispatch ArrowRight from a video and verify the active index does not change. Cover `input`, `textarea`, and `select` guards through the exported keyboard predicate or direct handler behavior.

- [ ] **Step 3: Add failing pan-direction tests**

Verify offsets at or beyond ±60 and velocities at or beyond ±500 return the correct direction; sub-threshold movement returns 0. Verify the rail has no drag prop or persistent transform style and that a completed qualifying pan reaches the same next/previous index as buttons without calling `play()`.

- [ ] **Step 4: Add reduced-motion scroll test**

Mock `useReducedMotion()` as true and verify navigation uses `behavior: "auto"` with unchanged `block` and `inline` values.

- [ ] **Step 5: Run RED**

Run: `npm.cmd run test:run -- tests/testimonials.test.tsx`

Expected: FAIL because shared looping navigation, controls, pan detection, and keyboard behavior do not yet exist.

### Task 4: Implement the component minimally

**Files:**
- Modify: `components/testimonials.tsx`
- Reuse: `components/icons.tsx`
- Test: `tests/testimonials.test.tsx`

**Interfaces:**
- Consumes: `siteContent.testimonials`, `PlayIcon`, `PauseIcon`, `ArrowDownIcon`, and `useReducedMotion()`.
- Produces: five video cards and controlled navigation.

- [ ] **Step 1: Replace state and references**

Use `videoRefs`, `cardRefs`, `playingId`, and `activeIndex`. Remove failed-poster state.

- [ ] **Step 2: Implement media synchronization**

Create `pauseAllVideos(exceptId?)`, `toggleVideo(id)`, and `onPlay/onPause/onEnded` handlers that satisfy the playback contract without autoplay.

- [ ] **Step 3: Implement shared navigation**

Create `navigate(direction)` with modular arithmetic, pause/clear behavior, index update, and card `scrollIntoView` using reduced-motion behavior. Do not call `window.scrollTo` or `play()`.

- [ ] **Step 4: Implement keyboard and pan handling**

Guard native media/form targets. Export a pure swipe-direction helper using thresholds 60 and 500. Attach `onPanEnd` to the rail without `drag`, transform animation, or constraints; call `navigate()` only for nonzero intent.

- [ ] **Step 5: Replace card markup**

Render only article, video, and play/pause button for each record. Add the compact Previous/Next button row beneath the viewport and reuse rotated `ArrowDownIcon` artwork.

- [ ] **Step 6: Run GREEN**

Run: `npm.cmd run test:run -- tests/testimonials.test.tsx tests/content.test.ts`

Expected: PASS.

### Task 5: Remove obsolete testimonial CSS and style the new carousel

**Files:**
- Modify: `app/globals.css:1139-1303`
- Modify: `app/globals.css:1866-1873`
- Test: `tests/testimonial-styles.test.ts`

**Interfaces:**
- Consumes: new testimonial class names.
- Produces: responsive video-only cards and compact accessible controls.

- [ ] **Step 1: Add failing CSS contract tests**

Assert obsolete `.testimonial-card__fallback`, content, duration, index, blockquote, gradient, and metadata rules are absent. Assert card widths support desktop/tablet/mobile partial-card layouts, video fills its rounded frame, play and navigation controls have minimum 44px dimensions, and rail CSS contains no transform positioning.

- [ ] **Step 2: Run RED**

Run: `npm.cmd run test:run -- tests/testimonial-styles.test.ts`

Expected: FAIL against the existing quote-card CSS.

- [ ] **Step 3: Implement minimal styles**

Retain viewport overflow, snap behavior, and rail flex layout. Style `.testimonial-video-card`, its video, lime control, active state, and `.testimonials__controls`. Remove every obsolete content/poster/identity rule and mobile blockquote override. Keep responsive widths approximately 3–4 desktop, 2–3 tablet, and one-plus-cue mobile.

- [ ] **Step 4: Run GREEN**

Run: `npm.cmd run test:run -- tests/testimonial-styles.test.ts tests/testimonials.test.tsx`

Expected: PASS.

### Task 6: Verify and review

**Files:**
- Verify: `lib/content.ts`
- Verify: `components/testimonials.tsx`
- Verify: `app/globals.css`

- [ ] **Step 1: Run all automated verification**

```powershell
npm.cmd run test:run
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run build
```

Expected: every command exits with code 0.

- [ ] **Step 2: Review 1440, 1280, 1024, and 768 pixels**

Verify five reachable cards, modular wrapping, no persistent rail transform, horizontal-only navigation, stable heading/document position, audible direct playback, one active video, and compact controls.

- [ ] **Step 3: Review 430, 390, and 360 pixels**

Verify one-card-plus-cue sizing, swipe thresholds, horizontal-only scrolling, no page overflow, 44px controls, no poster/metadata, and reduced-motion functionality.

- [ ] **Step 4: Handle scroll fallback only with evidence**

If browser review shows vertical document movement from `scrollIntoView`, replace it with viewport-scoped `scrollTo({ left, behavior })` using horizontal geometry only and add a regression test proving `window.scrollTo` is never called.

- [ ] **Step 5: Report unavailable browser review honestly**

If no browser backend is connected, leave visual review unclaimed and report the limitation explicitly.
