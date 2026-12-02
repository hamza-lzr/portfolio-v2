# Raycast-inspired style reference (v2)
> Midnight command center, coral neon

The full style reference used for this design: tokens, components and do's/don'ts. The implemented tokens are at the top of `app/globals.css`.

## Key rules

- `#040506` is the only page background; cards step up to `#07080a`, wells to `#111214`.
- Coral `#ff6363` is a brand mark only: logo, hero artwork, the AI badge, warm-tinted surfaces, and the selected row of the command menu. Never body text, links or general icons.
- Primary actions are Mist `#e6e6e6` fills with Iron `#454647` text. No chromatic buttons.
- Elevation comes from the "keyboard key" inset stack, not drop shadows:
  `rgba(255,255,255,0.05) 0 1px 0 0 inset, rgba(255,255,255,0.25) 0 0 0 1px, rgba(0,0,0,0.2) 0 -1px 0 0 inset`
- Inter for everything readable, with optical sizing on: from 32px up it renders as Inter Display (tighter, sharper headings); large headlines at weight 400 with slightly positive tracking. Geist Mono for eyebrows and metadata strips separated by pipes.
- Radii: 8px buttons/inputs, 6px badges, 16–20px cards, full circles for icon containers.
- 8px spacing grid; 80–120px between sections; 1200px max width.
- The hero is the one place the system breaks its own restraint: a blue radial wash crossed by blurred coral light bars.

## Cinematic layer (added on top of the base system)

- **Horizon:** the rim of a vast dark planet under the hero, which the palette rises over. It appears only in the hero, the one place the system breaks its own restraint. The planet is a solid canvas-colored disk; only the rim light fades at the sides.
- **Depth:** hero light layers drift with the pointer and scroll at different speeds; faint film grain; one light sweep across the headline's second line.
- **Light, not color:** a white beam orbits the featured project card; the coral beam is reserved for the coral-tinted writing card.
- **Motion budget:** every effect is CSS or a single rAF-throttled listener, and all of it stops under `prefers-reduced-motion`. Scroll-driven effects animate transform only, never opacity, so text keeps full contrast.

## Restraint (keep it this way)

- One typographic statement per section: an 11px uppercase eyebrow, then a 56px/400 white heading. No numbering, rules or gradient text.
- The hero name is the only 600 weight at display size (64px); the title line below it is 56px/400.
- Technology tags live in "Tools I use" and on case-study pages, not on cards or experience rows.
- Two mono meta lines only: under the hero buttons (location | stack | languages) and the footer's version line. No other decorative strips.

## Hero

- Full-screen and centered, as in the design file: status pill, 64px name over a 56px title, summary, two Mist buttons side by side, then the Geist Mono meta line.
- The live command palette sits below the copy and crests the fold over the horizon, then tilts up as it scrolls in. Phones keep a left-aligned hero with a search field instead.

## Color identity (one accent per project)

- Each project owns one accent from the design file's palette: Maaloumati → Info Blue `#56c2ff`, Airport badges → Coral `#ff6363`, Ralydev → Success Green `#59d499`. Mapping in `app/accents.ts`, applied with `data-accent`.
- The accent tints surfaces, never text, links or buttons: a faint wash in the project card's corner, the inside of its window (wash, dotted grid, icon chips on live nodes), the case-study hero wash, step-number chips and connectors.
- Legacy or "before" elements stay grey, so the color also tells the story.
- Window chrome uses the three familiar title-bar lights.
- One accent per surface: the "next case study" card carries the next project's color, inside the current page.

## Never

- No colored accent bar on the side of a rounded box (left-border stripes, glowing side bars on selected rows). Emphasis comes from a tinted icon well or a surface wash instead.

## Brand mark

- "HL" in Geist Mono followed by a coral text cursor, on a dark keycap tile (`app/components/BrandMark.tsx`). In the nav the initials type in on load and retype every 10 seconds (erased like a backspace first), while the cursor blinks; both stop under `prefers-reduced-motion`.
- Used in the nav, footer, command-menu footer, favicon (`app/icon.svg`, static) and the social preview image. Not Raycast's diamond: the design file's look, not its identity.
