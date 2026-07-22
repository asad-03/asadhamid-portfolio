# Video-Only Testimonial Carousel Design

## Objective

Convert the existing four-card testimonial rail into a controlled native-scroll carousel containing exactly five real testimonial videos. Cards contain only video and a custom play/pause control. Navigation loops through modular index arithmetic and never duplicates slides or starts playback.

## Verified Assets and Dependencies

The five source videos exist at:

- `/testimonials/client-01.mp4`
- `/testimonials/client-02.mp4`
- `/testimonials/client-03.mp4`
- `/testimonials/client-04.mp4`
- `/testimonials/client-05.mp4`

Poster files also exist for the first four videos but will not be referenced. The project has Motion but no carousel library. No dependency will be added.

## Data Contract

Replace the current testimonial type with:

```ts
export type TestimonialVideo = {
  id: string;
  video: string;
  label: string;
};
```

`siteContent.testimonials` contains exactly five records with unique IDs, sequential MP4 paths, and accessibility-only labels `Client testimonial video 1` through `Client testimonial video 5`.

Remove `poster`, `quote`, `name`, `company`, `projectType`, `project`, `duration`, and every other identity, metadata, outcome, or visual-placeholder field.

## Component Structure

Keep the existing testimonial section introduction. Replace each old testimonial card with:

```tsx
<motion.article className="testimonial-video-card">
  <video
    src={testimonial.video}
    preload="metadata"
    playsInline
    aria-label={testimonial.label}
  />
  <button
    type="button"
    className="testimonial-video-card__control"
    aria-label={`${isPlaying ? "Pause" : "Play"} ${testimonial.label}`}
  >
    {isPlaying ? <PauseIcon /> : <PlayIcon />}
  </button>
</motion.article>
```

Do not render `<source>`, `poster`, `autoPlay`, `loop`, fallback portraits, gradients, quote text, client identity, duration, index badges, or metadata containers.

The rail renders five articles, five video elements, and five play/pause buttons—no clones or hidden duplicates.

## Playback State

Maintain:

- `videoRefs`: five video element references keyed by testimonial ID.
- `cardRefs`: five real card references indexed from 0 through 4.
- `playingId: string | null`.
- `activeIndex: number`, initialized to 0.

`toggleVideo(id)` is called only by a play/pause button click.

When playing a paused video:

1. Pause the other four videos.
2. Clear the prior `playingId`.
3. Set the selected video’s `muted` property to `false`.
4. Set its `volume` property to `1`.
5. Await `video.play()` inside `try/catch`.
6. Set `playingId` only after the promise resolves.
7. Leave `playingId` null when playback rejects.

When pausing the selected video, call `pause()` and clear `playingId`.

`onPlay` pauses every other video and sets the selected ID. `onPause` clears state only if that video is current. `onEnded` clears state. This prevents overlapping audio even when playback changes through browser behavior.

No initial effect, viewport entry, navigation action, card-index change, drag action, or ended event calls `play()`.

## Controlled Navigation

Use one `navigate(direction: -1 | 1)` function for Previous, Next, ArrowLeft, ArrowRight, and completed drag gestures.

`navigate()`:

1. Pauses all five videos.
2. Clears `playingId`.
3. Calculates the wrapped target using `(current + direction + length) % length`.
4. Updates `activeIndex`.
5. Calls `cardRefs.current[targetIndex]?.scrollIntoView()` with:

```ts
{
  behavior: reduceMotion ? "auto" : "smooth",
  block: "nearest",
  inline: "center",
}
```

It never calls `play()`.

Next from index 4 wraps to 0. Previous from index 0 wraps to 4. Both buttons remain enabled.

## Previous and Next Controls

Place a compact control row beneath the viewport. Buttons use exact labels:

- `Previous testimonial video`
- `Next testimonial video`

Both are at least 44 × 44 pixels, visually secondary, always enabled, keyboard accessible, and reuse the existing arrow icon language through rotated existing arrow artwork. No pagination or large visible labels are added.

## Keyboard Navigation

Attach one keydown handler to the carousel interaction region containing the rail and navigation controls.

- `ArrowRight` calls `navigate(1)`.
- `ArrowLeft` calls `navigate(-1)`.
- Other keys are ignored.
- Arrow keys are not intercepted when the target is inside `video`, `input`, `textarea`, or `select`.

The handler calls `preventDefault()` only when it performs carousel navigation.

## Swipe and Drag

Use Motion `onPanEnd` as direction detection only. Do not enable Motion `drag` or apply persistent translation to the native-scroll rail.

On pan completion, call the shared `navigate()` only when horizontal offset reaches 60 pixels or horizontal velocity reaches 500 pixels per second. A leftward swipe navigates forward; a rightward swipe navigates backward. Minor pointer movement performs no navigation.

Pan completion never calculates or sets a separate index, never starts playback, and leaves no `transform: translateX(...)` on the rail. Native horizontal scroll remains the only visual-position source.

## Scroll Isolation

Use card `scrollIntoView()` with `block: "nearest"` and `inline: "center"` initially. Browser review must confirm that navigation moves only the testimonial viewport horizontally and never shifts the document or section heading vertically.

If supported-browser testing proves that `scrollIntoView()` moves the document vertically, replace it with viewport-scoped `scrollTo()` based only on card and viewport horizontal geometry. Never call `window.scrollTo()` and never calculate a vertical target.

## Layout and CSS

Preserve horizontal scrolling and scroll snapping. Use responsive card widths that show approximately:

- Three to four cards on large desktop.
- Two to three cards on tablet.
- One full card or one card with a partial-next cue on mobile.

Keep the approved rounded video frame and lime play/pause control. The control remains consistently positioned and at least 44 × 44 pixels.

Remove CSS used only for:

- Poster gradients and overlays.
- Silhouette fallbacks.
- Client initials.
- Duration and card-index labels.
- Quote typography.
- Client/company/project metadata.
- Metadata dividers and text spacing.

Keep or add CSS only for the section viewport, native-scroll rail, video-only card, video frame, active state, play/pause control, compact carousel controls, swipe cursor, responsive widths, and focus-visible states.

## Reduced Motion

Reduced motion disables card scaling and uses immediate `scrollIntoView` behavior. It does not remove drag-independent navigation, buttons, keyboard handling, or playback controls.

## Accessibility

- All five videos have accessibility-only labels.
- All five play/pause buttons have unique dynamic accessible labels.
- Previous and Next labels match the approved wording exactly.
- No cloned videos or duplicate controls exist.
- No audible autoplay occurs.
- Video errors are not replaced by fabricated poster or client content.
- No caption tracks are added until matching files or transcripts are supplied.
- Play/Pause icons make state visible without relying on color.

## Tests

Data tests verify exactly five unique records, sequential MP4 paths, and absence of `poster`, `quote`, `name`, `company`, `project`, `projectType`, and `duration`.

Rendering tests verify five videos, five play/pause controls, no posters, no old visible content, no cloned elements, and accessible Previous/Next controls that remain enabled.

Media tests mock `HTMLMediaElement.play`, `pause`, `paused`, `muted`, and `volume` as required. They verify audible user-triggered play, single-active behavior, successful and rejected playback, pause/ended synchronization, and no playback during navigation.

Navigation tests verify both modular wrap directions, shared active-index changes through buttons and drag, keyboard navigation, video-target keyboard guards, active-video pausing, and immediate reduced-motion scrolling.

## Responsive Review

Review 1440, 1280, 1024, 768, 430, 390, and 360 pixels for five reachable videos, both wrap directions, video-only cards, direct first frames, audible user-triggered playback, single-active audio, dynamic controls, mobile swipe, 44px targets, reduced-motion usability, and no horizontal page overflow.

If the browser backend is unavailable, report the visual-review limitation rather than claiming those checks passed. Blank initial frames require source-video re-encoding and must not be concealed with posters.

## Verification

Run:

```powershell
npm.cmd run test:run
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run build
```

Every available command must exit successfully before completion is reported.
