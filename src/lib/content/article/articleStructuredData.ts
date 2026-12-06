import { BASE_URL } from "../../../consts";
import { articlePath, categoryPath } from "../../../i18n/routes";
import { buildPerson, PERSON_ID } from "../person/personStructuredData";

export interface ArticleSeo {
  slug: string;
  title: string;
  description: string;
  publishedAt: Date;
  updatedAt?: Date;
  category: string;
  readingTimeInMinutes?: number;
}

/** The canonical URL of an article. Articles exist in English only. */
export function articleUrl(slug: string): string {
  return `${BASE_URL}${articlePath(slug)}/`;
}

/**
 * schema.org description of an article: the post itself, where it sits in the
 * site (breadcrumb) and its author. Search engines and AI agents read the
 * author and the dates from here.
 */
export function buildArticleStructuredData(article: ArticleSeo, imageUrl: string): Record<string, unknown> {
  const url = articleUrl(article.slug);
  const categoryName = article.category.charAt(0).toUpperCase() + article.category.slice(1);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${url}#article`,
        mainEntityOfPage: url,
        url,
        headline: article.title,
        description: article.description,
        image: imageUrl,
        datePublished: article.publishedAt.toISOString(),
        dateModified: (article.updatedAt ?? article.publishedAt).toISOString(),
        inLanguage: "en",
        articleSection: categoryName,
        ...(article.readingTimeInMinutes ? { timeRequired: `PT${article.readingTimeInMinutes}M` } : {}),
        author: { "@id": PERSON_ID },
        publisher: { "@id": PERSON_ID },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Articles", item: `${BASE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: categoryName,
            item: `${BASE_URL}${categoryPath(article.category, "en")}/`,
          },
          { "@type": "ListItem", position: 3, name: article.title, item: url },
        ],
      },
      buildPerson(),
    ],
  };
}
