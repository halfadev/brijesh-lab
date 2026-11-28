# Components

Use the shared elements where their structure fits. Start with the production source and check a rendered example before making a new variant.

## Site structure

| Element | Use |
| --- | --- |
| [Header](../components/Header.tsx) | Shared identity, primary sections, and current location. Reuse its compact navigation across routes. |
| [Footer](../components/Footer.tsx) | Shared closing information and contact links. |
| [Layout primitives](../components/ui/LayoutPrimitives.tsx) | Page width, section structure, labels, and shared action styling. Give navigation a link and immediate actions a button. |
| [Entry list](../components/EntryList.tsx) | Discovery from real summaries and metadata. Use a coherent title, summary, and meaningful image when available. |
| [Published page](../components/PublishedPage.tsx) | Masthead, metadata, video, contents, and reading layout for content registry entries. |

## Articles

Shared article primitives supply the React APIs. Pre-rendered Markdown and MDX use the equivalent markup and classes. [ArticlePrimitives.tsx](../components/ui/ArticlePrimitives.tsx), [ContentRenderer](../components/ContentRenderer.tsx), [Accepted authoring syntax](ARTICLE-PATTERNS.md)

| Role | Use |
| --- | --- |
| `ArticleHeader` | Category, title, concise summary, verified metadata, and optional explanatory `visual`. The figure belongs beside the text only when it can orient the reader. |
| `ArticleReadingLayout` | Pass `{ id, label }` contents items with stable heading IDs for standalone articles. The layout adds contents for four or more sections. |
| `ArticleContents` | An ordered list of section links. The desktop list has a compact sidebar and smaller widths use a native disclosure. |
| `ArticleBody` | Central reading column with a comfortable line length. Let figures and deliberate comparisons expand in the shared layout. |
| `InfographicBlock` and `ImageBlock` | An image, intrinsic dimensions, alternative text, and an optional caption. Use an infographic link to offer the full-size original. |
| `KeyConcept` and `Callout` | A short takeaway, distinction, or qualification with a direct relationship to the argument. |
| `SourceReferences` | A named reference region with descriptive links. Preserve the source’s relationship to the evidence. |
| `VideoEmbed` | The existing video with an accessible title and responsive frame. Use an explicit action in contexts where the player is revealed on demand. |

## Article patterns and shared classes

Use the same semantic markup to carry an editorial pattern in standalone components and in pre-rendered content. Choose the element for the content and the class for its presentation.

| Class | Semantic structure |
| --- | --- |
| `investigation-section` | Section with an `h2` or nested heading and a stable ID for contents. |
| `investigation-figure` and `investigation-label` | Structured explanatory figure or short marker that helps identify a record, figure, or scenario. Use `figure` and `figcaption` for a figure. |
| `record-comparison` | Grouped record fields with consistent labels and order. Use a description list where its name/value semantics fit. |
| `handoff-checks` and `handoff-check` | A group of checks with clear headings and numbered domain labels, as used in the file and data handoff essay. |
| `identifier-reference` | Compact identifier reference with headers or term/definition semantics. |
| `scenario-timeline` | One list item per event or branch. Use an ordered list for chronology and `time` for a known clock or date. Use an unordered list for parallel checks. |
| `working-progression` | Ordered stages with visible labels and any relevant caveat nearby. |
| `key-distinction` | Short labelled callout or section with an immediately useful distinction. |
| `practical-questions` | Named section with questions in their appropriate order. |
| `margin-note` | Short `aside` by the passage or figure it qualifies, in the same document order at narrow widths. |
| `related-reading` | Named section with relevant article links and an explanation of their relevance. |

At desktop widths the article reading layout leaves room for contents and adjacent brief notes. Keep related explanations sequential in the markup so it reads naturally as margins collapse. Test every figure in the article itself before adding a second presentation variant.
