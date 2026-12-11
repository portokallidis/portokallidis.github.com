---
name: Nick Portokallidis’s portfolio
description: A classic desktop with gray beveled windows on teal coastal wallpaper.
colors:
  desktop: "#14686c"
  shell: "#d3d5ce"
  paper: "#eeeee4"
  ink: "#1c282b"
  blue: "#163c9d"
  light: "#fffef2"
  focus: "#122f80"
  key-face: "#d5d8d1"
  primary-key-face: "#ffda73"
  current-key-face: "#c1cdeb"
  rolling-type: "#d0f9a2"
typography:
  first-name: { fontFamily: '"Jersey 25", monospace', fontSize: "clamp(83px, 8.5vw, 137px)", fontWeight: 400, lineHeight: 0.8, letterSpacing: "-.015em" }
  titlebar: { fontFamily: '"Jersey 25", monospace', fontSize: "clamp(22px, 2vw, 30px)", fontWeight: 400, lineHeight: 1.08 }
  key: { fontFamily: '"Jersey 25", monospace', fontSize: "clamp(1.55rem, 2.2vw, 2rem)", fontWeight: 400, lineHeight: 1.05 }
  body: { fontFamily: '"DM Sans", sans-serif', fontSize: "100%", fontWeight: 400, lineHeight: 1.5 }
  metadata: { fontFamily: '"IBM Plex Mono", monospace', fontSize: ".75rem", fontWeight: 500, lineHeight: 1.5, letterSpacing: ".025em" }
spacing:
  gutter: "clamp(18px, 5.2vw, 82px)"
  window-pad: "5px"
components:
  button: { backgroundColor: "{colors.key-face}", textColor: "{colors.ink}", typography: "{typography.key}", padding: ".29em .85em" }
  primary-key: { backgroundColor: "{colors.primary-key-face}", textColor: "{colors.ink}", typography: "{typography.key}", padding: ".29em .85em" }
  current-nav-key: { backgroundColor: "{colors.current-key-face}", textColor: "{colors.ink}", padding: ".24em .77em" }
  intro-window: { backgroundColor: "{colors.shell}", padding: "{spacing.window-pad}" }
  project-row: { backgroundColor: "{colors.paper}", textColor: "{colors.ink}", padding: "clamp(14px, 1.7vw, 25px) 1rem" }
  field-select: { backgroundColor: "#faf9ed", textColor: "{colors.ink}", padding: ".35rem 1.5rem .35rem .7rem" }
  rolling-text: { textColor: "{colors.rolling-type}" }
---

# Nick Portokallidis’s portfolio

## Overview

**Classic desktop**

Nick introduces himself in an open window on coastal wallpaper. Project stories and contact details use the same familiar desktop controls.

- The black NP monogram stands alone in the toolbar.
- The ink portrait sits directly on the wallpaper with its transparent edges visible.

## Colors

Gray window frames surround lighter reading panes. Cobalt title bars run from `#163391` through `#2349a9` to `#3a64bd`. Yellow keys mark “See my work” and “Email me.” Pale blue identifies the current navigation item.

## Typography

Locally served Jersey 25 sets the name, headings, keys, and rolling text. DM Sans carries sentences and links in running text. IBM Plex Mono sets fields, dates, and role labels in uppercase.

## Layout

The centered frame tops out at 1232px. On wider screens, the introduction and portrait share a row, with a publications shortcut in the upper right. At 680px and below, the portrait and shortcut sit beneath the introduction, and the experience links and project windows stack.

## Elevation & Depth

Window frames have a 2px beveled border and a hard shadow cast down and right. Main buttons have distinct right and bottom faces projecting 14px across and 12px down, followed by a 5px diagonal shadow. On press, the cap travels 12px right and 10px down, leaving 2px walls and a 1px shadow. At 680px and below the projection starts at 9px by 8px. Hover-capable pointers lift the cap by 2px. Keyboard focus draws a 3px dashed outline.

## Shapes

Windows, keys, and inset fields have square corners. Folder, profile, mail, document, and window icons use a crisp 24 × 24 pixel grid. Directional links use a separate stroked arrow.

## Components

- Each raised key uses a stationary `.key` link or label. Its hit area includes both projecting walls. The inner `.key-cap` span carries the moving face, sides, and shadow.
- The introduction’s native disclosure rolls the window up to its title bar. Its minus changes to a plus when collapsed.
- The experience panel links each short description to the relevant work or publication. Selected projects use a folder title bar, a tinted ink illustration, Nick’s role, and a first-person summary.
- The dark scan-lined strip rolls the four practice areas over 44 seconds. A keyboard-operable control pauses and resumes it. Reduced motion presents a single wrapping list.
- The work index uses raised rows for project records and a native field selector in an inset panel.

## Do's and Don'ts

- **Do** leave room below and to the right of each raised key for its projecting sides and shadow.
- **Don't** remove the text labels from the Work, About, and Contact keys.
