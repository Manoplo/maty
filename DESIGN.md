---
name: Maty
description: A sticker album for primary-school maths. Each course is an album, each module a numbered slot that earns a die-cut sticker.
colors:
  page-blue: "#ddebff"
  paper: "#f6faff"
  ink-navy: "#1d2a5b"
  ink-soft: "#3e4d85"
  muted-ink: "#5f6c9c"
  tomato: "#e4402f"
  tomato-deep: "#b92c1e"
  tomato-press: "#8a1f14"
  sun: "#ffb800"
  white: "#ffffff"
  sticker-tomato: "#cf3322"
  sticker-amber: "#a96a00"
  sticker-grass: "#167f45"
  sticker-violet: "#5b3fd9"
  sticker-sky: "#0a6aa8"
  sticker-pink: "#c7307e"
typography:
  display:
    fontFamily: "'Lilita One', 'Trebuchet MS', sans-serif"
    fontSize: "clamp(2.4rem, 5vw, 3.75rem)"
    fontWeight: 400
    lineHeight: 1.05
  logo-hero:
    fontFamily: "'Lilita One', 'Trebuchet MS', sans-serif"
    fontSize: "clamp(3.5rem, 8vw, 5.5rem)"
    fontWeight: 400
    lineHeight: 1
  headline:
    fontFamily: "'Lilita One', 'Trebuchet MS', sans-serif"
    fontSize: "2.2rem"
    fontWeight: 400
    lineHeight: 1.1
  title:
    fontFamily: "'Atkinson Hyperlegible', system-ui, sans-serif"
    fontSize: "1.3rem"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "'Atkinson Hyperlegible', system-ui, sans-serif"
    fontSize: "clamp(1.05rem, 0.95rem + 0.4vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "'Atkinson Hyperlegible', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    lineHeight: 1.2
  numeral:
    fontFamily: "'Lilita One', 'Trebuchet MS', sans-serif"
    fontSize: "2.2rem"
    fontWeight: 400
    lineHeight: 1
rounded:
  sm: "10px"
  md: "14px"
  lg: "16px"
  xl: "20px"
  slot: "22px"
  dialog: "26px"
  pill: "999px"
  round: "50%"
spacing:
  xs: "0.3rem"
  sm: "0.6rem"
  md: "0.8rem"
  lg: "1.2rem"
  xl: "2rem"
  page-x: "clamp(1rem, 4vw, 3.5rem)"
  grid-gap: "clamp(1rem, 2vw, 1.75rem)"
components:
  top-bar:
    backgroundColor: "{colors.tomato}"
    textColor: "{colors.white}"
    padding: "0.9rem clamp(1rem, 4vw, 3.5rem)"
  tab:
    backgroundColor: "rgb(255 255 255 / 0.2)"
    textColor: "{colors.white}"
    rounded: "{rounded.md}"
    typography: "{typography.numeral}"
    height: "3.2rem"
    width: "4.4rem"
  tab-current:
    backgroundColor: "{colors.white}"
    textColor: "{colors.tomato-deep}"
  slot-empty:
    backgroundColor: "rgb(246 250 255 / 0.55)"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.slot}"
    padding: "1.2rem"
    height: "15rem"
  slot-next:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.slot}"
  slot-done:
    backgroundColor: "rgb(29 42 91 / 0.08)"
    rounded: "{rounded.slot}"
  sticker:
    backgroundColor: "{colors.sticker-tomato}"
    textColor: "{colors.white}"
    rounded: "{rounded.xl}"
    padding: "1rem"
  play-chip:
    backgroundColor: "{colors.tomato-deep}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    height: "2.8rem"
  button-primary:
    backgroundColor: "{colors.tomato-deep}"
    textColor: "{colors.white}"
    rounded: "{rounded.lg}"
    height: "3.4rem"
    padding: "0 1.5rem"
  button-primary-disabled:
    backgroundColor: "{colors.muted-ink}"
    textColor: "{colors.white}"
  button-ghost:
    backgroundColor: "rgb(29 42 91 / 0.1)"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.lg}"
    height: "3.4rem"
    padding: "0 1.5rem"
  dialog:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.dialog}"
    padding: "1.8rem"
    width: "min(92vw, 30rem)"
  input-text:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.lg}"
    height: "3.6rem"
    padding: "0 1.2rem"
  avatar:
    textColor: "{colors.white}"
    rounded: "{rounded.round}"
    size: "3.2rem"
  avatar-large:
    textColor: "{colors.white}"
    rounded: "{rounded.round}"
    size: "7rem"
  swatch:
    rounded: "{rounded.round}"
    size: "3.4rem"
---

# Design System: Maty

Status: first build of the world, from the home / course-album surface (Operate mode). Module titles, module counts and the sticker set are provisional examples, not curriculum. The finish review is pending screenshots; nothing here has been visually verified yet.

## Overview

**Creative North Star: "The Sticker Album"**

Each course is an album page; each module is a numbered slot; mastering a module pastes a die-cut sticker into it. The page is pale album blue, the chrome is a tomato-red bar, the ink is navy, and colour arrives mostly as stickers the child has earned. It is warm and playful without being loud: one big colour field (the bar), quiet paper, and a small number of saturated stickers.

This is a product UI for 6 to 12 year olds, so the world is deliberately limited. It lends type, palette, density and exactly one signature move (the sticker peel). Controls (tabs, buttons, inputs, dialog) stay standard, legible and predictable. Do not build every new surface out of paper scraps, tape and stickers.

Rewards recognise effort. A sticker appears when a module is mastered, never as a speed prize. Maths content always outranks decoration.

**Key Characteristics:**
- Pale blue page, white-blue paper, navy ink, tomato bar; saturated colour only on stickers and the profile avatar.
- Lilita One for titles, numerals and tab labels; Atkinson Hyperlegible for everything read.
- Large type (body is at least 1.05rem), thick strokes (4px outlines, 4 to 8px borders), generous radii (14 to 26px).
- Three slot states carried by outline, fill and one felt-tip circle, never by colour alone.
- Motion is short, eased out, and fully removed under reduced motion.
- All copy in Spanish (es-ES), short and simple.

## Colors

A cool blue page and navy ink with one hot accent (tomato) and a small set of sticker colours; sun yellow is a rare highlight.

### Primary
- **Tomato** (#e4402f): the top bar fill and the felt-tip circle on the next slot. Large flat field, used once per screen as chrome.
- **Deep Tomato** (#b92c1e): every filled action (primary button, play chip), the next slot's number, and text on the current tab. Chosen darker than Tomato so white text stays legible on it.
- **Pressed Tomato** (#8a1f14): the underside of the primary button only.

### Secondary
- **Sun** (#ffb800): text-selection highlight and one entry of the profile swatch set. Not a surface fill.

### Tertiary (sticker tints, assigned by slot index, six in rotation)
- **Sticker Tomato** (#cf3322), **Amber** (#a96a00), **Grass** (#167f45), **Violet** (#5b3fd9), **Sky** (#0a6aa8), **Pink** (#c7307e): each is darkened enough to carry white numerals and title. They are for stickers only.
- Profile swatches are a separate, brighter set (#e4402f, #ffb800, #1fa95b, #5b3fd9, #0e86d4, #e8479a) kept in `src/data.ts`; they tint the avatar and are user-chosen, so they are not part of the token palette.

### Neutral
- **Album Blue** (#ddebff): the page background.
- **Paper** (#f6faff): raised surfaces (active slot, dialog, inputs).
- **Ink Navy** (#1d2a5b): all primary text, focus rings, selection text. Also the base for every shadow, as rgb(29 42 91 / alpha).
- **Soft Ink** (#3e4d85): secondary text, input borders.
- **Muted Ink** (#5f6c9c): placeholder text and the disabled primary fill.

### Named Rules
**The Earned Colour Rule.** Saturated colour beyond the bar and one accent belongs to stickers the child has earned. An empty or pending state is never coloured.
**The Navy Shadow Rule.** Shadows, scrims and dashed outlines are tints of Ink Navy, never neutral grey or black.

## Typography

**Display Font:** Lilita One (with Trebuchet MS, sans-serif), self-hosted via @fontsource
**Body Font:** Atkinson Hyperlegible (with system-ui, sans-serif), self-hosted via @fontsource

**Character:** A chunky, friendly display face for things she looks at (titles, numbers, tab labels), paired with a face designed for low-vision legibility for things she reads. Only one weight of Lilita One exists; do not synthesize bold.

### Hierarchy
- **Display** (Lilita One 400, clamp(2.4rem, 5vw, 3.75rem), 1.05): the page `h1`, balanced wrap.
- **Logo hero** (Lilita One, clamp(3.5rem, 8vw, 5.5rem), 1, Tomato): wordmark on the profile screen. In the bar the wordmark is 2.4rem.
- **Headline** (Lilita One, 2.2rem, 1.1): dialog heading.
- **Numeral** (Lilita One, 2.2rem to 2.4rem, 1): slot and sticker numbers (zero-padded, "01"); tabs use 1.6rem.
- **Title** (Atkinson 700, 1.3rem, 1.2, max 12ch, balanced): module name inside a slot. Sticker caption is 1.1rem at 13ch.
- **Body** (Atkinson 400, clamp(1.05rem, 0.95rem + 0.4vw, 1.25rem), 1.45): running text; lead line capped at 40ch.
- **Label** (Atkinson 700, 1rem): buttons, legends, footnotes. Input text is 700 at 1.5rem.

### Named Rules
**The Readable Floor Rule.** Nothing a child must read is below 1rem. Small captions (0.95rem) are allowed only for repeated meta such as "3 cromos".
**The Numbers Are Display Rule.** Numerals that name a place (slot number, course, sticker number) are Lilita One; numerals inside maths content are Atkinson, so digits stay unambiguous.

## Layout

A sticky bar over a centred main column (max 96rem) with fluid horizontal padding clamp(1rem, 4vw, 3.5rem). Album grid is `repeat(auto-fill, minmax(min(100%, 15rem), 1fr))` with a fluid gap of clamp(1rem, 2vw, 1.75rem): about four columns on desktop, two on a narrow tablet. Vertical rhythm comes from rem steps of 0.3, 0.6, 0.8, 1.2, 2 and 2.5rem; do not introduce new steps casually.

The bar is a wrapping flex row: logo, tabs, profile chip pushed right. Below 900px the tabs drop to their own full-width scrolling row. The profile-choice screen is a single centred column filling 100dvh. Target is desktop and tablet; phone is not a named target.

Touch targets: every interactive control is at least 48px (3rem). Tabs are 3.2rem high, buttons 3.4rem, inputs 3.6rem, swatches 3.4rem, slots 15rem.

### Named Rules
**The 48 Rule.** No tappable thing under 3rem in either dimension. New components start from 3.2rem.

## Elevation & Depth

Mostly flat paper on a flat page, with soft navy-tinted shadows used to make things lift off the page: the bar, the next slot, stickers, the dialog. Depth reads as "stuck on", so shadows are low-offset and wide-blurred with negative spread.

### Shadow Vocabulary
- **Bar** (`0 6px 16px -6px rgb(29 42 91 / 0.35)`): under the sticky bar.
- **Next slot** (`0 10px 20px -12px rgb(29 42 91 / 0.5)`): lifts the active slot off the page.
- **Sticker** (`0 10px 14px -6px rgb(29 42 91 / 0.45)`): resting sticker.
- **Sticker peeled** (`0 34px 32px -10px rgb(29 42 91 / 0.45)`): only at the start of the peel animation.
- **Avatar large** (`0 8px 14px -6px rgb(29 42 91 / 0.4)`).
- **Dialog** (`0 30px 60px -20px rgb(29 42 91 / 0.6)`) over a `rgb(29 42 91 / 0.55)` scrim.

### Named Rules
**The Stuck-On Rule.** A surface casts a shadow only if it is physically on top of something (sticker, dialog, bar). Resting empty slots cast none.

## Shapes

Generous and soft. Radii: 10px (focus ring), 14px (tabs), 16px (buttons, inputs), 20px (stickers), 22px (slots), 26px (dialog), full pill (play chip, profile chip), 50% (avatars, swatches). Outer containers are rounder than what sits inside them. Borders are thick: 4px dashed for empty slots and the add-profile avatar, 4px solid for inputs and avatars, 8px white for the sticker's die-cut edge, 6px for the large avatar. The felt-tip circle is a hand-drawn closed oval, 6px round-capped stroke in Tomato.

## Components

Standard controls, one signature element.

### Top bar and course tabs
Tomato sticky bar, white text, wordmark left, tabs 1.º to 6.º, profile chip right. Tabs: 4.4rem by 3.2rem, 14px radius, Lilita 1.6rem, translucent white (0.2, hover 0.34) at rest; the current tab is solid white with Deep Tomato text and `aria-current="page"`. Active press scales to 0.95. Focus ring inside the bar is white. Tab row scrolls horizontally with scrollbar hidden. Each tab carries a screen-reader "Curso " prefix.

### Album slot (three states)
A full-width button, min-height 15rem, 22px radius, number in Lilita (muted navy 0.55), title in Atkinson bold. Hover lifts 3px; press scales 0.98.
- **Empty (pending):** 4px dashed navy outline (0.35 alpha), translucent paper fill.
- **Next:** solid Paper fill, no outline, navy shadow, number in Deep Tomato, a felt-tip circle drawn round it (inset -10px, draws on over 0.9s), and a Deep Tomato pill "Ver la animación" with a play triangle. Exactly one next slot per course.
- **Done:** faint navy-tint fill (0.08), number and title hidden visually (they repeat on the sticker), a sticker fills it.
Aria-label always states the slot number, title and state in words.

### Die-cut sticker and peel (signature move)
A tinted rounded rectangle inset 0.55rem in the slot, 8px white die-cut border, 20px radius, white Lilita number top-left, bold caption bottom-left, a white line motif (5rem, top-right), and a diagonal gloss highlight (115deg, 0.28 white). Rests tilted: -2.2deg, alternating to +2deg by slot parity. Tint rotates through six sticker colours by slot index. **Peel** (0.7s, ease-out-expo): when a module is first mastered the sticker starts raised (translate 14px -26px, scale 1.22, rotate -9deg, bigger shadow, 0.2 opacity) and settles flat into the slot. This is the one reward moment; reuse it for new achievements rather than inventing a second celebration.

### Buttons
- **Primary:** Deep Tomato fill, white bold text, 16px radius, 3.4rem high, 0 1.5rem padding. Pressing moves it down 3px. Disabled is Muted Ink fill. See not-canonized note on its under-edge.
- **Ghost:** navy at 0.1 alpha fill, navy text, same size and radius.
- **Play chip:** small Deep Tomato pill inside the next slot with an inline SVG triangle.
- Buttons sit in a wrapping row with 0.8rem gap; one primary per view.

### Dialog
Native `<dialog>` via showModal: Paper fill, 26px radius, 1.8rem padding, width min(92vw, 30rem), Lilita 2.2rem heading, navy scrim. Closes on backdrop click, Escape, or the ghost button. Currently a placeholder for the lesson.

### Profile avatar and picker
Avatar: circle, the child's chosen colour, white 4px ring, first letter of her name in Lilita. Large (7rem, 6px ring) on the who-is-playing screen, which tilts -2deg and lifts 4px on hover. The add-profile avatar is a dashed circle with an inline SVG plus. The colour picker is a fieldset of six 3.4rem radio swatches; checked shows a 4px navy outline, keyboard focus a dashed one.

### Inputs
Text input: Paper fill, 4px Soft Ink border, 16px radius, 3.6rem high, centred bold 1.5rem text, Muted Ink placeholder. Always has a real label (visually hidden is acceptable when the legend/heading names it). Max length 16 for names.

### Focus and motion
Focus-visible: 4px navy outline, 3px offset, 10px radius (white inside the bar). Easing is a single curve, `cubic-bezier(0.16, 1, 0.3, 1)`; durations 0.2s (state), 0.25s (lift), 0.4s (view entrance: fade and 8px rise), 0.7s (peel), 0.9s (pen draw). Under `prefers-reduced-motion: reduce` all animation and transition durations collapse to ~0 and the pen-draw and view entrance are not applied.

## Do's and Don'ts

### Do:
- **Do** reward finishing, effort and returning; show progress as "N de M cromos pegados", never as speed or ranking.
- **Do** keep each screen calm: one dominant colour field, one primary action, one next step.
- **Do** carry state in more than colour: dashed vs solid, the felt-tip circle, words in aria-labels and visible text.
- **Do** use inline SVG for icons (play triangle, plus, sticker motifs) with `aria-hidden` and a text equivalent.
- **Do** keep all touch targets at least 48px and honour `prefers-reduced-motion` for every new animation, giving the end state without the movement.
- **Do** write short, warm Spanish (es-ES) addressed to "tú"; use "cromo", "hueco", "álbum" consistently.
- **Do** reuse the sticker peel for achievements and sharing, and tint-with-navy for every new shadow.
- **Do** let new surfaces (lesson animation, exercises, achievements, profile) use the world only for type, palette, density and the peel; build their controls from the standard components above.

### Don't:
- **Don't** use emoji or glyph characters as icons or decoration.
- **Don't** build a progress-bar card grid with a green button; colour does not signal "correct" on the album.
- **Don't** add timers, streak pressure, leaderboards or "fastest" language.
- **Don't** colour empty or pending slots, and don't use sticker colours for chrome or buttons.
- **Don't** put maths content on tilted, taped or textured surfaces; the world stops at the album.
- **Don't** use pure black or grey shadows, or text under 1rem for anything she must read.
- **Don't** add a second display face or synthesize a bold Lilita One.
- **Don't** treat the current module titles, their counts or the sticker set as curriculum; they are provisional examples.

### Not canonized (defects the build carries)
- The primary button's hard offset under-edge (`0 5px 0 #8a1f14`) is a solid offset shadow outside a neobrutalist world; do not copy it to new controls. Pressed Tomato exists only because of it.
- The play chip is 2.8rem high, under the 48 Rule; new chips start at 3rem.
- The page footnote "Módulos de ejemplo" is a provisional placeholder, not a pattern.
