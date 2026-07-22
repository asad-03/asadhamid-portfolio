# First-Person Hero and Copy Refinement Design

## Scope

Reduce only the shared hero display scale and convert owner-perspective third-person copy to Ahmad's first-person voice. Replace the testimonial section's visible UGC wording while preserving its five-video carousel and every interaction.

## Typography

- Root `--font-hero`: `clamp(2.25rem, 4.25vw, 4rem)`.
- Tablet override: `clamp(2.25rem, 5.5vw, 2.875rem)`.
- Mobile override: `clamp(1.875rem, 9vw, 2.5rem)`.
- Preserve the existing heading markup, wording, `0.94` desktop line-height, masks, animation, and portrait layering.

## Copy

- About kicker: `About me`.
- About biography: `I work directly with founders, internal teams, and agencies to turn designs and business requirements into reliable Shopify and WordPress experiences. My approach is practical, detail-oriented, and focused on what happens after launch—not only how the first screen looks.`
- Testimonial kicker: `Client video feedback`.
- Testimonial heading: `Real clients.` / `In their own words.`
- Testimonial support: `Short video feedback from clients I have worked with across Shopify, WordPress, and agency development projects.`

Identity, metadata, alt text, WhatsApp CTA wording, and the prefilled WhatsApp message retain Ahmad's name. Project copy, services, process, carousel behavior, layout, and animations remain unchanged.

## Verification

Use focused CSS/content/rendering regression tests, the complete automated suite, TypeScript, ESLint, production build, and attempted browser checks at 1440, 1280, 1024, 768, 430, 390, and 360 pixels.
