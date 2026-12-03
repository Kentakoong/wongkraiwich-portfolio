# Design system

A quiet, Apple-like system: white (or black) canvas, flat tiles in two tones, one blue, real product imagery, and typography doing most of the work. Three touches give it life: a floating liquid-glass nav, headings that reveal letter by letter, and faint column lines behind the page. Tokens live in [`src/app/globals.css`](src/app/globals.css).

Minimal is not the same as empty. Every section has to show something real: the product, a number, the code. The restraint is in how many things compete for attention, not in how much there is to look at.

## Principles

1. **Show the thing.** Device screenshots, live code, real numbers. No gradients, glass, particles or glow standing in for content.
2. **One accent.** Blue means "you can act here". Nothing else is blue.
3. **Hierarchy through type, not boxes.** Size, weight and gray level separate ideas. Borders are hairlines and rare.
4. **Generous space.** Sections breathe (80 to 112px vertical). Content never wider than 980px.
5. **Motion with intent.** Headings reveal once, buttons answer the pointer, glass springs. Nothing loops except the equalizer, and everything stops under reduced motion.
6. **Contrast of scale.** Text sections sit in a 980px column, tiles break out to 1440px. Huge headlines sit next to small, quiet captions.

## Color

| Token                 | Light                 | Dark                 | Use                                                                                                                                                                          |
| --------------------- | --------------------- | -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `background`          | `#ffffff`             | `#000000`            | Page canvas                                                                                                                                                                  |
| `surface`             | `#f5f5f7`             | `#161617`            | Tiles, alternating sections, footer                                                                                                                                          |
| `surface-raised`      | `#ffffff`             | `#1d1d1f`            | Cards placed on a `surface` section, code blocks in tiles                                                                                                                    |
| `foreground`          | `#1d1d1f`             | `#f5f5f7`            | Headings, primary text                                                                                                                                                       |
| `muted-foreground`    | `#515154`             | `#a1a1a6`            | Body copy under headings, descriptions                                                                                                                                       |
| `tertiary-foreground` | `#6e6e73`             | `#86868b`            | Eyebrows, captions, metadata, tags                                                                                                                                           |
| `separator`           | `#d2d2d7`             | `#424245`            | Hairlines only                                                                                                                                                               |
| `accent-blue`         | `#0071e3`             | `#0071e3`            | Filled buttons                                                                                                                                                               |
| `link`                | `#0066cc`             | `#2997ff`            | Text links, "current" state                                                                                                                                                  |
| `material`            | white 72%             | `#161617` 72%        | Now-playing pill, always with `backdrop-blur-xl`                                                                                                                             |
| `glass-*`             | near-clear white      | near-clear graphite  | Liquid glass: tint, rim highlights, glow, glare, shadow. See Liquid glass below                                                                                              |
| `syntax-*`            | Xcode Default (Light) | Xcode Default (Dark) | Code snippets only: keyword, string, number, type, function, property, punctuation. Use the `Tok` component (`src/components/code/Tok.tsx`); a `dark` tile gets the dark set |
| `quiet`               | `#86868b`             | `#6e6e73`            | Second half of a two-tone headline. Large text only                                                                                                                          |

Rules: every gray here passes WCAG AA (4.5:1) on both `background` and `surface`, so captions stay readable. Apple's own `#86868b` footnote gray is only used in dark mode, where it passes. Status colours (green, amber) are not used; state is written in words ("Archived").

## Typography

System stack (SF Pro on Apple devices, Geist elsewhere). Use the semantic utilities, not raw `text-*` sizes, on anything that is a heading.

| Utility         | Size               | Line height | Tracking | Weight | Use                              |
| --------------- | ------------------ | ----------- | -------- | ------ | -------------------------------- |
| `text-display`  | 44 to 88px (fluid) | 1.02        | -0.022em | 600    | One per page, the `h1`           |
| `text-headline` | 32 to 56px (fluid) | 1.07        | -0.012em | 600    | Section titles                   |
| `text-title`    | 28 to 40px         | 1.1         | -0.005em | 600    | Product tile titles              |
| `text-numeral`  | 44 to 72px         | 1           | -0.03em  | 600    | Big numbers, tabular figures     |
| `text-subtitle` | 21px               | 1.38        | 0.011em  | 600    | Card and list item titles        |
| `text-lead`     | 19 to 24px         | 1.42        | 0.009em  | 400    | Intro paragraph under a headline |
| `text-body`     | 17px               | 1.47        | -0.022em | 400    | Default body                     |
| `text-callout`  | 15px               | 1.43        | -0.016em | 400    | Card copy, buttons, metadata     |
| `text-caption`  | 12px               | 1.33        | -0.01em  | 400    | Tags, footnotes, durations       |
| `eyebrow`       | 15px               |             |          | 600    | Gray label above a heading       |

**Two-tone headlines** are the system's signature. A short statement in `foreground`, then a longer clause in `text-quiet`: "Frontend work. <quiet>Open source that keeps frontends typed.</quiet>" Use them for page titles and section headings, never for body copy. Both halves end with a period. Copy avoids em dashes and semicolons.

## Space and layout

- 4px base grid. Common steps: 8, 12, 20, 28, 40, 64.
- `section` utility: `max-w-[980px]`, 20px side gutter, `py-20 md:py-28`.
- Tile padding: 28px (`p-7`), 40px on feature tiles at `md`.
- Grid gap between tiles: 20px (`gap-5`).
- `tiles` utility: a 1440px grid with 12px gutters, two columns from `md`. A wide tile spans both.

## Shape

| Token             | Value | Use                                |
| ----------------- | ----- | ---------------------------------- |
| `rounded-sm`      | 8px   | Small controls                     |
| `rounded-md`      | 12px  | Code blocks, inputs                |
| `rounded-lg`      | 18px  | Default card                       |
| `rounded-2xl`     | 28px  | Tiles (`tile` utility)             |
| `rounded-full`    |       | Buttons, chips, segmented controls |
| `rounded-[22.5%]` |       | App icons (squircle approximation) |

Elevation: none. Tiles are flat colour. The only shadow in the system is the 1px lift on the selected segment of a segmented control.

## Components

- **Global nav.** A floating liquid-glass capsule, 48px tall, 12px from the top, as wide as the 980px text column (940px inside its gutters) and full width (12px inset) on phones. Name left, links centred, icons right. Full name on `sm` and up, first name on phones. A glass droplet springs to the hovered or focused link and rests on the current page. The header keeps a 64px spacer so page layout does not shift.
- **Primary button** (`btn-primary`). Blue pill, white 15px text, min height 44px. One per view. On hover it lifts 1px into a soft blue glow, a sheen sweeps across, and a trailing `ChevronRight` slides in (put the icon last inside the link). Springs to 96% on press.
- **Secondary button** (`btn-secondary`). Blue outline pill; the fill sweeps in from the left on hover. Use sparingly.
- **Text link** (`link`). Blue text with a trailing `ChevronRight` (16px), underline on hover, and the chevron nudges 3px forward. This is the default call to action.
- **Product tile.** Flat `surface`, 28px radius, at least 544px tall. Centered eyebrow, title, one line, text links, then the product below, cropped by the tile's bottom edge (phones show their top half, the Mac shows its screen). Alternate light and dark tiles. A dark tile is just `className="dark"` on the tile: the tokens flip inside it, in both themes.
- **typeforge tile** (`ForgeScene`). Spec card (OpenAPI mark) wired to a types card (TypeScript mark), and the typeforge gopher leaning in from the tile's right edge (adds no height). The cards step left when the tile is too narrow, so the mascot always has a gutter; touch screens show it leaning in. Hovering the tile eases it in (1.1s ease-out, no overshoot, no shaking), floats a few type tokens and runs a dot down the wire. The one playful tile; keep the rest still.
- **Disclosure row** (Work page). A native `<details>`: icon, name, tagline, meta and year when closed, a `+` that turns into `×` when open, full description and links inside.
- **Now playing.** A frosted pill in the bottom corner with album art, track, artist and three equalizer bars. Links to the song. Only renders when the API returns a track.
- **Code demo.** Dark editor window with Xcode-style syntax colours. The typedintl demo switches between a valid and a misspelled key, and the error panel answers with `aria-live`.
- **Segmented control.** `surface` track, raised selected segment, `aria-pressed` buttons.
- **Chip.** 32px pill, `surface` background, `caption` text. Selected chip inverts to `foreground` / `background`.
- **List row.** Hairline-separated rows with a 160px date column on desktop, stacked on mobile.
- **Tags.** Plain caption text joined with " · ", not badges.
- **Heading reveal** (`RevealText`). Page titles and section headings. Letters rise in with a short blur, staggered so any heading finishes in about a second. Top-of-page headings (`onLoad`) animate from first paint with CSS alone; the rest wait until scrolled into view and are only hidden once known to be below the fold. Words never break mid-word; screen readers get the plain text.
- **Grid lines** (`GridLines`). Fixed, barely-there (`separator` at 18%, so they never compete with text) column rules on the 980px text column: four columns from `sm`, two on phones. Tiles cover them. With a mouse, the rule itself glows near the pointer: a still, softly fading stretch of the 1px line (no halo, no colour, no strobe) that eases after the pointer over 900ms. White in dark mode, a crisper grey on the white page (`--grid-light`). Falls off with the square of horizontal distance.

## Liquid glass

[`LiquidGlass`](src/components/glass/LiquidGlass.tsx) is our own take on Apple's material, built from public web techniques:

1. **Lens.** A displacement map is drawn per element from a rounded-rect distance field ([`displacement.ts`](src/components/glass/displacement.ts)): neutral in the middle, pulling the backdrop inward across a 14px rim, strongest at the edge. It runs as `backdrop-filter: blur(2px) url(#map)` in Chromium. Safari and Firefox cannot use SVG filters in `backdrop-filter`, so they get `blur(14px) saturate(1.8)`.
2. **Tint.** Nearly clear (`glass-tint`), so the page shows through.
3. **Specular rim.** A 1px gradient ring, brightest top left, catching again bottom right, plus a soft inner glow.
4. **Shadow and glare.** A diffuse drop shadow and a highlight that follows the mouse.

Keep the lens neutral. Splitting colour channels for a prism fringe tinted the rim magenta and cyan, so it is not used. Use glass only for things that float above content (the nav); content itself stays on flat tiles.

## Motion

- Easing `ease-apple` (`cubic-bezier(0.25, 0.1, 0.25, 1)`) for colour, light and reveals; `ease-spring` (`cubic-bezier(0.34, 1.56, 0.64, 1)`) for anything that moves into place: the nav droplet, button presses, chevrons.
- Colour 200 to 300ms, movement 400 to 500ms, the button sheen 900ms, a heading reveal about a second in total.
- What moves: buttons (lift, sheen, press), link chevrons, the nav droplet, heading letters on first view, the typeforge mascot, the grid-line glow, the theme switch (the new theme spreads out from the toggle in a 700ms circle via View Transitions while the sun and moon spin past each other; instant without View Transitions or with reduced motion), the disclosure `+` (45°), and the equalizer bars. Tiles and text blocks do not move on hover.
- Hover effects sit behind `@media (hover: hover)` so touch screens do not get stuck states.
- `prefers-reduced-motion` disables transitions and animations, including the reveal delay.

## Accessibility

- Every interactive target is at least 44px tall (`min-h-11`) except chips inside a wrapping filter row (32px, spaced 8px).
- Focus ring: 2px `ring` colour, 2px offset, on `:focus-visible` only.
- All text pairs pass WCAG AA. Lowest light pair: `#6e6e73` on `#f5f5f7` at 4.66:1. Lowest dark pair: `#86868b` on `#161617` at 4.99:1. White on `#0071e3` is 4.7:1.
