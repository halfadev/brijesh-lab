# Design language

## Purpose

The website is Brijesh Ramakrishnan’s personal publication and research studio. Essays explain life sciences systems, operational decisions, information flows, and technology. Lab documents hands-on investigations in AI, automation, and personal technology. The homepage gives both journeys a clear entry point and makes the life sciences focus visible in its opening.

The site combines Systems Studio’s clear composition and explanatory system visuals with Field Notes’ warm dark palette, expressive serif typography, and annotated figures. Articles use the Visual Investigation approach. Brief notes sit next to the finding they help explain, and longer pieces offer direct access to sections and references.

## Composition

- Set the shared header on a compact horizontal rule. Give the site identity, primary sections, and current location a consistent place across routes.
- Build the homepage around an asymmetric editorial introduction and a systems illustration that reflects the work. Use the Essays and Lab entries to show what readers can explore in each.
- Give Essays a deliberate sequence of titles, summaries, and images when they help. Give Lab more room for a project visual and retain its identity in the investigation itself.
- Use empty space, tonal changes, and fine rules to advance the composition. Reserve framed surfaces for meaningful groups, media, and interactive controls.
- Put contact information and relevant publication links in a compact footer and keep the contact page direct.

## Color and surfaces

| Role | Application |
| --- | --- |
| Warm near-black canvas | Site background and the base reading surface |
| Charcoal surface | Figures, restrained callouts, and grouped controls |
| Warm ivory | Headlines, prose, core interface labels |
| Stone | Summaries, captions, secondary controls and metadata |
| Orange | Links, focus and active signals, primary actions, and relationships in figures |
| Warm gray line | Section divisions and tonal boundaries |

Use dark ink for text on a solid orange action. Use a stronger border or focus token wherever a line must distinguish a control. Off-white figure sheets support existing artwork whose lines and labels were drawn for paper. Give light source figures a deliberate frame and preserve their original palette, labels, and meaning.

Use the token source for implementation values and the accessibility guide for measured pairings. [Runtime tokens](tokens.json), [Contrast checks](ACCESSIBILITY.md)

Edit `tokens.json` and run `npm run design:tokens` to update the CSS custom properties that application styles consume. Keep the generated file with the token change. Run `npm run check` to verify generation and build the website. [Generated CSS](../app/design-tokens.css)

## Typography and rhythm

Use Newsreader for display type and editorial section headings, system sans serif for sustained reading and controls, and system monospace for short figure labels or technical notation. The site serves Newsreader locally and defines Georgia in the serif fallback stack. Set headings in sentence case with balanced wrapping. Keep uppercase letterspaced text to short labels. [Newsreader license](../app/fonts/OFL-Newsreader.txt)

Maintain approximately 60–70 characters per prose line. Allow article figures and comparisons to expand beyond that measure when the extra space improves the explanation. Keep paragraph spacing distinct from the larger gaps between concepts. Use the site gutters and page container for alignment. Wider editorial spaces should still lead the reader back to the prose column.

| Type role | Scale and behavior |
| --- | --- |
| Homepage display | `--type-display` scales from 4.2 to 7.75 rem before narrow-layout adjustments. |
| Page and article titles | `--type-title` uses 3.3–6.6 rem. `--type-article-title` uses 3.05–5.9 rem. |
| Sections and subheadings | `--type-section` uses 2.35–4 rem. `--type-subheading` uses 1.55–2.25 rem. Use the heading level that matches the document outline. |
| Reading text | `--type-body` uses 1.0625–1.1875 rem, with a line height of 1.66. |
| Supporting text | `--type-small` is 0.875 rem and `--type-label` is 0.75 rem. Use monospace where it helps scanning. |

Use the quarter-rem increments in `--space-1` through `--space-12`. `--space-gutter` scales from 1.125 to 5 rem and `--space-section` from 3.5 to 7 rem. The full editorial container is capped at `--width-page` (80 rem). Reading uses `--width-prose` (66 ch) and `--width-reading` (43.5 rem). Figure widths follow the explanatory layout and available space.

## Figures and annotations

Choose the form by the material. Use a map to show who or what connects, a comparison to expose the same fields on both sides, a sequence for events in time, and a layer model for dependencies. Label the entity and flow in plain language. Distinguish hypothetical scenarios, simplified models, public evidence, and architectural inferences in the caption or adjacent prose where appropriate.

Number a figure or section when readers can use the number to navigate, compare, or refer back. Place margin notes by the relevant paragraph or figure. Use a fine accent line only if its destination is clear. A figure’s alternative text identifies the material and describes its meaningful takeaway. Provide a nearby text equivalent for complex relationships and a full-size view where reading labels requires it.

## Desktop and mobile

| Wide layout | Narrow layout |
| --- | --- |
| Homepage thesis and visual sit in an asymmetric composition | Read the thesis, section links, and figure in document order |
| Essays can pair text and an illustration on opposing sides of an editorial row | Each entry remains a single readable block with its title and summary together |
| An article can put an explanatory visual alongside its introduction and place notes next to the reading column | The title and summary lead the page. Notes follow their subject in the reading flow |
| Longer articles can show a compact contents column and occasionally use a wider figure | A native contents disclosure keeps links accessible and the figure fits the viewport |

Test at approximately 1440, 768, 390, and 320 CSS pixels. Intermediate widths are part of the design. Maintain readable wrapping and keyboard access as columns stack.

## Motion

Keep feedback short and local to the interaction. Reserve motion for communicating a state change, and honor reduced-motion preferences. Content is visible on first paint. Video requires an explicit play action.
