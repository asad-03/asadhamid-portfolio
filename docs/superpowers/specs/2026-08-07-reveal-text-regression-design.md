# RevealText Regression Investigation Design

## Scope

Restore the approved RevealText heading entrance without redesigning the component. Reproduce the failure, gather temporary diagnostics from the Services heading only, add a focused regression test before the final fix, and change only the confirmed cause. Treat the testimonial GSAP `scale` warning, project-image LCP warnings, and font preload warnings as separate investigations.

## RevealText Contract

Capable motion initializes `.reveal-text__word` elements with `yPercent: 125`, `rotateX: -8`, and hidden opacity only after GSAP is available. The paused tween resolves to visible text over about 0.65 seconds with 0.045 stagger and `power4.out`. Inline word masks clip each word while literal spaces remain outside animated spans.

Geometry has three outcomes: a heading already above the viewport stays statically visible; a heading currently within the 85% trigger line plays immediately; a heading below that line creates one once-only ScrollTrigger. Reduced motion stays static and cleanup kills owned trigger/tween/context state.

## Evidence and Fix Strategy

Temporarily instrument the Services RevealText instance only. Capture its text, rectangle top, viewport height, trigger start/end/progress, tween progress, computed opacity/transform/font family, and initialization/onEnter/start/complete/cleanup lifecycle. Run once, identify the failing branch or ownership conflict, then remove every diagnostic.

The regression test must fail for the confirmed bug and exercise real component behavior at the hook boundary: capable initialization applies the entrance state, a below-threshold heading owns a paused tween and ScrollTrigger, reduced motion remains static, and unmount cleanup runs. The production change is the smallest change that makes this test pass.

## Independent Warning Investigations

Trace the exact GSAP warning source. If `quickTo(..., "scale")` is confirmed to use the unsupported compound-property `resetTo` path, replace only that testimonial-media controller with compatible `scaleX` and `scaleY` ownership. Do not globally change transform handling.

Verify that Bricolage Grotesque and Manrope variables are mounted, `document.fonts.ready` participates in LayoutReadiness, and the general ScrollTrigger refresh occurs after fonts and window layout resources settle. Do not add per-hook refreshes without evidence.

Investigate why project-03.webp and project-06.webp became LCP candidates during the dev session. Do not add `priority` or eager loading unless an image is genuinely above the fold on initial load. Map emitted font preload assets to their Next Font instances and retain preload when immediately consumed.

## Verification

Exercise desktop load, hard refresh, first-session loader, loader-skipped reload, fast scrolling, resize across 1100px, and reduced motion. Check Hero, Services, Process, Testimonials, About, Projects 1 and 6, and final CTA typography. Finish with lint, typecheck, full tests, and production build, then stop for manual review.
