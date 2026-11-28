# Preview and publish the website

Run `npm ci` once, then start the local preview with `npm run dev -- --hostname 127.0.0.1`. Open http://localhost:3000.

## Articles

Make new entries from the [article template](templates/ARTICLE.mdx). Use the established collections in `content/learn/` and `content/lab/`. Keep work in progress in draft status and use the verified date when publishing. Test the article, contents, figures, references and video at desktop and mobile sizes. Restart the preview after content edits so the content registry is regenerated. [Article patterns](../visual-language-kit/ARTICLE-PATTERNS.md)

## Release checks

Run `npm run check` to verify runtime tokens, TypeScript and the production build. Review routes and redirects, metadata, feeds and downloads before publishing a reviewed revision through the existing GitHub and Vercel integration. Follow the operating instructions for the release checkout.
