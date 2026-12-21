# Tommy Trunks and Tyres — brand mark family, round 2 (private staging)

Round 1 is preserved unchanged in `../brand-round1/`. Round 2 is built on it with the same brief.

Hand-built vector artwork. Every SVG is self-contained: the wordmark lettering is converted to paths and the monograms are drawn geometrically, so there are no fonts, no external references and no network calls.

## The four marks

| Domain | Mark | Master file |
|---|---|---|
| tommytrunksandtyres.com | Main wordmark + emblem (the shop) | `tommytrunksandtyres.svg` |
| tomtnt.com | "TNT" monogram badge (favicon, stickers, number-plate frame) | `tomtnt.svg` |
| tommytrunksandtyresteaches.com | Same emblem + "Teaches" lockup | `tommytrunksandtyresteaches.svg` |
| tomtntt.com | "TNTT" monogram badge, stacked TN over TT (teaching side) | `tomtntt.svg` |

The emblem on its own is also exported as `emblem.svg` (+ variants) for square spaces.

Each mark comes as:
- **master**: full colour for light backgrounds, transparent background.
- **silver-on-green**: silver artwork on British racing green.
- **white-on-black**: one-colour white on black.
- **mono-emboss**: one colour (racing green), transparent background, line art / solid letters for a single-colour emboss, stamp or foil.

## Colours

Only the five palette colours are used: British racing green #004225, deep steel blue #1F3A5F, polished silver #C0C5CC, graphite grey #3A3F44, mist grey #E6E8EA. White #FFFFFF and black #000000 appear only in the white-on-black variant, as in round 1.

The master emblem's silver ring carries one subtle brushed-silver sheen. No other gradients are used, and no variant uses one. The sheen stops are light and dark tints of silver (#D4D8DD, #CDD1D6, #AEB4BC), the same stops round 1 used.

## Where the geometry hides (one line per mark)

- **tommytrunksandtyres.com (main):** The emblem is a wheel holding a flat tesseract (outer cube, four corner joins, inner cube = the trunk); only three Metatron's Cube lines remain, seen just in the ring gap (one horizontal line split left and right, plus a vertical pair at x = ±21); the wordmark block is the emblem diameter × the golden ratio.
- **tomtnt.com (TNT):** Same wheel and silver rim as the emblem; the T bars and stems sit on the cube's square grid, and the N's diagonal runs corner to corner like the tesseract's join between outer and inner cube.
- **tommytrunksandtyresteaches.com (Teaches):** Same emblem and hidden tesseract as the main mark; "TEACHES" sits on a third line between two thin rules, with line gaps on the Fibonacci steps 13 and 21.
- **tomtntt.com (TNTT):** Stacked TN over TT inside the same wheel; the wide N's diagonal is the tesseract corner join, and the two stacked rows read as the two faces of the cube-in-cube.

## Type

- Wordmark: Jost SemiBold (weight 600, up from 500 in round 1), a geometric sans in the Futura line with a 1920s–60s engineered, GT bonnet-badge feel. Capitals, generous letter spacing, converted to outlines.
- Monograms: custom geometric capitals drawn as filled shapes, heavy, with flat bars and square ends.
- Australian spelling: "TYRES".

## Small sizes

- **16 px badge tests are pixel-hinted.** The 16 px badge PNGs and favicon-16.png are drawn pixel by pixel on the 16 × 16 grid so the letters stay crisp; the SVG badges are the vector masters for 32 px and up. At 32 px the vector badges read clearly.
- TNTT uses a stacked layout (TN over TT) so each letter is large enough to read at 16 px.
- The emblem reads at 32–48 px: wheel, outer square and inner cube stay distinct.
- Lockups at 16–32 px tall show the emblem; the words are too small to read, so use a badge at those sizes.

## Usage rules

- At most two colours plus silver per mark.
- One strong shape per mark: the circular badge / wheel.
- Keep clear space around a mark of at least the silver ring's width × 2.
- Minimum sizes: lockups 160 px wide (or 40 mm print); badges 16 px with the pixel-hinted versions, 32 px for the vector badges.
- Don't recolour outside the palette, add outlines, shadows, bevels or tread textures, stretch, or add words other than the names.
- On mist or light backgrounds use the master. On green, black or photos use silver-on-green or white-on-black. Use mono emboss for embossing, debossing and foil.

## Files

Masters and variants for the four marks plus emblem; previews on mist and green; 32 px and 16 px tests for all four marks plus emblem 48/32/16 px tests; favicons from the TNT badge (favicon.svg, favicon-32.png, favicon-16.png); contact-sheet.png (round 2); compare-round1-round2.png.
Rebuild: `python3 src/r2/make_r2.py && python3 src/r2/contact_r2.py && python3 src/r2/compare.py`.

## What changed from round 1

- Emblem: removed the trunk handle, lid seam and extra Metatron lines; heavier cube strokes and corner joins; only three Metatron lines, kept in the ring gap.
- TNT: heavier letters kept inside the ring, tighter crop (circle touches the canvas edges), pixel-hinted 16 px version.
- TNTT: changed from one line of four letters to a stacked TN over TT, with a pixel-hinted 16 px version.
- Wordmark: Jost 600 instead of 500, with wider tracking.
- Added 32 px and 16 px tests for the two lockups and emblem small-size tests.

## Known weak spots

- **TNTT at 16 px:** reads as TN over TT, but the stacked letters are small and the N's diagonal is only a stepped pixel. Clear at 32 px.
- **Pixel-hinted 16 px files are PNGs only.** If a browser scales the SVG favicon to 16 px it uses the vector badge, which is softer than the pixel-hinted PNG.
- **Lockups at 16–32 px tall:** the wording cannot be read; the emblem carries the mark.
- **Silver ring on mist:** low contrast against mist, so the edge is defined by the green disc (same as round 1, intended).
