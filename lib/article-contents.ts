export type ArticleContentsItem = { id: string; label: string };

const entities: Record<string, string> = {
  amp: "&",
  apos: "'",
  gt: ">",
  lt: "<",
  nbsp: " ",
  quot: '"',
};

function headingLabel(html: string) {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (entity, name: string) => {
      if (name[0] !== "#") return entities[name] ?? entity;
      const codePoint = name[1].toLowerCase() === "x"
        ? Number.parseInt(name.slice(2), 16)
        : Number(name.slice(1));
      return codePoint > 0 && codePoint <= 0x10ffff ? String.fromCodePoint(codePoint) : entity;
    })
    .replace(/\s+/g, " ")
    .trim();
}

export function withArticleContents(html: string) {
  const contents: ArticleContentsItem[] = [];
  const explicitId = /\sid=(?:"([^"]+)"|'([^']+)')/gi;
  const ids = new Set(Array.from(html.matchAll(explicitId), (match) => match[1] ?? match[2]));

  // Marked preserves authored HTML. Read both its generated headings and
  // explicit HTML headings while reserving IDs already used by the article.
  const anchoredHtml = html.replace(/<h2(\s[^>]*?)?>([\s\S]*?)<\/h2>/gi, (heading, attributes = "", inner: string) => {
    const label = headingLabel(inner);
    if (!label) return heading;

    const authoredId = [...attributes.matchAll(explicitId)][0];
    if (authoredId) {
      contents.push({ id: authoredId[1] ?? authoredId[2], label });
      return heading;
    }

    const baseId = label.normalize("NFKD").toLowerCase()
      .replace(/\p{Mark}/gu, "")
      .replace(/[^\p{Letter}\p{Number}]+/gu, "-")
      .replace(/^-+|-+$/g, "") || "section";
    let id = baseId;
    for (let index = 2; ids.has(id); index += 1) id = `${baseId}-${index}`;
    ids.add(id);
    contents.push({ id, label });
    return `<h2${attributes} id="${id}">${inner}</h2>`;
  });

  return { html: anchoredHtml, contents };
}
