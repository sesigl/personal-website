import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

type Locale = "en" | "de";

interface SitemapItem {
  url: string;
  lastmod?: string;
  links?: { lang: string; url: string }[];
  [key: string]: unknown;
}

export interface SitemapArticle {
  slug: string;
  /** A second URL of the same article. It is not listed: the canonical URL is. */
  slugAlternative?: string;
  category?: string;
  /** Date of the last change, as an ISO date. */
  lastmod: string;
}

/** Reads slug and dates from the frontmatter of every article file. */
export function readSitemapArticles(directory: string): SitemapArticle[] {
  return readdirSync(directory)
    .filter((file) => /\.mdx?$/.test(file))
    .map((file) => {
      const frontmatter = readFileSync(join(directory, file), "utf8").split(/^---\s*$/m)[1] ?? "";
      const field = (name: string) =>
        frontmatter.match(new RegExp(`^${name}:\\s*["']?(.+?)["']?\\s*$`, "m"))?.[1];
      const date = field("updatedDate") ?? field("pubDate");

      return {
        slug: field("slug") ?? file.replace(/\.mdx?$/, ""),
        slugAlternative: field("slugAlternative"),
        category: field("category"),
        lastmod: date ? new Date(date).toISOString() : "",
      };
    })
    .filter((article) => article.lastmod !== "");
}

interface SerializerOptions {
  /** Paths of every page that exists in English and German, without trailing slash. */
  bilingualPaths: Record<Locale, string>[];
  articles: SitemapArticle[];
}

const withoutTrailingSlash = (path: string) => (path.length > 1 ? path.replace(/\/$/, "") : path);

/**
 * Completes the entries of the generated sitemap:
 * - a page in two languages names both versions (hreflang), like its HTML head does,
 * - an article carries the date of its last change,
 * - pages that list articles carry the date of the newest article,
 * - later pages of an article list (/tech/page/2) are treated like the first one,
 * - the second URL of an article is left out.
 */
export function createSitemapSerializer({ bilingualPaths, articles }: SerializerOptions) {
  const newest = articles.map((article) => article.lastmod).sort().at(-1);
  const newestIn = (category: string) =>
    articles.filter((article) => article.category === category).map((article) => article.lastmod).sort().at(-1);
  const articleBySlug = new Map(articles.map((article) => [article.slug, article]));
  const alternativeSlugs = new Set(articles.flatMap((article) => article.slugAlternative ?? []));

  return (item: SitemapItem): SitemapItem | undefined => {
    const url = new URL(item.url);
    const path = withoutTrailingSlash(url.pathname);
    const toUrl = (target: string) => new URL(target === "/" ? "/" : `${target}/`, url.origin).href;

    const articleSlug = path.match(/^\/blog\/([^/]+)$/)?.[1];
    if (articleSlug) {
      if (alternativeSlugs.has(articleSlug) && !articleBySlug.has(articleSlug)) {
        return undefined;
      }

      const article = articleBySlug.get(articleSlug);
      return article ? { ...item, lastmod: article.lastmod } : item;
    }

    const pageSuffix = path.match(/\/page\/\d+$/)?.[0] ?? "";
    const firstPage = path.slice(0, path.length - pageSuffix.length) || "/";
    const paths = bilingualPaths.find((candidate) => candidate.en === firstPage || candidate.de === firstPage);
    if (!paths) {
      return item;
    }

    const category = paths.en.slice(1);
    const lastmod = paths.en === "/" ? newest : newestIn(category);
    const toPageUrl = (target: string) => toUrl(pageSuffix ? `${target.replace(/\/$/, "")}${pageSuffix}` : target);

    return {
      ...item,
      ...(lastmod ? { lastmod } : {}),
      links: [
        { lang: "en", url: toPageUrl(paths.en) },
        { lang: "de", url: toPageUrl(paths.de) },
        { lang: "x-default", url: toPageUrl(paths.en) },
      ],
    };
  };
}
