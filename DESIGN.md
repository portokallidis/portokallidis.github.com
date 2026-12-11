---
name: Nick Portokallidis’s portfolio
description: An ink portrait, serif headlines and ruled project lists on warm white paper.
colors:
  paper: "#fcfbf8"
  ink: "#232522"
  muted: "#565b56"
  rule: "#c9cac2"
  accent: "#304a9e"
typography:
  display: { fontFamily: '"Instrument Serif", Georgia, serif', fontSize: "clamp(57px, 7.6vw, 115px)", fontWeight: 400, lineHeight: 0.96, letterSpacing: "-.025em" }
  heading: { fontFamily: '"Instrument Serif", Georgia, serif', fontSize: "clamp(40px, 4.7vw, 68px)", fontWeight: 400, lineHeight: 1.05, letterSpacing: "-.025em" }
  title: { fontFamily: '"Instrument Serif", Georgia, serif', fontSize: "clamp(37px, 4vw, 59px)", fontWeight: 400, lineHeight: 1.06, letterSpacing: "-.025em" }
  body: { fontFamily: '"DM Sans", sans-serif', fontSize: "100%", fontWeight: 400, lineHeight: 1.55 }
  metadata: { fontFamily: '"IBM Plex Mono", monospace', fontSize: ".72rem", fontWeight: 500, lineHeight: 1.5, letterSpacing: ".06em" }
  action: { fontFamily: '"DM Sans", sans-serif', fontSize: ".99rem", fontWeight: 600, lineHeight: 1.2 }
spacing:
  gutter: "clamp(20px, 5.2vw, 82px)"
  section-top: "clamp(48px, 5.7vw, 87px)"
components:
  action-link: { backgroundColor: "transparent", textColor: "{colors.ink}", typography: "{typography.action}", padding: ".54em 1.08em" }
  navigation-link: { textColor: "{colors.ink}" }
  text-link: { textColor: "{colors.ink}" }
  practice-strip: { textColor: "#4a5049" }
  project-row: { textColor: "{colors.ink}", padding: "clamp(17px, 1.8vw, 27px) 0" }
  field-select: { backgroundColor: "transparent", textColor: "{colors.ink}", padding: ".36rem 1.4rem .36rem .7rem" }
---

# Nick Portokallidis’s portfolio

## Overview

**Ink portrait on warm paper**

Fabian Irsara’s spare, portrait-first introduction informs the homepage. Nick’s ink drawing sits above a first-person greeting on a plain warm-white background. The project rows pair his contribution with a small illustration of the work.

- The bare NP monogram links home.
- The frameless portrait shows the paper through its transparent edges.

## Colors

Use ink for headlines, muted gray for supporting text and a fine gray rule between records. Blue marks punctuation, directional arrows, inline links and dashed keyboard focus.

## Typography

Set headings in Instrument Serif at regular weight and italicize Nick’s name in the greeting. DM Sans carries paragraphs, navigation and actions. IBM Plex Mono sets practice areas and uppercase metadata.

## Layout

Center the content within 1056px. Give the homepage introduction 41 characters of measure and case-study prose 66. At 690px and below, the experience links become rows and the case-study index moves above the article. The project list keeps its thumbnails to the right of the copy.

## Elevation & Depth

Draw the action face with a thin ink border and a transparent interior. The solid right and bottom walls form the angled shadow, projecting 9px right and 7px down. The right wall uses ink, and the bottom wall uses an opaque mix of ink and paper. On press, the walls compress to 1.8px by 1.4px at the same angle.

## Components

- Underline the current navigation link. Give supporting links a stroked arrow and primary actions an outlined button with a solid angled shadow.
- Run the four practice areas in a 48-second loop with a keyboard-operable Pause and Resume text control. Reduced motion shows one wrapping line of labels.
- Pair each selected project with a desaturated illustration. In the full index, a field selector sits above ruled rows of names, descriptions and dates.

## Do's and Don'ts

- **Do** keep the action link and its pointer target stationary while the button face moves.
- **Don't** number the experience links.
