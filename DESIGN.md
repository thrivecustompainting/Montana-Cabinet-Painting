---
name: Montana Cabinet Painting Team
description: A hand-painted wall sign for a local cabinet painter, lettered in enamel on spruce and brick.
colors:
  spruce: "#1d3a2c"
  spruce-deep: "#142a20"
  brick: "#7b2f23"
  brick-deep: "#5e2119"
  enamel: "#f1e9d8"
  enamel-dim: "#c9c3b0"
  shade: "#8f3a27"
  sign: "#f4c430"
  ink: "#18140f"
typography:
  display:
    fontFamily: "Anton, sans-serif"
    fontSize: "clamp(4.5rem, 12.5vw, 10.5rem)"
    fontWeight: 400
    lineHeight: 0.86
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Anton, sans-serif"
    fontSize: "clamp(2.6rem, 6vw, 4.75rem)"
    fontWeight: 400
    lineHeight: 0.92
    letterSpacing: "0em"
  lettered-list:
    fontFamily: "Anton, sans-serif"
    fontSize: "clamp(1.7rem, 4.2vw, 3.25rem)"
    fontWeight: 400
    lineHeight: 1.15
  script:
    fontFamily: "Yellowtail, cursive"
    fontSize: "clamp(2.4rem, 5vw, 4rem)"
    fontWeight: 400
    lineHeight: 1
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  lede:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  button: "2px"
  round: "50%"
spacing:
  gutter: "1.25rem"
  sm: "1rem"
  md: "1.5rem"
  lg: "2rem"
  xl: "2.5rem"
  section: "clamp(4rem, 9vw, 7.5rem)"
components:
  button-call:
    backgroundColor: "{colors.sign}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "0.9rem 1.25rem"
  button-call-hero:
    backgroundColor: "{colors.sign}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "1.05rem 1.5rem"
  button-call-bar:
    backgroundColor: "{colors.sign}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "0.65rem 1rem"
  link-quiet:
    textColor: "{colors.enamel}"
  link-quiet-hover:
    textColor: "{colors.sign}"
  top-bar:
    backgroundColor: "{colors.spruce-deep}"
    textColor: "{colors.enamel}"
  photo-frame:
    backgroundColor: "{colors.brick}"
    padding: "12px"
  photo-frame-alt:
    backgroundColor: "{colors.spruce-deep}"
    padding: "9px"
  owner-panel:
    backgroundColor: "{colors.brick}"
    textColor: "{colors.enamel}"
  compare-knob:
    backgroundColor: "{colors.sign}"
    textColor: "{colors.ink}"
    rounded: "{rounded.round}"
    size: "3rem"
---

# Design System: Montana Cabinet Painting Team

## Overview

**Creative North Star: "The Painted Wall Sign"**

The site is a hand-lettered wall ad, the kind a sign painter once put on the side of a Missoula brick building: a local trade advertising itself in paint. The ground is flat spruce-green enamel; brick-red painted panels and pinstriped frames sit on it; off-white enamel block letters carry the headlines with a brick drop shade underneath. A brush script supplies the painter's own hand, and a plain sans carries anything meant to be read at length.

The lettering is clean enamel. The world reads as painted through color, block letterforms, drop shades, pinstripes and the paint-wipe reveal, not through simulated wear. It refuses the category default (white template, stock-kitchen hero, row of icon cards), and it equally refuses rustic props: no barnwood, antlers or log-cabin texture. The photographs of the work are the argument; every surface exists to frame them and to put a call or text one tap away.

**Key Characteristics:**
- Flat enamel colors, no gradients, no textures, no distress filters.
- Block-letter headlines at wall scale with a hard brick drop shade.
- Script only as the painter's hand: inside a headline sentence or as a signature.
- One sign-yellow accent, spent only on the way to call or text.
- Before/after photos in painted frames with a fine enamel pinstripe.

## Colors

A sign painter's limited palette: two greens for the wall, two reds for panels and shades, an off-white enamel for letters, and one yellow for the action.

### Primary
- **Sign Yellow** (#f4c430): The call/text accent. Used only on call and text buttons, the closing phone number, the compare-slider knob, focus outlines and text selection.

### Secondary
- **Brick Red** (#7b2f23): Painted panels (the owner section), photo frames, the top bar's bottom rule, the footer rule, town-list dots and the scrollbar thumb.
- **Brick Deep** (#5e2119): Drop shade for lettering that sits on a brick panel.
- **Shade Red** (#8f3a27): Drop shade for lettering that sits on spruce.

### Neutral
- **Spruce Enamel** (#1d3a2c): The wall. Page ground under every section.
- **Spruce Deep** (#142a20): Darker painted bands: top bar, towns section, alternate photo frames, scrollbar track.
- **Enamel White** (#f1e9d8): All lettering and primary reading text. Pinstripes and rules use it at reduced alpha (0.28 to 0.55).
- **Enamel Dim** (#c9c3b0): Secondary text (subheads, captions, step descriptions, footer) and the "only" rules beside the hero script.
- **Ink** (#18140f): Text and icons on Sign Yellow.

### Named Rules
**The One Yellow Rule.** Sign Yellow marks the way to call or text and nothing else: call/text buttons, the phone number, the slider knob, focus and selection. If a yellow element does not lead to a phone call, a text or the compare control, it is wrong.

**The Matched Shade Rule.** A drop shade is always a darker red of the ground it sits on: Shade Red on spruce, Brick Deep on brick. Never black, never blurred.

## Typography

**Display Font:** Anton (sans-serif fallback), self-hosted. Condensed block capitals, always uppercase, used like painted sign lettering.
**Script Font:** Yellowtail (cursive fallback), self-hosted. The sign painter's brush hand.
**Body Font:** Archivo (system-ui fallback), self-hosted at 400, 600 and 800. Plain, sturdy reading text.

### Hierarchy
- **Display** (Anton 400, clamp(4.5rem, 12.5vw, 10.5rem), line-height 0.86, -0.01em, uppercase, drop shade 0.045em): The single hero word at true wall scale ("CABINETS").
- **Headline** (Anton 400, clamp(2.6rem, 6vw, 4.75rem), line-height 0.92, uppercase, drop shade 0.05em, balanced wrap): Section headings. The closing "Call or text" scales up to clamp(3rem, 9vw, 7.5rem); the closing phone number is Anton clamp(2.4rem, 7vw, 5rem) at 0.02em in Sign Yellow.
- **Lettered list** (Anton 400, clamp(1.7rem, 4.2vw, 3.25rem), line-height 1.15, uppercase): The town list, separated by brick dots. Owner-list keys use Anton 1.5rem with a 0.06em Brick Deep shade; step numerals use Anton 2.6rem with a Shade Red shade.
- **Script** (Yellowtail 400, line-height 1): "We paint" above the display word (clamp(2.4rem, 5vw, 4rem), rotated -4deg), the follow-on line between rules (clamp(1.6rem, 3.2vw, 2.5rem)), and signatures ("painted by the owner" at 1.5rem, "— the owner" at clamp(2rem, 4vw, 3rem)).
- **Title** (Archivo 600, 1.1875rem, line-height 1.3): Step headings.
- **Lede** (Archivo 400, 1.1875rem): Hero lede and owner paragraphs, max 34 to 36rem.
- **Body** (Archivo 400, 1.0625rem, line-height 1.6): Default text; subheads at 1.125rem in Enamel Dim, max 40rem.
- **Label** (Archivo 400, 0.875rem): Captions, footer, slider hint. Button text is Archivo bold at 1rem (1.125rem in the hero, 0.9375rem in the bar).

### Named Rules
**The Painter's Hand Rule.** Script appears only where a sign painter would sign or flourish: as words inside a headline sentence ("We paint / CABINETS") or as a signature ("painted by the owner", "— the owner"). It never sits above a section heading as a label.

**The Clean Enamel Rule.** Lettering is solid enamel with a hard drop shade. No procedural distress, grain, chipping or roughen filters on any text.

## Layout

Content sits in a single container, `min(100% - 2.5rem, 78rem)`, centered. Sections breathe with vertical padding of clamp(4rem, 9vw, 7.5rem); the hero uses clamp(2.5rem, 6vw, 5rem) on top. Gaps step through 1rem, 1.5rem, 2rem and 2.5rem; large grid gaps use clamp up to 4.5 to 5rem.

- **Hero:** two columns (1fr / 1.15fr), sign lettering left, framed compare right, vertically centered.
- **Work wall:** a 6-column grid of unequal panels: one large panel spanning 4 columns and 2 rows, two stacked beside it, then two half-width panels. Not a row of equal cards.
- **Owner:** a full-bleed brick panel with a 1.1fr / 1fr split, aligned to the bottom.
- **Steps:** a two-column numbered list separated by dashed enamel rules.
- **Towns:** a wrapping run of lettered names on a Spruce Deep band.
- **Close:** centered.

Breakpoints: at 900px every split collapses to one column and the work wall becomes two columns with the lead panel spanning both; at 560px the work wall is one column, the bar's button drops "Call or text" to show only the number, and photo signatures stack.

## Elevation & Depth

The wall is flat. Depth comes from painted color bands (spruce, spruce deep, brick) and from two kinds of shadow: hard lettering shades, which are part of the paint, and soft ambient shadows that lift physical objects (buttons, frames, the slider knob) off the wall.

**Shadow Vocabulary:**
- **Lettering drop shade** (`text-shadow: .045em .045em 0 var(--shade)` to `.06em`): Hard, unblurred, offset down-right; Brick Deep on brick panels.
- **Button rest** (`0 6px 16px rgb(0 0 0 / .32)`): Call buttons.
- **Button hover** (`0 10px 22px rgb(0 0 0 / .36)`, with translateY(-2px)).
- **Button press** (`0 3px 8px rgb(0 0 0 / .3)`, with translateY(1px)).
- **Frame** (`0 18px 40px rgb(0 0 0 / .35)`): Photo frames hanging on the wall.
- **Knob** (`0 4px 14px rgb(0 0 0 / .3)`): Compare-slider knob.

### Named Rules
**The Soft Object Rule.** Objects get soft, blurred ambient shadows; only paint gets a hard offset. A button never carries a hard offset lip.

## Shapes

Square-cut, like signboard. Buttons have a barely-there 2px radius; frames, panels and photos are square. Round shapes are reserved for the slider knob and the brick dots between town names (50%).

Borders are painted rules: 2px brick under the top bar and above the footer; 2px enamel at 0.35 alpha for owner-list rows; 2px dashed enamel at 0.28 alpha between steps; 2px Enamel Dim rules beside the hero's script line. Pinstripes are inset frames drawn inside a panel: 1.5px enamel at 0.55 alpha inset 5px in photo frames (0.4 alpha, 4px inset on the work wall), 2px at 0.4 alpha inset 14px on the owner panel.

## Components

### Call Button
The sign's one painted call-out. Sign Yellow ground, Ink text in Archivo bold, phone icon (stroked SVG, 1.1rem) leading, 2px radius, padding 0.9rem 1.25rem (hero: 1.05rem 1.5rem at 1.125rem; bar: 0.65rem 1rem at 0.9375rem). Hover lifts 2px with a deeper soft shadow; active presses 1px with a tighter shadow; transitions 0.15s ease-out. Focus is the global 3px Sign Yellow outline at 3px offset. Links only to `tel:` or `sms:`.

### Quiet Link
Secondary actions next to a call button ("Text photos of your kitchen") and inline links. Enamel text at weight 600, underlined with 0.2em offset; hover turns Sign Yellow.

### Top Bar
Sticky Spruce Deep band with a 2px brick bottom rule. Business name in Anton 1.15rem uppercase at 0.06em tracking (the middle word in Enamel Dim), a compact call button at right.

### Photo Frame
A painted board holding a compare slider: Brick Red ground with 12px padding (9px on the work wall), a fine enamel pinstripe inset inside, and the frame shadow. On the work wall, even-numbered frames alternate to Spruce Deep. Captions sit below in Label size: place in Enamel at 600 left, a "Sample" note in Enamel Dim right. The hero frame is signed beneath with a slider hint and a script signature.

### Before/After Compare (signature component)
A 3:2 photo pair from the same viewpoint, the after-photo clipped by a draggable divider: a 3px Enamel line and a 3rem round Sign Yellow knob with an Ink double-chevron. Uppercase "Before"/"After" tags in dark translucent chips at the bottom corners; unconfirmed photos carry a white "Sample photo" tag top-left until real job photos replace them. The hero compare plays the one signature motion: the fresh paint wipes in from the edge once on first view (1400ms, exponential ease-out), skipped under reduced motion and cancelled the moment the visitor drags.

### Owner Panel
A full-bleed brick painted sign with a 2px enamel pinstripe inset 14px. Lettering uses Brick Deep shades. A list of three keys (Anton uppercase) against plain-language values, ruled in translucent enamel, and a script signature "— the owner".

### Numbered Steps
A complete numbered sequence, like a painted price board: Anton numerals with a shade, Archivo 600 titles, Enamel Dim descriptions, dashed rules between rows.

### Town List
Town names lettered in Anton uppercase, wrapping freely, divided by small brick dots.

## Do's and Don'ts

### Do:
- **Do** letter every heading in Anton uppercase Enamel White with a hard drop shade matched to its ground (Shade Red #8f3a27 on spruce, Brick Deep #5e2119 on brick).
- **Do** keep Sign Yellow (#f4c430) for call/text buttons, the phone number, the slider knob, focus outlines and selection.
- **Do** put every before/after photo inside a painted frame (brick or spruce deep) with an enamel pinstripe, shot 3:2 from one viewpoint.
- **Do** keep the "Sample photo" tag on any photo that is not a real job.
- **Do** use script only inside a headline sentence or as the owner's signature.
- **Do** give buttons and frames soft blurred shadows (button rest 0 6px 16px rgb(0 0 0 / .32)).
- **Do** keep a call or text action within one tap: the sticky bar's call button stays on every viewport.

### Don't:
- **Don't** add procedural distress, grain, chipping or worn-paint filters to lettering.
- **Don't** put a script eyebrow or kicker line above a section heading.
- **Don't** give buttons a hard offset lip or any unblurred box shadow.
- **Don't** use Sign Yellow for decoration, headings, borders or non-contact links' resting state.
- **Don't** introduce gradients, photographic textures, barnwood, antlers or log-cabin motifs.
- **Don't** lay work photos out as a row of equal cards; keep the unequal painted-panel wall.
- **Don't** round frames or panels; the only radii are 2px on buttons and full circles on the knob and town dots.
