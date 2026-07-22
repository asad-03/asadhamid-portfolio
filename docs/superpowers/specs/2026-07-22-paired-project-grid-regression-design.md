# Paired Project Grid Regression Design

## Objective

Restore the Selected Work paired grid after the divider cleanup caused Projects 2 and 3 to collapse, and improve the readability of project scope items without changing the approved portfolio composition.

## Root Cause

`.projects__pairs::before` is generated inside a CSS Grid container and therefore participates as a grid item. It spans both columns in grid row 2 while paired cards also receive explicit `grid-row` assignments. This combination interferes with natural grid auto-placement and causes the paired cards to occupy unintended narrow grid tracks and overlap.

The correction removes the generated grid item and every paired-card `grid-row` assignment. The four project cards will return to natural two-column auto-placement.

## Paired Grid Contract

The existing component markup remains unchanged. `.projects__pairs` continues to contain exactly four direct `.project-card` children in this order:

1. Amanda Jean NYC
2. INCRELEX
3. Otto Tiles & Design
4. Aldan American

At widths above the existing single-column breakpoint, the container uses:

```css
.projects__pairs {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
}

.project-card {
  min-width: 0;
  width: 100%;
}
```

Natural grid auto-placement produces:

- Amanda Jean NYC: row 1, column 1
- INCRELEX: row 1, column 2
- Otto Tiles & Design: row 2, column 1
- Aldan American: row 2, column 2

No pseudo-element, DOM divider, absolute divider, explicit grid row, fixed card width, or negative margin will control placement.

## Paired-Row Divider

The only divider inside the paired grid is applied to the two second-row cards:

```css
.projects__pairs > .project-card:nth-child(n + 3) {
  border-top: 1px solid var(--line);
  padding-top: clamp(2rem, 3vw, 3rem);
}
```

The matching borders create a restrained two-segment horizontal boundary separated only by the existing column gap. Because each border belongs to its second-row card, its position follows the actual first-row height and remains correct when Projects 2 and 3 have different content heights.

At the existing single-column breakpoint, the second-row border and padding are removed. All four cards use the existing vertical grid gap for separation, with no generated or crossing divider.

## Scope Tags

The component continues to render scope data as semantic `<ul>` and `<li>` content. No markup or project data changes are required.

The list becomes a compact wrapping tag group:

```css
.project-meta__scope {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
}

.project-meta__scope li {
  display: inline-flex;
  min-height: 30px;
  max-width: 100%;
  align-items: center;
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 0.35rem 0.7rem;
  background: rgba(255, 255, 255, 0.42);
  color: var(--ink);
  font-size: var(--font-small);
  font-weight: 600;
  line-height: 1.1;
  overflow-wrap: anywhere;
  white-space: normal;
}
```

These tags are non-interactive and visually subordinate to the dark platform badge. They use normal title case, a low-contrast surface, and natural wrapping. They do not receive hover, focus, cursor, button, or link behavior.

## Preserved Behavior

The following remain unchanged:

- Approved 1 + 2 + 2 + 1 structure
- Opening and closing featured compositions
- Project order, data, screenshots, URLs, and platform values
- Typography tokens and sizes
- Color palette and accent backgrounds
- Hover and scroll animation system
- External-link security and accessible link names
- Browser-frame styling
- `.project-media__browser { aspect-ratio: 1920 / 1080; }`
- Screenshot `object-fit: cover` and `object-position: top center`

## Test Strategy

Rendering tests will verify:

- `.projects__pairs` contains exactly four direct `.project-card` children.
- The paired container has no rendered divider element.
- Amanda Jean NYC, INCRELEX, Otto Tiles & Design, and Aldan American each render once as separate sibling cards.
- Every project renders exactly three semantic scope `<li>` items.
- Scope items are not anchors or buttons.

CSS contract tests will verify:

- `.projects__pairs::before` and `.projects__pairs::after` do not exist.
- No paired-card selector contains `grid-row`.
- `.project-card` retains `min-width: 0` and `width: 100%`.
- Only paired cards 3 and 4 receive the desktop top border and padding.
- The single-column media query removes their border and padding.
- The 1920 / 1080 project-media ratio remains unchanged.
- Scope tags retain their semantic, wrapping, low-contrast visual contract.

## Responsive Review

Review the portfolio at 1440, 1280, 1024, 768, 430, 390, and 360 pixels.

At 1440, 1280, and 1024 pixels, verify equal two-column tracks, natural 2 + 2 placement, the divider only above Projects 4 and 5, readable tags, and no overlap or overflow.

At 768, 430, 390, and 360 pixels, verify one card per row, no second-row borders or padding, full-width 16:9 media, naturally wrapping tags, and no horizontal overflow.

## Verification

Run:

```powershell
npm.cmd run test:run
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run build
```

Every available command must exit successfully before completion is reported. If the browser backend is unavailable, report the responsive visual-review limitation explicitly rather than claiming those viewport checks passed.
