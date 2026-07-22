# Ahmad Anwer Portfolio Design Specification

## Product goal

Renew Ahmad Anwer's existing website as a single-page, light-mode personal portfolio that positions him clearly as a Shopify & WordPress Developer and converts visitors into WhatsApp conversations.

## Audience

The site must speak equally well to:

- Shopify brands seeking theme development, storefront redesign, CRO, or ongoing support.
- WordPress businesses seeking custom development, WooCommerce, performance, or maintenance.
- Agencies seeking a dependable white-label development partner.

## Design direction

The visual direction is a motion-led editorial developer portfolio. It should borrow the clarity, confidence, and conversion hierarchy of Designjoy and the personal identity, large typography, and interaction quality associated with Dennis Snellenberg without copying either site.

The experience must not resemble a generic SaaS landing page, AI-generated bento layout, dark portfolio template, or card-heavy agency website.

### Visual language

- Light mode only.
- Warm off-white background with near-black typography.
- Electric blue as the main accent, supported by restrained lime details.
- Oversized editorial display typography paired with a neutral sans-serif.
- Mostly square or lightly rounded surfaces; avoid excessive pill shapes and glassmorphism.
- Intentional asymmetry, whitespace, edge-to-edge imagery, subtle grain, and fine divider lines.

### Motion language

- Bold but usable animation intensity.
- Opening loader and hero text reveal.
- Background-removed portrait integrated into the hero composition.
- Pointer-responsive portrait and decorative elements on capable devices.
- Split-text and masked section reveals.
- Magnetic or directional CTA motion.
- Scroll-linked project image scaling and parallax.
- Custom cursor states for projects, videos, and WhatsApp links.
- Horizontal draggable testimonial rail.
- Reduced-motion mode must remove nonessential transforms and autoplay behavior.
- Mobile motion must be lighter and avoid expensive pointer effects.

## Information architecture

### 1. Header

- Ahmad Anwer wordmark.
- Anchor navigation: Work, Services, About, Testimonials.
- Primary WhatsApp CTA.
- Compact mobile menu.

### 2. Hero

- Full viewport composition.
- Eyebrow: Shopify & WordPress Developer.
- Primary message focused on building fast, scalable storefronts and websites that move businesses forward.
- Ahmad's transparent portrait integrated behind and between headline lines.
- Animated platform labels for Shopify and WordPress.
- Primary CTA: Message Ahmad on WhatsApp.
- Secondary CTA: View selected work.
- Availability indicator and trust statement.

### 3. Credibility marquee

- Continuous technology and service ticker.
- Shopify, Shopify Plus, WordPress, WooCommerce, Liquid, PHP, JavaScript, performance, CRO, agency support.

### 4. Selected work

- Exactly six projects.
- Large editorial project panels, not a small card grid.
- Alternating composition across panels.
- Each panel shows project number, title, platform, scope, short outcome, year, and image.
- Hover/pointer interaction reveals a View Project cursor state.
- Project links can initially be optional placeholders until confirmed.

### 5. Services

Three focused service groups:

1. Shopify Development
2. WordPress & WooCommerce
3. Agency Development Support

Each group should describe concrete work rather than vague capabilities.

### 6. Process

A compact four-step strip:

1. Understand
2. Build
3. Refine
4. Support

The section should feel operational and reassuring, not like a generic agency timeline.

### 7. UGC video testimonials

- Client video testimonials are a major proof section.
- Horizontal draggable reel using vertical or square clips.
- Videos stay muted until intentionally played.
- Active item expands slightly while adjacent items recede.
- Each item includes client name, company, project type, duration, and a concise quote/outcome.
- Provide poster-image fallback and accessible play controls.

### 8. About

- Large editorial statement about Ahmad's approach and reliability.
- Brief biography oriented around outcomes and collaboration.
- Second portrait/workspace media slot.
- Stats are content-driven and easy to replace.
- Technology ticker or capability list.

### 9. Final CTA and footer

- Large invitation to discuss a project.
- WhatsApp is the primary action.
- Email and LinkedIn may appear as secondary links.
- Footer includes local time and availability state if configured.

## Content model

All repeatable content must live in one typed data module so the site can be updated without editing section components.

Required content groups:

- Site identity and contact links.
- Six projects.
- Three service groups.
- Four process steps.
- Three to five video testimonials.
- Stats and technology labels.

## Asset contract

The first build must run with graceful placeholders. Final launch assets are replaced at these stable paths:

- `/public/images/ahmad-portrait.png`
- `/public/images/ahmad-about.jpg`
- `/public/projects/project-01.webp` through `/public/projects/project-06.webp`
- `/public/testimonials/client-01.mp4` through `/public/testimonials/client-05.mp4`
- `/public/testimonials/client-01.webp` through `/public/testimonials/client-05.webp`

Missing portraits must show an intentional typographic placeholder rather than a broken image. Missing videos must retain their poster and display a "Video coming soon" state.

## Technical architecture

- Next.js 16.2 App Router.
- React 19.2 and TypeScript.
- Motion for React for declarative animation, scroll transforms, gestures, and reduced-motion handling.
- Native CSS and CSS custom properties for layout and visual system; no component UI framework.
- Server-rendered page shell with isolated client components only where animation or interaction is needed.
- `next/image` for raster assets.
- One page route with semantic anchor sections.

## Accessibility

- WCAG-conscious contrast and visible focus states.
- Semantic headings in correct order.
- Keyboard-accessible menu, video controls, project links, and CTAs.
- `prefers-reduced-motion` support through Motion and CSS.
- Pointer-only effects must never hide information.
- Videos use captions when supplied and do not autoplay with sound.

## Performance

- Target Lighthouse mobile performance of 85+ after real media optimization.
- Avoid WebGL and unnecessary animation libraries.
- Lazy-load below-the-fold images and videos.
- Animate transform and opacity wherever possible.
- Use poster images and `preload="metadata"` for testimonial videos.
- Keep client components narrow and reusable.

## Responsive behavior

- Desktop: immersive typography, integrated portrait, pointer interactions, sticky project rhythm.
- Tablet: preserve editorial hierarchy with reduced parallax range.
- Mobile: portrait sits within hero flow, project panels become vertical, testimonial rail remains swipeable, custom cursor and magnetic behavior are disabled.

## Out of scope for the initial single-page build

- CMS integration.
- Separate project detail routes.
- Blog.
- Contact form or backend email service.
- Dark mode.
- Automatic testimonial transcription.
- Production analytics configuration.

## Acceptance criteria

- The site is a single Next.js page and builds successfully.
- Hero visibly integrates a portrait slot and prioritizes WhatsApp.
- Six project panels render from typed data.
- Client video testimonial rail renders from typed data and handles missing video files safely.
- The site has bold, coordinated motion without blocking navigation or reading.
- Reduced-motion and mobile fallbacks are present.
- Content and asset replacement paths are documented.
