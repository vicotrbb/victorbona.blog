---
name: Victor Bona
description: One synthetic infrastructure site drawn in characters on phosphor glass; every layer of the scene is a track of the body of work.
colors:
  bg: "#020604"
  panel: "#08110c"
  line: "#15241b"
  line-strong: "#1f5c3a"
  rule: "#2a7a4c"
  ground: "#3fb56d"
  lit: "#4dff8f"
  copper: "#d07532"
  verd: "#5cc3a6"
  text: "#d8e8de"
  dim: "#6f8f7c"
  warn: "#e8c45c"
  syntax-mint: "#8fe8b4"
  syntax-teal: "#6fd8c8"
  syntax-sage: "#b4dcc4"
typography:
  display:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.9rem, 3.9vw, 3.25rem)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2rem, 4vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.375
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.0625rem, 1rem + 0.25vw, 1.125rem)"
    fontWeight: 400
    lineHeight: 1.7
  command:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
  label:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "\"tnum\" 1"
  glyph:
    fontFamily: "ui-monospace, SF Mono, Menlo, Consolas, monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1.05
rounded:
  none: "0px"
spacing:
  shell-x-sm: "16px"
  shell-x-md: "24px"
  shell-x-lg: "32px"
  row-y: "12px"
  section: "96px"
  max-shell: "80rem"
  measure: "68ch"
components:
  contact-hero:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.lit}"
    typography: "{typography.command}"
    rounded: "{rounded.none}"
    padding: "12px 20px"
  contact-hero-hover:
    backgroundColor: "{colors.lit}"
    textColor: "{colors.bg}"
  contact-inline:
    textColor: "{colors.lit}"
    typography: "{typography.command}"
  nav-address:
    textColor: "{colors.dim}"
    padding: "12px 12px"
  nav-address-current:
    textColor: "{colors.text}"
  terminal-key:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.dim}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "4px 8px"
    height: "32px"
  mono-tag:
    textColor: "{colors.dim}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "2px 6px"
  panel:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.none}"
    padding: "16px"
  terminal:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.text}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
  glyph-scene:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.rule}"
    typography: "{typography.glyph}"
  legend-cell:
    textColor: "{colors.dim}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "12px 12px"
  legend-cell-active:
    textColor: "{colors.text}"
  kind-system:
    textColor: "{colors.copper}"
    typography: "{typography.label}"
  kind-paper:
    textColor: "{colors.verd}"
    typography: "{typography.label}"
  kind-post:
    textColor: "{colors.dim}"
    typography: "{typography.label}"
---

# Design System: Victor Bona

## Overview

**Creative North Star: "The Glyph Twin"**

The site is a digital twin of one synthetic infrastructure site, drawn on a character grid: rolling terrain, a benched pit, a pipeline, a powerline, field marks and a satellite pass. Glyph density is light, so the picture is shaded with nothing but the ramp `.,:;-=+*#%@`. Each layer of the scene is one track of the body of work and carries its real count: the built assets are the systems, the satellite is the papers, the field marks are the posts, the terrain itself is the compendium. The site is a block cut out of the ground, with strata on its cut faces. Every scene is live: the home hero draws the whole site, and each inner page runs its own instrument from the two companies: an inspection pass along a pipeline and powerline (systems), a search tree where one branch survives to qed (papers), a survey sweep over a contour map with the posts as marks (writing), a core drilled through nine strata (compendium), an orbit around the planet (profile), and a radar sweep that finds nothing (404). Posts seed their own contour map and papers their own search from the slug.

Around the scene the page stays an operator's readout. The ground is green-black glass, panels are square and ruled with hairlines, section headings are shell commands, and the only ornament is data: counts, statuses, dates and page addresses. Two speeds share the world. Decision surfaces (home, profile) read in seconds through a two-sentence headline, the scene with its legend, and a lit `contact` command. Reading surfaces (posts, papers, compendium notes) drop to a calm sans column at a 68ch measure, with mono kept to metadata. Dark is the only theme.

**Key Characteristics:**
- One scene, many views: live everywhere: the full scene on the home hero, a different instrument on each archive, the profile and the 404, a slug-seeded one on each post and paper.
- Green-tinted near-black ground; phosphor in three steps carries the terrain, and the brightest step still means live.
- Two channel colours: copper marks software, verdigris marks research.
- Square corners and 1px hairline rules everywhere; depth comes from tone, not shadow.
- Status is drawn by stroke: solid for live, dashed for maintained, dotted for archived.
- Mono for machine data and commands, a clean grotesk for prose and headings, the platform mono for the scenes.
- Teletext page addresses (P100 to P600) and a terminal (Cmd/Ctrl K, or `:`) as navigation.

## Colors

Phosphor green in three steps over green-tinted neutrals, two channel colours for kind of work, one amber for faults.

### Primary
- **Phosphor** (lit): the lit state. Current nav address code, the `$` prompt on command headings, the `contact` command, live status text and strokes, `present` and the open role tick on the profile timeline, link underlines on hover, selection, focus outlines, the caret. Inside a scene it is the brightest terrain tone and the cell the satellite beam lands on.
- **Phosphor Mid** (ground): the terrain's body tone in glyph scenes and the compendium swatch in the legend. Not used for interface text.
- **Phosphor Low** (rule): the darkest scene tone and the default colour of every glyph. A layer that is not in focus falls back to it.

### Secondary
- **Copper** (copper): software. The pipeline, towers and cables in the scene, the systems swatch in the legend, and the word `system` in the KIND column of the status table.
- **Verdigris** (verd): research. The satellite and its beam, the papers swatch in the legend, and the word `paper` in the KIND column.

### Tertiary
- **Signal Amber** (warn): warning or degraded only. The 404 `panic:` and the `[pending]` placeholder markers on the profile and press pages.

### Neutral
- **Phosphor Glass** (bg): page ground.
- **Dark Panel** (panel): raised surfaces by tone: the profile readout, compendium sidebar, code blocks, Mermaid figures, the terminal dialog, the boot strip.
- **Hairline** (line): default 1px rule between rows, around panels, tags, the legend grid and code.
- **Afterglow** (line-strong): emphasised borders (terminal, headshot frame, timeline spine), maintained and archived strokes, the scrollbar thumb, blockquote rule.
- **Glass Text** (text): primary text, headings, link text, counts, and the field marks in the scene.
- **Dim Readout** (dim): secondary text, metadata, table headers, inactive nav and legend labels, list markers, the word `post` in the KIND column.
- **Syntax Mint / Teal / Sage**: sugar-high code highlighting only (classes; JSX literals and entities; properties). Keywords use Phosphor, strings use Signal Amber, comments and signs use Dim Readout.

### Named Rules
**The Lit Means Live Rule.** Outside a glyph scene, Phosphor marks only something live, current, actionable or focused. If it is not on, it is Glass Text or Dim Readout. Inside a scene the three phosphor steps are luminance, and the brightest one doubles as the cell the satellite is observing.

**The Two Channels Rule.** Copper marks software and Verdigris marks research, on this site and on the Daedalus site alike. They classify a kind of work. Neither is a company identity colour: the ventures table names Tesar and Daedalus in Glass Text and gives them no colour of their own.

**The Channels Classify Rule.** A channel colour appears only where a thing is being sorted into software or research: a scene layer, its legend swatch, a KIND cell. It is never a link colour, a hover colour, a heading colour or an accent. Writing has no channel and stays neutral.

**The Amber Is A Fault Rule.** Signal Amber appears only for warnings, faults and unfilled placeholders, never for decoration or emphasis.

## Typography

**Display Font:** Schibsted Grotesk (with ui-sans-serif, system-ui)
**Body Font:** Schibsted Grotesk
**Label/Mono Font:** Martian Mono, variable (with ui-monospace)
**Scene Font:** the platform monospace (ui-monospace, SF Mono, Menlo, Consolas)

**Character:** A crisp, slightly technical grotesk carries every human sentence; Martian Mono carries every machine fact. Because Martian Mono is variable, "lit" is heavier: active labels and prompts step up to weight 700 to 760. The scenes are not typography at all but a raster made of characters, so they use whatever monospace the device already has.

### Hierarchy
- **Display** (600, clamp(1.9rem, 3.9vw, 3.25rem), 1.04, -0.035em): the home headline, one sentence per line, lines never wrap. The profile name uses the same weight and tracking at clamp(2.4rem, 6vw, 4rem), 1.02.
- **Headline** (600, clamp(2rem, 4vw, 3rem), 1 to 1.1, -0.03em): archive, post and paper titles. Archive titles carry their page address (P400) inline in mono 0.875rem Dim Readout at the baseline.
- **Title** (600, 1.125rem to 1.5rem, snug, -0.01em to -0.015em): featured paper title, timeline roles. Row names in tables are sans 0.875rem, 1rem from sm.
- **Body** (400, clamp(1.0625rem, 1rem + 0.25vw, 1.125rem), 1.7, 68ch): the prose column. Prose h2 clamp(1.4rem, 1.2rem + 0.8vw, 1.75rem), h3 1.2em; all prose headings 600, 1.25, -0.015em. Intro lines under a headline are 1.125rem Dim Readout at a 40ch measure.
- **Command** (mono 600, 1rem, 1.5): section headings written as shell commands (`$ get work --sort-by=updated`), the prompt lit at 760.
- **Label** (mono 400, 0.75rem to 0.875rem, tabular numerals): dates, counts, status words, table headers, tags, nav codes, legend cells, the scene caption.
- **Glyph** (platform mono 400, 11px, 1.05, no wrapping): every scene scales its cell so the whole grid fills its box.

### Named Rules
**The Machine Speaks Mono Rule.** Dates, counts, statuses, addresses, identifiers, DOIs and commands are mono with tabular numerals. Sentences, titles and headings are sans. Never mix within one element.

**The Lit Is Heavier Rule.** Activation is shown by weight as well as colour: the current nav code and the focused legend cell go bold, the command prompt sits at 760.

**The Platform Grid Rule.** Glyph scenes are set in the platform monospace, never in Martian Mono, and in pure ASCII. The grid depends on every cell having the same advance; a webfont that loads late or a character outside ASCII breaks the picture.

## Layout

A single shell, max 80rem, with horizontal padding of 16px, 24px from sm, 32px from lg. Sections on home stack with 96px between them (80px on the profile). Reading text holds a 68ch measure; compendium notes let tables, code and diagrams take the full column while text keeps the measure.

The home hero is an even two-column split from md with a 40px gutter: headline, intro and commands on the left, the scene with its legend and caption on the right. Below md the scene stacks under the text. The scene is always shown whole: its cell size follows the column width, and below 640px it switches to a coarser grid (60 by 24 cells instead of 92 by 32) so the cells stay readable. The server sends the first frame of both grids, so the scene is complete and its height settled before any script runs.

Inner pages place a scene block (54 by 24 cells, at most 26rem wide): beside the header text on archives and papers, beside the readout on the profile, between the message and the commands on the 404, above a post title. Below the md breakpoint it stacks under the text, centred.

Archives are full-width ruled lists: each row sits between 1px top rules with 12px (tables) to 24px (system rows) vertical padding. Compendium uses a sidebar grid at 64rem (13 to 17rem sidebar, sticky at 1.5rem). The nav address row scrolls horizontally on narrow screens and keeps the current page in view.

### Named Rules
**The Scene Is A Block Rule.** A glyph scene always has its own row or column. It never sits behind body text, under a heading, or as a page background.

## Elevation & Depth

Flat. Depth is tonal: Dark Panel on Phosphor Glass, bounded by a hairline. Rows are separated by rules, never by cards. Glyph scenes are flat too: their depth is drawn, by the luminance ramp and by nearer cells overwriting farther ones, with no glow or blur.

### Shadow Vocabulary
- **Terminal lift** (`box-shadow: 0 24px 64px -12px rgb(0 0 0 / 0.8)`): the terminal dialog only, over a 72% ground backdrop.
- **Prompt glow** (`text-shadow: 0 0 10px rgb(77 255 143 / 0.6)`; the hero contact command uses 0 0 14px at 0.55): terminal `$` prompts and the hero contact command.

### Named Rules
**The Glow Is Rationed Rule.** Glow exists only on the hero contact command and the terminal prompt. Never on a glyph scene, never behind body text, never on reading surfaces.

## Shapes

Square: 0px radius on panels, buttons, tags, code, dialogs, legend cells and the terminal key. Borders are 1px. Status strokes are short horizontal rules (24px wide) drawn solid, dashed or dotted; the profile timeline is a 1px spine with 12px ticks. The only pictorial shapes on the site are the ones the character grid draws.

## Components

### Glyph Scene (signature)
One renderer draws every scene from a height field: terrain sampled at about 1.6 points per cell, lit from one side, quantised into the eleven-step ramp `.,:;-=+*#%@`, with a pit whose depth is stepped into benches. Four layers sit on it, one per track.

- **Compendium, the terrain:** ramp characters in Phosphor Low, Mid and full Phosphor by luminance.
- **Systems, the built assets:** a pipeline of `=`, a powerline of `|` towers capped `T`, cables of `~`, all Copper.
- **Writing, the field marks:** `+` in Glass Text, one per post, placed by a fixed walk so they never move between renders.
- **Papers, the satellite pass:** `<o>` crossing the top of the grid in Verdigris, with a `:` beam down to the first thing it meets, which lights to Phosphor.

Focusing a layer drops every other layer to Phosphor Low. Scenes are decoration that carries data already present as text nearby, so every scene is hidden from assistive technology and cannot be selected.

**Named scenes.** Systems, papers, writing and compendium archives each show the site from their own angle with their own layer in focus. The profile shows the unfocused site under a passing satellite. The 404 shows the whole site small and far away. Each post and paper grows its own terrain from its slug, terrain only.

### Scene Legend and Controls (home)
A 2 by 2 hairline grid under the live scene, one cell per track: the glyph that draws the layer in its scene colour (`=` Copper, `<o>` Verdigris, `+` Glass Text, `#` Phosphor Mid), the track name in mono 0.75rem Dim Readout, and the real count right-aligned in Glass Text. Each cell links to its archive. Hover or keyboard focus isolates that layer in the scene and steps the cell to bold Glass Text. Below the grid a mono caption names the scene and a plain text control reads `pause` or `resume`.

**Motion.** Every scene is redrawn 10 times a second. On home, one slow camera orbit: the satellite crosses and its beam lands on the site, flow runs down the pipeline, a signal runs along the wires, and a field mark reports in now and then. A scene stops when it leaves the viewport and when paused; the pause switch is shared by every scene and remembered. Under reduced motion nothing starts, the first frame stands as a still, the pause control is not shown, and legend isolation still works.

### Contact Command
The primary action, written as a command: `$ contact`.
- **Hero:** mono 600 at 1.125rem, Phosphor text with prompt glow, 1px Phosphor border, 12px 20px padding, square. Hover inverts: Phosphor fill, black text, glow removed.
- **Inline:** mono 600 Phosphor text followed by the address in Dim Readout 400; hover underlines (1px, 4px offset). Used on the profile, the footer and the 404.

### Command Headings
Section headings are shell commands in Command type, the `$` lit and hidden from assistive tech. Secondary navigation follows the same idiom (`$ cd /about`) in Dim Readout mono 0.875rem, brightening to Glass Text on hover.

### Status Table and Ventures Table
Mono tables, capitalised column headers in Dim Readout 400, rows split by 1px Hairline top rules with 12px vertical padding. Names are sans Glass Text with a 1px Phosphor underline on hover.
- **Status table** (NAME, KIND, STATUS, UPDATED): KIND is the channel word: `system` in Copper, `paper` in Verdigris, `post` in Dim Readout. Status is a 24px Status Stroke followed by the word: live in Phosphor, maintained in Glass Text, archived in Dim Readout. Dates right-aligned, tabular. KIND is hidden below sm.
- **Ventures table** (NAME, ROLE, KIND): company name in sans 600 linking out, role in Glass Text, description in Dim Readout. No channel colour. Below sm the description moves under the name.

### Mono Tags
1px Hairline border, 2px 6px padding, mono 0.75rem Dim Readout, square. Topic tags in post metadata are plain Dim Readout links that underline on hover.

### Navigation
Wordmark `victor-bona` in mono 600 left; page addresses as `P100 Home` pairs (mono code 0.75rem plus sans label 0.875rem), P100 Home to P600 Compendium. Default Dim Readout; hover Glass Text; current gets a 1px Phosphor bottom border, Glass Text label and a bold Phosphor code. A mono `search` link and the terminal key sit right; the key is a 32px minimum square-cornered box with a Hairline border, showing Cmd K or Ctrl K.

### Panels
Dark Panel fill with a 1px Hairline, square, 16px padding. Used for code, Mermaid figures, the compendium sidebar and the profile readout, a two-column key and value list in mono 0.875rem with a dashed Hairline where identity rows end and counts begin.

### Terminal
A native dialog in Dark Panel with an Afterglow border and the terminal lift shadow, opened with Cmd/Ctrl K or `:`. It unrolls with a 180ms clip-path reveal (cubic-bezier(0.16, 1, 0.3, 1)) when motion is allowed. The glowing `$` and lit caret mark the focused line in place of an outline.

### Boot Line
A one-time, first-visit strip overlaying the top of the page in Dark Panel, typing `boot: ... ready` in mono 0.75rem within 1.1s, then fading over 400ms. Under reduced motion it shows one static frame.

## Do's and Don'ts

### Do:
- **Do** reserve Phosphor, outside a scene, for live, current, actionable or focused things.
- **Do** use Copper for software and Verdigris for research wherever a thing is sorted by kind, and nowhere else.
- **Do** draw new scene content with the same renderer, the same ramp `.,:;-=+*#%@` and the same four layers, and give each layer its real count.
- **Do** keep every scene hidden from assistive technology, with the same facts present as text beside it.
- **Do** draw status with the stroke grammar: solid live, dashed maintained, dotted archived.
- **Do** write section headings and secondary actions as shell commands with a lit `$`.
- **Do** keep corners at 0px and borders at 1px.
- **Do** put dates, counts and identifiers in Martian Mono with tabular numerals.
- **Do** gate every animation behind prefers-reduced-motion: no-preference.

### Don't:
- **Don't** stack glyph scenes: one per page, except the profile, where each company carries its own beside the station. Never run one faster than 10 frames a second.
- **Don't** place a scene behind body text or use it as a page background.
- **Don't** set a scene in Martian Mono or use characters outside ASCII in one.
- **Don't** give Tesar or Daedalus a colour, and don't use Copper or Verdigris as an accent.
- **Don't** add glow outside the hero contact command and the terminal prompt.
- **Don't** use Signal Amber for anything but warnings, faults and pending placeholders.
- **Don't** add a light theme.
- **Don't** separate content with cards or drop shadows; use rules and tonal panels.
- **Don't** set prose, titles or headings in mono.
