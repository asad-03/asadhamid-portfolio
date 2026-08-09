# Asad Hamid Portfolio

A light-mode, motion-led, single-page portfolio for a Shopify & WordPress developer. Built with Next.js App Router, React, TypeScript, Motion, and native CSS.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Verification

```bash
npm run test:run
npm run typecheck
npm run lint
npm run build
```

## Update the content

All project, service, testimonial, statistic, and contact content lives in:

```text
lib/content.ts
```

Before launch, confirm the remaining project details, statistics, testimonial content, and media with verified information. Ahmad's WhatsApp number, email address, and LinkedIn profile are supplied and verified in this file.

## Replace the portrait

Add Ahmad's transparent, background-removed portrait here:

```text
public/images/ahmad-portrait.png
```

Recommended: PNG or WebP with transparency, at least 1600px tall, subject centered with headroom, compressed below 800KB where possible.

Add the secondary about/workspace image here:

```text
public/images/ahmad-about.jpg
```

Recommended: portrait orientation, minimum 1400 × 1800px.

The site automatically shows an intentional placeholder if either image is missing.

## Replace the six project screenshots

```text
public/projects/project-01.webp
public/projects/project-02.webp
public/projects/project-03.webp
public/projects/project-04.webp
public/projects/project-05.webp
public/projects/project-06.webp
```

Recommended: 1600 × 1000px WebP, top-of-page browser screenshot, under 450KB each where practical.

## Add client UGC video testimonials

Videos:

```text
public/testimonials/client-01.mp4
public/testimonials/client-02.mp4
public/testimonials/client-03.mp4
public/testimonials/client-04.mp4
```

Posters:

```text
public/testimonials/client-01.webp
public/testimonials/client-02.webp
public/testimonials/client-03.webp
public/testimonials/client-04.webp
```

Recommended encoding: H.264 MP4, 1080 × 1350 or 1080 × 1440, AAC audio, web-optimized, and ideally below 12MB per clip. Add caption tracks before launch when transcripts are available.

Missing video files fail safely and display a `Coming soon` state.

## Contact CTAs

Edit these values in `lib/content.ts`:

```ts
phoneDisplay: "+92 334 4029197",
whatsappPhone: "923344029197",
whatsappMessage: "Hi Asad, I’d like to discuss a project with you.",
```

Use the full international number without a leading `+`.

## Production content audit

Supplied and verified:

- Phone / WhatsApp: `+92 334 4029197` (`923344029197` for WhatsApp URLs)
- Email: `asadhamid3@gmail.com`
- LinkedIn: `https://www.linkedin.com/in/asad-hamid/`

The following items still require confirmation before launch:

- Supply the approved transparent hero portrait at `public/images/ahmad-portrait.png`.
- Supply the approved about portrait or workspace image at `public/images/ahmad-about.jpg`.
- Confirm that `public/projects/project-01.webp` through `project-06.webp` are final high-resolution screenshots matched to the correct records.
- Add only verified internal case-study routes or external live-project URLs. Every project with an `href` must also set `linkType` to `"internal"` or `"external"`.
- Confirm each existing project year, summary, and factual scope item against Ahmad's original project records.
- Confirm the existing `100+ Projects supported`, `5+ Years building`, `3 Client types served`, and `1:1 Direct collaboration` statistics.
- Supply `client-01.mp4` through `client-04.mp4` and confirm each video matches its poster, client name, company, wording, project type, and duration.
- Add caption tracks or transcripts when approved testimonial transcripts are available.

Unsupported outcome claims have been removed. Add a project `result` only when Ahmad supplies evidence and approves the exact label and value; projects without verified results intentionally render no metrics area.

## Deploy to Vercel

1. Push this folder to GitHub.
2. Import the repository in Vercel.
3. Keep the framework preset as Next.js.
4. Deploy with the default build command: `npm run build`.
5. Connect `ahmadanwer.com` after verifying the production build.

## Design notes

- Custom cursor and pointer parallax only run on fine-pointer devices.
- `prefers-reduced-motion` disables nonessential animation.
- Mobile uses a lighter animation system and native testimonial swiping.
- Content is visible without hover and all navigation remains keyboard accessible.
