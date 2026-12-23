---
name: The Baking Co.
description: Luxury modern bakery site. White space, one fine serif, one antique gold, the bakery's own photographs, unedited.
colors:
  paper: "#ffffff"
  ink: "oklch(21% .012 70)"
  ink-2: "oklch(42% .014 72)"       # supporting text
  gold: "oklch(75% .115 84)"        # hairlines, fine details
  gold-text: "oklch(50% .09 78)"    # gold that must be readable on white
  night: "oklch(17% .008 70)"       # the order section only
typography:
  display: Instrument Serif 400, sentence case, -0.03em
  body: Figtree 400 / 500, 17px / 1.65
rounded: none
---

# The Baking Co. design system

## Idea
Open straight on the bakery: one headline over a row of their own photographs.

## Colors
White is the page. Gold is a line or fine details, never a filled band or small text on white. One dark section, how to order, lit like light through a window.

## Typography
Instrument Serif for headings, item names. Figtree for the rest. No italics, no bold headings.

## Layout
1520px column, 20 to 72px margins, 112 to 200px between sections. Square corners, no shadows on boxes, no cards.

## Components
- **Button:** square, ink fill, turns to an outline on hover.
- **Link and selected state:** a 1px gold line that draws from the left.
- **Field:** a single line under the text, gold when focused.
- **Photographs:** as the bakery took them. No cut-outs, no added shadows, no retouching.

## Motion
Everything loads in once. On arrival the headline lifts word by word and the photographs open from the middle outward. Each section below does the same as it comes into view: text rises, photographs open upward. Nothing is tied to scroll position. Without script or with reduced motion the page is complete and still.

## Rules
- Only facts the bakery has given: no invented prices, hours or reviews.
- Only their own photographs.
