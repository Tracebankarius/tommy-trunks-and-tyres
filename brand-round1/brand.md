# Tommy Trunks and Tyres — brand mark family (private staging)

Hand-built vector artwork. Every SVG is self-contained: lettering is converted to paths (wordmark) or drawn geometrically (monograms), with no fonts, no external references and no network calls. Nothing here has been wired into the site; that is a separate step.

## The four marks

| Domain | Mark | Master file |
|---|---|---|
| tommytrunksandtyres.com | Main wordmark + emblem (the shop) | `tommytrunksandtyres.svg` |
| tomtnt.com | "TNT" monogram badge (favicon, stickers, number-plate frame) | `tomtnt.svg` |
| tommytrunksandtyresteaches.com | Same emblem + "Teaches" lockup | `tommytrunksandtyresteaches.svg` |
| tomtntt.com | "TNTT" monogram badge (teaching side) | `tomtntt.svg` |

The emblem on its own is also exported as `emblem.svg` (+ variants) for square spaces.

Each mark comes as:
- **master** (`<name>.svg`): full-colour version for light backgrounds, transparent background.
- **silver-on-green** (`<name>-silver-on-green.svg`): silver artwork on British racing green.
- **white-on-black** (`<name>-white-on-black.svg`): one-colour white on black.
- **mono-emboss** (`<name>-mono-emboss.svg`): one colour (racing green), transparent background, drawn as line art / solid letters so it works as a single-colour emboss, stamp or foil.

## Colours (only these)

| Name | Hex | Use |
|---|---|---|
| British racing green | `#004225` | Hero. Badge field, "TOMMY", backgrounds |
| Deep steel blue | `#1F3A5F` | Supporting. "TRUNKS AND TYRES" and the Teaches rules on light backgrounds |
| Polished silver | `#C0C5CC` | Linework and metal: badge ring, emblem lines, letters in the badges |
| Graphite grey | `#3A3F44` | Backgrounds / text on the site |
| Mist grey | `#E6E8EA` | Light background |

Contrast: silver on green 6.7:1, green on mist 9.5:1, blue on mist 9.4:1 (all WCAG AA or better). Silver on mist is only 1.4:1, so silver is never used for text or rules on mist; it is only used on green, black or inside the green badge.

The master emblem's silver ring carries one subtle brushed-silver sheen (a light gradient, #D4D8DD → #C0C5CC → #AEB4BC). No other gradients are used, and none of the variants use one.

## Where the geometry hides

- **tommytrunksandtyres.com (main):** The emblem is a wheel (outer circle). Inside it sits a tesseract drawn flat: an outer cube (square) holding the inner cube, which is the trunk, with the four corners joined. The trunk's lid seam is the horizontal line through the centre. Three lines from Metatron's Cube show only in the ring between the outer cube and the silver rim: the horizontal line (two short segments, left and right) and a vertical pair. The wordmark block is the emblem's diameter × the golden ratio (178 × 1.618 = 288), and the padding and gaps use Fibonacci steps 13, 21 and 34. "TOMMY" is set larger than "TRUNKS AND TYRES" by roughly the golden ratio.
- **tomtnt.com (TNT):** Same wheel circle and silver rim as the emblem, so it reads as family. The letters are built on the cube's square grid: straight stems, flat bars. The N is where the tesseract hides: its diagonal runs corner to corner like the join between the outer and inner cube. Spacing between letters is 8.
- **tommytrunksandtyresteaches.com (Teaches):** Exactly the same emblem and wordmark as the main mark. "TEACHES" sits on a third line between two thin rules, and the gaps between the lines are Fibonacci 13 and 21.
- **tomtntt.com (TNTT):** Same badge and letter style as TNT. The N is drawn wider than the T's, with slightly thinner stems and tighter spacing, so its diagonal stays clearly visible. That diagonal is again the cube-in-cube corner join of the tesseract.

## Type

- Wordmark: Jost Medium (a geometric sans in the Futura line, which has a 1920s–60s engineered feel), capitals, letter-spaced, converted to outlines.
- Monograms: custom geometric capitals drawn as filled shapes, heavier, so they stay bold at small sizes.
- Australian spelling: "TYRES".

## Usage rules

- At most two colours plus silver per mark. The masters use green + blue + silver; every variant is one colour plus its background.
- One strong shape per mark: the circular badge.
- Keep clear space around a mark of at least the silver ring's width × 2 (about 1/10 of the badge diameter).
- Minimum sizes: lockups 160 px wide (or 40 mm print); badges 32 px. At 16 px use only the TNT badge (favicon).
- Don't recolour outside the palette, add outlines, shadows, bevels or tread textures, stretch, or add words other than the names.
- Silver-on-green and white-on-black are the versions for dark backgrounds and single-colour print. Use mono emboss for embossing, debossing and foil.
- On mist or other light backgrounds use the master. On green, black or photos use silver-on-green or white-on-black.

## Files

See the folder listing. Previews: `<name>-on-mist.png`, `<name>-on-green.png`; small tests `tomtnt-32px-*.png`, `tomtnt-16px-*.png`, `tomtntt-32px-*.png`, `tomtntt-16px-*.png`; favicons `favicon.svg`, `favicon-16.png`, `favicon-32.png` (from the TNT badge); overview `contact-sheet.png`. Rebuild everything with `python3 src/make.py && python3 src/contact.py`.

## Known weak spots

- **TNTT at 16 px:** four letters inside a 16 px circle leave each letter only a few pixels wide, so the N loses its diagonal. It reads clearly as TNTT at full size and at 32 px (redrawn 18 Dec 2026: wider N, thinner stems, tighter spacing). Use the TNTT badge at 32 px or larger; the favicon uses TNT.
- **TNT at 16 px:** readable as TNT, but soft; the silver ring becomes a faint halo on mist.
- **Emblem at small sizes:** the tesseract lines and ring details blur below about 48 px. Use a monogram badge at small sizes.
- **Master on mist:** the silver ring is low contrast against mist, so the badge edge is defined by the green disc. This is intended, but the ring reads as a soft halo.
