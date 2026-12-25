import { describe, expect, it } from "vitest";
import { createSitemapSerializer, readSitemapArticles } from "./sitemap";

const serialize = createSitemapSerializer({
  bilingualPaths: [
    { en: "/", de: "/de" },
    { en: "/ai-training", de: "/de/ki-training" },
    { en: "/tech", de: "/de/tech" },
  ],
  articles: [
    { slug: "old-post", category: "tech", lastmod: "2025-01-10T00:00:00.000Z" },
    { slug: "new-post", category: "leadership", lastmod: "2026-03-20T00:00:00.000Z", slugAlternative: "second-url" },
  ],
});

const site = "https://www.sebastiansigl.com";

describe("createSitemapSerializer", () => {
  it("names both language versions of a bilingual page, from either version", () => {
    const links = [
      { lang: "en", url: `${site}/ai-training/` },
      { lang: "de", url: `${site}/de/ki-training/` },
      { lang: "x-default", url: `${site}/ai-training/` },
    ];

    expect(serialize({ url: `${site}/ai-training/` })?.links).toEqual(links);
    expect(serialize({ url: `${site}/de/ki-training/` })?.links).toEqual(links);
  });

  it("gives an article the date of its last change and no language versions", () => {
    const entry = serialize({ url: `${site}/blog/old-post/` });

    expect(entry?.lastmod).toBe("2025-01-10T00:00:00.000Z");
    expect(entry?.links).toBeUndefined();
  });

  it("gives the home pages the date of the newest article", () => {
    expect(serialize({ url: `${site}/` })?.lastmod).toBe("2026-03-20T00:00:00.000Z");
    expect(serialize({ url: `${site}/de/` })?.lastmod).toBe("2026-03-20T00:00:00.000Z");
  });

  it("gives a category page the date of its newest article", () => {
    expect(serialize({ url: `${site}/de/tech/` })?.lastmod).toBe("2025-01-10T00:00:00.000Z");
  });

  it("treats a later page of an article list like its first page", () => {
    expect(serialize({ url: `${site}/de/page/2/` })).toEqual({
      url: `${site}/de/page/2/`,
      lastmod: "2026-03-20T00:00:00.000Z",
      links: [
        { lang: "en", url: `${site}/page/2/` },
        { lang: "de", url: `${site}/de/page/2/` },
        { lang: "x-default", url: `${site}/page/2/` },
      ],
    });
    expect(serialize({ url: `${site}/tech/page/3/` })).toMatchObject({
      lastmod: "2025-01-10T00:00:00.000Z",
      links: [{ url: `${site}/tech/page/3/` }, { url: `${site}/de/tech/page/3/` }, { url: `${site}/tech/page/3/` }],
    });
  });

  it("leaves out the second URL of an article", () => {
    expect(serialize({ url: `${site}/blog/second-url/` })).toBeUndefined();
  });

  it("keeps other pages unchanged", () => {
    const item = { url: `${site}/blog/old-post/flashcards/` };

    expect(serialize(item)).toEqual(item);
  });
});

describe("readSitemapArticles", () => {
  it("reads slug and date of the real articles", () => {
    const articles = readSitemapArticles("src/content/blog");

    expect(articles.length).toBeGreaterThan(10);
    for (const article of articles) {
      expect(article.slug).toMatch(/^[a-z0-9-]+$/);
      expect(Number.isNaN(Date.parse(article.lastmod))).toBe(false);
      expect(["tech", "leadership"]).toContain(article.category);
    }
  });
});
