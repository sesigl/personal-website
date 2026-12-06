import { describe, expect, it } from "vitest";
import { articleUrl, buildArticleStructuredData } from "./articleStructuredData";

const article = {
  slug: "mcp-servers-context-cost",
  title: "MCP Servers Have a Context Cost",
  description: "Some tools require MCP. Most don't.",
  publishedAt: new Date("2026-03-20T00:00:00Z"),
  category: "tech",
  readingTimeInMinutes: 7,
};

const graph = (data: Record<string, unknown>) => data["@graph"] as Record<string, any>[];
const node = (data: Record<string, unknown>, type: string) => graph(data).find((entry) => entry["@type"] === type)!;

describe("buildArticleStructuredData", () => {
  it("describes the post with its canonical URL, dates, language and image", () => {
    const post = node(buildArticleStructuredData(article, "https://www.sebastiansigl.com/_astro/hero.webp"), "BlogPosting");

    expect(post.url).toBe("https://www.sebastiansigl.com/blog/mcp-servers-context-cost/");
    expect(post.mainEntityOfPage).toBe(articleUrl(article.slug));
    expect(post.headline).toBe(article.title);
    expect(post.datePublished).toBe("2026-03-20T00:00:00.000Z");
    expect(post.dateModified).toBe("2026-03-20T00:00:00.000Z");
    expect(post.inLanguage).toBe("en");
    expect(post.image).toBe("https://www.sebastiansigl.com/_astro/hero.webp");
    expect(post.timeRequired).toBe("PT7M");
  });

  it("uses the update date when the post was revised", () => {
    const post = node(
      buildArticleStructuredData({ ...article, updatedAt: new Date("2026-05-01T00:00:00Z") }, "https://x/y.webp"),
      "BlogPosting"
    );

    expect(post.dateModified).toBe("2026-05-01T00:00:00.000Z");
  });

  it("names the same person as author that the other pages describe", () => {
    const data = buildArticleStructuredData(article, "https://x/y.webp");

    expect(node(data, "BlogPosting").author["@id"]).toBe(node(data, "Person")["@id"]);
  });

  it("places the post below its category in the breadcrumb", () => {
    const items = node(buildArticleStructuredData(article, "https://x/y.webp"), "BreadcrumbList").itemListElement;

    expect(items.map((item: any) => item.item)).toEqual([
      "https://www.sebastiansigl.com/",
      "https://www.sebastiansigl.com/tech/",
      "https://www.sebastiansigl.com/blog/mcp-servers-context-cost/",
    ]);
  });
});
