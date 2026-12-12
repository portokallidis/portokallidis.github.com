---
name: Nick Portokallidis’s portfolio
description: An ink portrait, IBM Plex Mono and ruled project lists on warm white paper.
colors:
  paper: "#fcfbf8"
  ink: "#232522"
  muted: "#565b56"
  rule: "#c9cac2"
  accent: "#304a9e"
typography:
  display: { fontFamily: '"IBM Plex Mono", ui-monospace, monospace', fontSize: "clamp(2rem, 5.7vw, 4.25rem)", fontWeight: 400, lineHeight: 1.12, letterSpacing: "-.035em" }
  heading: { fontFamily: '"IBM Plex Mono", ui-monospace, monospace', fontSize: "clamp(1.75rem, 3.5vw, 3rem)", fontWeight: 400, lineHeight: 1.14, letterSpacing: "-.035em" }
  title: { fontFamily: '"IBM Plex Mono", ui-monospace, monospace', fontSize: "clamp(1.5rem, 2.9vw, 2.5rem)", fontWeight: 500, lineHeight: 1.16, letterSpacing: "-.035em" }
  body: { fontFamily: '"IBM Plex Mono", ui-monospace, monospace', fontSize: "100%", fontWeight: 400, lineHeight: 1.65 }
  metadata: { fontFamily: '"IBM Plex Mono", ui-monospace, monospace', fontSize: ".72rem", fontWeight: 500, lineHeight: 1.5, letterSpacing: ".06em" }
  action: { fontFamily: '"IBM Plex Mono", ui-monospace, monospace', fontSize: ".99rem", fontWeight: 600, lineHeight: 1.2 }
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

Fabian Irsara’s spare, portrait-first introduction informs the homepage. Nick’s ink drawing sits above a first-person headline on a plain warm-white background. Each selected project pairs his contribution with the official company or project logo.

- The bare NP monogram links home.
- The frameless portrait shows the paper through its transparent edges. Hovering the photo lets both eyes follow the mouse a little to the left or right. Touch and reduced motion keep the drawing still.

## Colors

Use ink for headlines, muted gray for supporting text and a fine gray rule between records. Blue marks punctuation, directional arrows, inline links and dashed keyboard focus.

## Typography

Use IBM Plex Mono throughout. Regular sets the headline and body copy, italic emphasizes “research papers” in the headline, medium identifies projects and metadata, and semibold distinguishes actions. Self-host the fonts so the publication list can render authors’ diacritics in the same family.

## Layout

Center the content within 1056px. Give the homepage introduction up to 64 characters of measure and case-study prose 66. At 690px and below, place the logo beside the project name and let the description span the row. The experience links become rows and the case-study index moves above the article.

## Elevation & Depth

Draw the action face with a thin ink border and a transparent interior. The solid right and bottom walls form the angled shadow, projecting 9px right and 7px down. The right wall uses ink, and the bottom wall uses an opaque mix of ink and paper. On press, the walls compress to 1.8px by 1.4px at the same angle.

## Components

- Underline the current navigation link. Give supporting links a stroked arrow and primary actions an outlined button with a solid angled shadow.
- Keep the compact main navigation visible while scrolling. Its divider grows outward from the center over 900ms on the first scroll and retracts over 230ms at the top. On wide, tall screens, the About section headings and case-study index stay in view alongside their content.
- The practice areas roll from edge to edge in a seamless leftward loop. Keyboard focus holds the strip still and reduced motion wraps the full list.
- Use each project’s own artwork in its original colors and proportions. The index lines up the logos between the descriptions and dates. On phones the logo sits next to the name and the description has the full row. The white NaroClips wordmark uses the blue from its original header.

## Do's and Don'ts

- **Do** keep the action link and its pointer target stationary while the button face moves.
- **Don't** number the experience links.
