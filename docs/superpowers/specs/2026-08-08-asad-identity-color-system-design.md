# Asad Identity and Color System Design

## Scope

Phase 1 changes only live identity naming, runtime initials, internal owner-prefixed event contracts, and portfolio UI colors. It preserves layout, typography, project records and their accent data, contact details, portraits, media assets, testimonial content, SEO domain strategy, motion ownership, animation timing, responsive behavior, and Git state.

## Identity

- The live owner name becomes `Asad Hamid`.
- The header and loader runtime marks become `AH`.
- The static `app/icon.png` remains unchanged and is reported as a later asset task.
- Visible and accessible owner labels use Asad Hamid, including header home labeling, hero/About alt text, contact CTAs, and metadata name/site name fields.
- The existing WhatsApp phone, email, LinkedIn URL, role, biography, project history, and other unsupplied facts remain unchanged. The WhatsApp greeting changes only `Hi Ahmad` to `Hi Asad`.

## Internal contracts

- `ahmad:hero-ready` becomes `asad:hero-ready` across its constant, page-loader producer, hero-motion consumer, and literal test events.
- `ahmad:cursor-refresh` becomes `asad:cursor-refresh` across the shared constant, testimonial producer, cursor consumer, and tests.
- The obsolete `ahmad-portfolio-intro-seen` value remains only in the regression test that proves legacy storage never gates the loader. Its test wording describes it as a historical legacy key.

## Color architecture

The root palette uses semantic tokens:

```css
:root {
  --brand: #7a1f3d;
  --brand-dark: #5e1730;
  --paper: #f5f0e8;
  --ink: #171412;
}
```

Supporting neutral tokens use warm cream and burgundy/ink-derived values. The live UI removes `--blue`, `--blue-deep`, and `--lime`. `.button--blue` becomes `.button--brand`; `.section--blue` becomes `.section--brand`.

Brand-blue UI surfaces, accents, links, rules, buttons, cursor treatments, About, Process, navigation states, and focus indicators migrate to burgundy/cream. Existing project record `accent` values remain untouched because project content is out of scope.

## Section treatment

- About keeps its compact editorial layout and becomes burgundy with cream typography, cream-tinted rules, a dark-burgundy portrait frame, and a cream/dark-burgundy collaboration badge.
- Process keeps its four number-led stages and changes only its accent color to burgundy.
- Cursor modes, labels, dimensions, blend behavior, and motion remain intact; default and active cursor colors use the semantic palette.
- CTAs retain magnetic behavior and layout. Brand CTA backgrounds use burgundy, hover uses dark burgundy, and dark-section interactive treatments use cream/burgundy.
- Focus-visible remains a high-contrast three-pixel outline using the semantic brand color on light surfaces, with suitable cream treatment on dark/brand surfaces.

## Contrast

The primary required pairings are burgundy `#7a1f3d` on cream `#f5f0e8`, cream on burgundy, cream on dark burgundy `#5e1730`, and ink `#171412` on cream. Direct low-opacity overlays are derived from the cream or ink families rather than unrelated blue, green, teal, or gray hues.

## Testing

Tests must fail against the pre-rebrand runtime before implementation. They cover Asad Hamid identity, `AH` runtime marks, Asad-prefixed events, absence of live “Message Ahmad” copy, semantic root tokens, removal of legacy brand tokens/classes from the live UI, and preservation of loader/motion behavior. Existing structural and animation tests remain enabled.

## Out of scope

No images, project records, testimonial records/media, contact addresses/numbers, biography, production domain, Open Graph image, layout, animation, motion ownership, or Git metadata changes are included.
