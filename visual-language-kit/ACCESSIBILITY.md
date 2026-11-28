# Accessibility

## Color and contrast

The ratios below use the actual token values and the WCAG relative luminance calculation. WCAG AA requires 4.5:1 for normal text and 3:1 for large text. Controls and meaningful graphics require 3:1 where their appearance supplies necessary information. Verify the rendered colors when applying transparency, gradients, hover, or disabled styles. [Runtime tokens](tokens.json), [W3C text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [W3C non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

| Foreground / background | Ratio | Site use |
| --- | --- | --- |
| Ivory `#F2EFE9` / canvas `#111110` | 16.46:1 | Titles and prose |
| Ivory `#F2EFE9` / charcoal `#1C1B19` | 15.00:1 | Text on a figure or callout surface |
| Stone `#ADA79E` / canvas `#111110` | 7.92:1 | Secondary text |
| Stone `#ADA79E` / charcoal `#1C1B19` | 7.21:1 | Captions and supporting text |
| Stone `#ADA79E` / raised charcoal `#24211E` | 6.71:1 | Supporting text on a raised surface |
| Orange `#FF944D` / canvas `#111110` | 8.63:1 | Links, active markers, and focus |
| Orange `#FF944D` / charcoal `#1C1B19` | 7.86:1 | Controls and annotations |
| Orange `#FF944D` / raised charcoal `#24211E` | 7.32:1 | Links or focus on a raised surface |
| Dark ink `#17120F` / orange `#FF944D` | 8.49:1 | Filled action label |
| Dark ink `#17120F` / paper `#F2EDE2` | 15.92:1 | Text and focus on a light figure sheet |
| Strong rule `#928579` / canvas `#111110` | 5.27:1 | Control boundary when required |
| Strong rule `#928579` / raised charcoal `#24211E` | 4.46:1 | Necessary non-text boundary |

The warm gray divider against the canvas measures 1.47:1. Reserve it for decorative rules. Orange on paper measures 1.87:1. Use ink where a control or figure label needs contrast on paper.

## Structure and behavior

- Use one descriptive page heading and a logical heading hierarchy. Keep landmarks distinct and label multiple navigation regions by purpose.
- Use native links, buttons, and disclosures for navigation and actions. Preserve a visible focus outline and keyboard order that follows reading order. The skip link reaches the main content.
- Give key touch controls generous space with the 2.75 rem touch-target token. Check WCAG’s 24 × 24 CSS pixel minimum and its spacing and inline exceptions. [W3C target size](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- Give active navigation a visible marker and `aria-current`. Use labels, placement, or shape to reinforce color in diagrams and state changes. Inline prose links have an underline.
- Give a figure meaningful alternative text and an adjacent text explanation when needed. A full-size link states its purpose. Supply useful captions, preserve provenance, and check legibility at narrow widths.
- Keep supplementary notes in reading order. Give mobile contents a keyboard-operable native disclosure. Anchor targets should sit clear of the header.
- Reserve media dimensions before load. Keep video responsive, titled, and user initiated. Check the ordinary content flow with reduced motion enabled.

## Review at the rendered sizes

1. Check the homepage, index pages, articles, and contact page at 1440, 768, 390, and 320 CSS pixels. Check prose, line wraps, mobile navigation, and figures for readability and reflow.
2. Navigate by keyboard. Check the skip link, header, contents, article anchors, media, downloads, and footer in order. Confirm that focus stays visible and content remains reachable.
3. Inspect computed foreground and adjacent background colors on base, raised, and paper surfaces. Check focus and hover states, active markings, and high-contrast text in the original diagrams.
4. Check heading outlines and names in the accessibility tree. Confirm that an image with a caption, a figure link, or a video has an accessible name that reflects its purpose.
