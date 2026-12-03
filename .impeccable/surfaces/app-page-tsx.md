---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["app/layout.tsx","app/about"]
---

# Surface brief: site-wide redesign (home leads)

Scope: whole site. Home and /about are Persuade surfaces; posts, papers and compendium notes are Read; the archives are Operate.
Audience: people sizing up Victor as the technical lead of Tesar and Daedalus (customers, investors, research peers, engineers), then readers who arrive for one post or paper.
Action: contact via victor.bona@hotmail.com (mailto), with LinkedIn and X secondary.
Constraints:
- Dark only. The ANSI / terminal style is user-pinned and stays.
- Keep every route and the observability.
- Roles are stated by Victor: CTO & Co-founder at Tesar, CEO & Founder of Daedalus. Nothing else about either company is invented.

## Direction contract

THESIS: The site is one synthetic infrastructure site drawn live in characters: terrain, a benched pit, a pipeline, a powerline, field marks and a satellite pass. Glyph density is light. It refuses the dark portfolio with a photo hero and a card grid, and it refuses a decorative canvas that says nothing about the work: every layer is one track of the body of work with its real count.

OWN-WORLD:
- Ground is green-tinted near-black (#020604, panels #08110c); text #d8e8de, dim #6f8f7c.
- Phosphor carries the terrain in three steps (#2a7a4c, #3fb56d, #4dff8f) and still means live.
- Two channels shared with the Daedalus site: copper #d07532 is software, verdigris #5cc3a6 is research.
- Scenes are strict monospace grids in pure ASCII; the luminance ramp `.,:;-=+*#%@` is the only shading. Square corners, hairline rules, mono for machine data, sans for prose.

STORY: The visitor reads two roles in one line, sees a site of the kind Tesar monitors being drawn in front of them, learns from the legend that its layers are 21 systems, 7 papers, 45 posts and 170 notes, and either contacts Victor or opens a track.

FIRST VIEWPORT:
- Left half: the headline "CTO at Tesar. Founder of Daedalus." at display scale, one sentence of context, the lit `$ contact` command.
- Right half: the live glyph scene, 92 by 32 cells sized to the column, rotating slowly, with a four-cell legend below it (glyph swatch, track, count) that links to each archive.
- Signature interaction: hovering or focusing a legend cell isolates that layer; every other layer falls to the darkest ground tone.
- Motion grammar: one camera orbit at 10 frames a second, on every scene, paused off screen, by the shared pause control and under reduced motion. Inner pages each run a different instrument tied to Tesar or Daedalus (corridor, search, contour, strata, globe, radar); posts and papers grow their own terrain from the slug.

FORM: ASCII live scene render (catalog challenger medium-native-ascii-live-scene-render), chosen by the user over the assigned grounded direction (alignment sheet) and the two-channel refinement. Seed key 77c87eb6. Code-led build.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
