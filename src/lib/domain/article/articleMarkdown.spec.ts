import { describe, expect, it } from "vitest";
import { toArticleMarkdown } from "./articleMarkdown";

const article = {
  title: "Measure Before You Rank",
  description: "Define relevance first.",
  url: "https://www.sebastiansigl.com/blog/measure/",
  publishedAt: new Date("2026-04-02T00:00:00Z"),
  body: "First paragraph.\n\n## Section\n\nSecond paragraph.",
};

describe("toArticleMarkdown", () => {
  it("starts with title, summary, author, date and the canonical URL", () => {
    const markdown = toArticleMarkdown(article);

    expect(markdown.split("\n").slice(0, 5)).toEqual([
      "# Measure Before You Rank",
      "",
      "> Define relevance first.",
      "",
      "By Sebastian Sigl. Published 2026-04-02. Source: https://www.sebastiansigl.com/blog/measure/",
    ]);
    expect(markdown).toContain("## Section\n\nSecond paragraph.");
  });

  it("names the update date of a revised article", () => {
    const markdown = toArticleMarkdown({ ...article, updatedAt: new Date("2026-05-01T00:00:00Z") });

    expect(markdown).toContain("Published 2026-04-02, updated 2026-05-01.");
  });

  it("drops MDX imports", () => {
    const markdown = toArticleMarkdown({ ...article, body: 'import Chart from "../Chart.astro";\n\nText.' });

    expect(markdown).not.toContain("import Chart");
    expect(markdown).toContain("Text.");
  });

  it("replaces local images with their alt text and keeps external images", () => {
    const markdown = toArticleMarkdown({
      ...article,
      body: "![A scale with tools](../../images/hero.png)\n\n![Logo](https://example.com/logo.png)\n\n![](../x.png)",
    });

    expect(markdown).toContain("_Image: A scale with tools_");
    expect(markdown).toContain("![Logo](https://example.com/logo.png)");
    expect(markdown).not.toContain("../");
  });
});
