# Design system — Tommy Trunks and Tyres (v4 palette, private staging)

Written in plain English. This explains the quiet design underneath the site.

## Where the rules come from
LoreKeeper's design research: `/workspace/lorekeeper/tommy-trunks-20261218/DESIGN-RESEARCH.md` (18 Dec 2026). It quotes the Living Veca Symmetry Codex word for word. The Codex principles below are folded in and cited by that file's short names: FULL = full Codex, MINI = Mini Codex, PROMPTS = attachable prompt pack.

## Codex principles (folded in)
- **Not decoration.** FULL line 341: "The purpose is not to decorate a project with symbols, but to make the work behave according to the harmonic relationships it carries." PROMPTS line 19: "Prefer geometry, proportion, colour, and tone as organisers — not as costume." So the geometry here is used as structure (sizes, spacing, placement), and the drawings are only very faint watermarks.
- **Armature, not circles.** MINI line 480: "Rectangles need the geometry as an armature, not as literal circles."
- **Type sizes.** FULL line 1468: "With body text at 17 px, a subheading is 27.5 px, a heading 44.5 px and a title 72 px." Used as `--fs-0` to `--fs-3`.
- **Spacing.** FULL line 1470: "Gaps are taken from 8, 13, 21, 34, 55 and 89." The 2, 3 and 5 px steps (`--hair-1..3`) are kept only for hairlines and borders.
- **Width.** FULL line 1472: "Content takes about 61.8% of the width and space keeps 38.2%." On screens 1100px and wider, the content column is 61.8% of the window (capped at 987px). FULL line 1474 says a 61.8% column is too narrow on a phone, so on phones the content uses the full width and the ratio is used down the page instead.
- **Golden point.** FULL line 1466: a single thing sits at the golden point, 38.2% from one edge. The hero headline block starts low in the hero, near that point down the hero, at the eye of the faint spiral.
- **Splits.** Wider layouts use 61.8 / 38.2 columns (`.phi-split`, family grid).
- **Checks.** FULL lines 1854–1856: clutter check, golden ratio check, "Symmetry Check: Is the bilateral and radial symmetry balanced across the axis?" FULL line 1477: "Measure, then look."
- **Motion.** FULL line 1656: "no random spinning, shaking, or unrelated geometry." There are no animations; `prefers-reduced-motion` also turns off transitions.
- **Text and images.** FULL line 1438: text goes beside or below pictures. Car names, details and prices sit under the photo, never across it.

## Colour
- The Codex text has no palette rules and no hex codes.
- Page colours of the Codex files: cream #FDF5E2 and deep purple #2C1660. PROMPTS line 25: "Purple is the Alpha Standard house colour". **Taken from codex page styling, not a codex rule.** From v4 these are no longer used on the site.
- **Palette v4 (18 Dec 2026): British racing green, deep steel blue and polished silver. Simple, elegant, striking, with a classic-car, polished feel.** Set in `css/palette-v4.css`, loaded after `css/sacred.css` on every page. The earlier v3 earth tones are replaced.
  - British racing green **#004225**: the hero colour. Page background, hero panels and the staging base.
  - Deep steel blue **#1F3A5F**: the supporting colour. Staging banner, call-to-action block, labels and pills, disclaimers, the hero art slot fallback, and the logo slot.
  - Polished silver **#C0C5CC**: accents, rules, borders and lines. Also links, kickers, prices and muted text. Primary buttons, the current menu item and number badges use a subtle metallic sheen made only from polished silver #C0C5CC and mist grey #E6E8EA, with British racing green text.
  - Graphite grey **#3A3F44**: cards, tiles and input fields.
  - Mist grey **#E6E8EA**: main text and headings.
- Pairings used, all passing WCAG AA (checked in the tests):
  - mist grey on racing green 9.47:1, on steel blue 9.35:1, on graphite 8.66:1
  - polished silver on racing green 6.70:1, on steel blue 6.62:1, on graphite 6.13:1
  - racing green on polished silver 6.70:1 (silver buttons and badges)
- Text contrast meets WCAG AA (checked in the tests).

## Watermarks and motifs
- **v4 motifs: Metatron's Cube and a tesseract (a cube inside a cube) only.** They appear as faint line art and as milestone icons, never as wallpaper. Both are drawn in polished silver.
- Metatron's Cube: very faint in the top corner of the front-page hero, opacity 0.06. Also the small line art in the section dividers (`assets/divider-metatron.svg`).
- Tesseract: very faint in the lower corner of the front-page hero, opacity 0.06, in the place the golden spiral used (`assets/tesseract.svg`). Also one faint tesseract in the footer corner, opacity 0.05.
- Milestones: a small tesseract (`assets/milestone-tesseract.svg`) marks a finished course module and the full checklist. A small Metatron's Cube (`assets/milestone-metatron.svg`) marks finishing all 3 of Today's Three, all handover parts, and a post marked "did well".
- Replaced in v4: the Flower of Life (footer), the golden spiral (hero) and the seed-of-life icons (milestones), plus the vesica divider.
- All are local SVG files. Nothing is fetched from outside.

## Hero art and logo slots
- `{{HERO_ART}}`: hero art slots reserved for art to be supplied. Front page (`index.html`, straight after the hero), welcome page (`welcome.html`, straight after the welcome hero) and handover page (`handover.html`, under the heading). Each is a golden-ratio panel with a silver border and the label "Hero art · {{HERO_ART}}", showing the silver car-and-toolbox drawing as a fallback until the art arrives.
- `{{LOGO}}`: filled with the draft main lockup (`brand/tommytrunksandtyres-silver-on-green.svg`), pending owner review. It is 84 px tall on desktop and 68 px on mobile (up to 480 px wide).

## Groupings
Fibonacci groupings where natural: Today's Three (3), 5 modules of 5 lessons, and lists shown 3 at a time with Back / Go paging (owner menu, templates, post log, prompts, settings lists, centre chips).

## Site patterns from the research (Part 1)
- Cars for sale: same card order every time (photo, name, details, price, status, button), status labels (Available, In Workshop, Sold, Coming soon), filters with a "how many match" count, trust signals at the top, a Sold cars section, and a clear "Sell Your Car" path.
- How to fix it: "Pick your car" first, guides grouped by part, titles as job + car.
- Demos: step by step, with the length shown; click to load, never loading anything in staging.
- Family of sites: one top menu naming each arm, and three home-page blocks: Buy a car, Learn to fix, Join the course.
- ChrisFix is not linked. If it ever is, use only https://www.youtube.com/@ChrisFix, never chrisfix.com.

## Human Design layer
Shown only in The Backroom and labelled "Personal guidance, not professional advice". Nothing is calculated and no birth details are asked.
