# Design notes: Layerbase

canvas_file: /Users/mac/layerbase/design/layerbase/design.pen

## References board
placed (frame "References", id YiRvH, left of the design area)

## Existing project
None: `~/layerbase` is an empty repo, with no styles or tokens to reuse.

## System
Shared across all directions, from the picks (outranking ui-ux-pro-max, whose search suggested a dark page with a green accent):
- Ground: a cool neutral off-white (not cream). Ink: near-black. Product panels: dark #17181A. One accent, only on the action, selections and diffs.
- Type: one grotesk for display and body, plus one mono for code, labels, line numbers and metadata. Display tracking -0.03em, leading 0.95–1.0. Body 16px/1.5.
- Structure: the mono line-number gutter at the left edge (r11), `// nn section` labels and hairlines between regions. Dense, Stripe-docs style.
- Rules that lost to the user's brief and picks: design-taste-frontend's bans on monospace, index numbering and thin rules (the user asked for grotesk + mono and picked r11's line-number gutter).

## Directions
- A "Selected": the first screen *is* the Layerbase editor. The headline is a component selected on the canvas (Figma selection box and handles), with tokens on the left and live changes on the right. Hanken Grotesk + JetBrains Mono, ground #F2F3F1, accent selection blue #2257FF. Second section: visual version control (PR view).
- B "The stack": one large isometric layer stack centred on a white field (tokens/components/themes/docs), with mono pill labels on leader lines; the headline sits above. Instrument Sans + IBM Plex Mono, ground #FFFFFF framed by #E6E6E3, accent signal orange #FF5A1F. Second section: how it works (a token travelling through four stations).
- C "Diff": the headline is full-bleed type set as a diff. A struck-out red line ("Hand off design systems.") is replaced by a green line, with a commit log below. Schibsted Grotesk + Martian Mono, ground #EEEFEB, accent diff green #128A45 (red only for removed lines). Second section: community explore table.

Frames: `DirA · Selected` (j7Igj), `DirB · The stack` (OCKFa), `DirC · Diff` (wi3rW). Each is a hero plus one section, desktop 1440 only.

## Direction picked
B "The stack" with C's type: Schibsted Grotesk (display and body) + Martian Mono (code, labels, gutter). B's palette (white ground, #E6E6E3 frame lines, ink #16171A, soft #F6F6F4, accent #FF5A1F) and B's rounded pill buttons.
How the PRD maps onto B: the hero stack starts assembled, the top `tokens/` layer opens into the dark editor demo (the PRD's interactive hero preview), and in Core features the stack splits apart.

## Round 0
- Frames: `Layerbase · Desktop 1440` (p9DmQA), `Layerbase · Mobile 390` (CpYk3). Screenshots in screens/round0-*.png.
- Sections (both frames, PRD order): nav, hero (assembled stack, r06), product preview (`tokens/` opened into the 3-pane editor, r04), ecosystem strip, core features (exploded stack + numbered README list, r06), version control (PR view, r04 density), AI/MCP (dark field), developer experience (docs row + tabbed code), community (explore table), how it works (token cube through 4 stations, r08), final CTA, footer. Line-number gutter on every frame (r11).
- Self-critique (impeccable review only; its detector can't read a .pen canvas) fixed: editor token values left in the old blue, hero leader lines striking through their labels, overflowing labels in the split-apart stack, an MCP config line overflowing, how-it-works tags clipping, and the mobile footer wordmark clipping.

## Approved
- Date: 2026-12-03
- Frames: desktop 1440, mobile 390 (all 12 PRD sections present in both)
- Canvas: /Users/mac/layerbase/design/layerbase/design.pen

## Motion notes
- Added 2026-12-03 at the user's request, before code: one note per section beside `Layerbase · Desktop 1440` ("Motion · <section>", 12 notes) and beside `Layerbase · Mobile 390` ("Mobile Motion · <section>", 12 notes). They cover global tokens (easing, durations), entrances, the three showpieces (hero stack → editor Flip, stack splitting apart in core features, token cube through how-it-works), every control state, and reduced-motion fallbacks.
