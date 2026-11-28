# Article patterns

## Plan the reading journey

1. Open with a clear question, concise summary, and verified metadata. Use a split masthead when a figure makes the main relationship concrete. Use a text-first masthead when the explanation builds toward a later figure.
2. Group the argument under semantic headings. Contents uses the major sections of a longer piece and stable fragments. Keep section IDs stable when revising display headings.
3. Put figures at the points where a concept changes. Let the prose carry the argument, a figure clarify the relationship, and a note contain a concrete detail or caveat the reader can use in context.
4. Give scenarios an explicit hypothetical label. For source evidence and inferred mechanisms, keep their scope clear at the point where each appears. Preserve source links and caveats through layout changes.
5. End with the reader’s next practical decision, the relevant sources, and related articles when their relevance can be stated.

## Select a pattern by the material

| Pattern | Use it when |
| --- | --- |
| Numbered section | The piece explains a finite set of distinct records, stages, or checks that can be referenced by number. |
| Comparison | Both sides answer a common question or use the same fields. Keep row labels and the field order consistent. |
| Scenario timeline | Events change state over time. Use one list item per event, with explicit times or sequence. |
| Key distinction | A short idea helps readers separate adjacent concepts or avoid overinterpreting what the evidence establishes. |
| Practical questions | An operational review or decision benefits from a short group of questions sourced from the article. |
| Margin note | A concise qualification belongs with a particular passage. It flows next to that passage on mobile. |
| Related reading | Another published piece answers an adjacent question. Include a sentence fragment or sentence explaining the connection. |

### Examples in source

- A system map, numbered records, and a hypothetical recall. [One medicine](../app/essays/one-medicine-five-systems/page.tsx)
- A paired comparison and a working model for discussion. [Four-wall visibility](../app/essays/four-wall-vs-network-visibility/page.tsx)
- A clock-driven scenario and practical questions. [File and data handoffs](../content/learn/global-life-sciences/a-file-can-arrive-without-the-data-arriving.mdx)
- A Lab investigation that distinguishes product evidence from its explanatory architecture. [Spotify Daylist](../content/lab/spotify-daylist.md)

## Author through the real renderer

Markdown and MDX sources in `content/` enter the generated content registry. The loader renders them to HTML for `ContentRenderer`. Use ordinary Markdown, the supported embedded forms below, or semantic HTML with a documented pattern class. Standalone Next.js routes use TSX equivalents. [Content loader](../lib/content.ts), [ContentRenderer](../components/ContentRenderer.tsx), [Component guide](COMPONENTS.md)

- Use `##` for main sections and `###` for nested topics. Markdown section headings receive generated fragments. To preserve a linked fragment through a title edit, use an explicit heading such as `<h2 id="scenario">How the delay plays out</h2>`.
- Use `<InfographicBlock src="/images/example.svg" alt="Meaningful description" caption="Figure caption" width={960} height={720} />` to frame an approved image and offer its full-size view. Use its intrinsic dimensions. Add an adjacent explanation for complex figures.
- Use paired `<KeyConcept>`, `<Callout title="A short label">`, and `<Sources>` tags for their supported roles. Add Markdown inside the opening and closing tags on separate lines.
- Use a semantic `<section>`, `<aside>`, `<ol>`, or `<dl>` for a specialized layout. Leave a blank line between a raw block element and any nested Markdown. Use HTML for nested content that needs precise element structure. [Use a real article for reference](../content/learn/global-life-sciences/a-file-can-arrive-without-the-data-arriving.mdx).

```md
<section class="practical-questions" aria-labelledby="review-the-handoff">

<h2 id="review-the-handoff">Review the handoff</h2>

- **Who sees the failure?** Identify the owners on both sides.
- **How does the retry work?** Explain how both sides recognize the replacement.

</section>
```

The content registry is regenerated at server startup. Restart the dev command after changing article source and check the rendered heading list, figure links, and mobile order. Follow the established workflow for publication status, metadata, and editorial review. [Publishing runbook](../docs/PUBLISHING.md)
