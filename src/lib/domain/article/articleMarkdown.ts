export interface MarkdownArticle {
  title: string;
  description: string;
  url: string;
  publishedAt: Date;
  updatedAt?: Date;
  /** The source of the post: Markdown, possibly with MDX imports and components. */
  body: string;
}

const day = (date: Date) => date.toISOString().slice(0, 10);

/**
 * The article as plain Markdown for AI agents: no navigation, scripts or styles,
 * so it costs far fewer tokens than the HTML page and nothing gets lost in parsing.
 */
export function toArticleMarkdown(article: MarkdownArticle): string {
  const dates = article.updatedAt
    ? `Published ${day(article.publishedAt)}, updated ${day(article.updatedAt)}`
    : `Published ${day(article.publishedAt)}`;

  const body = article.body
    // MDX imports are code, not content.
    .replace(/^import\s.+$/gm, "")
    // Image files are not reachable under their source path. The alt text carries the content.
    .replace(/!\[([^\]]*)\]\((?!https?:)[^)]*\)/g, (_match, alt: string) => (alt ? `_Image: ${alt}_` : ""))
    .replace(/\n{3,}/g, "\n\n")
    .trim();

  return [
    `# ${article.title}`,
    "",
    `> ${article.description}`,
    "",
    `By Sebastian Sigl. ${dates}. Source: ${article.url}`,
    "",
    body,
    "",
  ].join("\n");
}
