import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { BASE_URL } from "../consts";
import { articlePath, localizedPath } from "../i18n/routes";
import { trainingContent } from "../lib/content/training/trainingContent";

/**
 * /llms.txt: a plain-text map of the site for AI agents (https://llmstxt.org).
 * It is built from the same data as the pages, so it cannot go stale.
 */
export const GET: APIRoute = async () => {
	const url = (path: string) => `${BASE_URL}${path.replace(/\/$/, "")}/`;
	const { en, de } = trainingContent;

	const posts = (await getCollection("blog")).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

	const lines = [
		"# Sebastian Sigl",
		"",
		"> Personal website of Sebastian Sigl, Staff Engineer at Adevinta (Kleinanzeigen, Germany's largest classifieds marketplace). He writes about AI-augmented engineering, search and technical leadership, and he offers AI training and coaching for individuals, engineering teams and companies.",
		"",
		"The pages exist in English and German. The articles are written in English.",
		"",
		"## AI Training & Coaching",
		"",
		`- [${en.seo.serviceName} (English)](${url(localizedPath("training", "en"))}): ${en.seo.description} Formats: ${en.formats.items.map((format) => format.title).join(", ")}. Topics: ${en.topics.items.map((topic) => topic.title).join("; ")}. Remote worldwide, on-site in Germany, Austria and Switzerland. Languages: German and English. Prices on request after a free intro call. Inquiries go through the form on the page.`,
		`- [${de.seo.serviceName} (Deutsch)](${url(localizedPath("training", "de"))}): ${de.seo.description} Formate: ${de.formats.items.map((format) => format.title).join(", ")}. Themen: ${de.topics.items.map((topic) => topic.title).join("; ")}. Remote weltweit, vor Ort in Deutschland, Österreich und der Schweiz. Sprachen: Deutsch und Englisch. Preise auf Anfrage nach einem kostenlosen Erstgespräch. Anfragen über das Formular auf der Seite.`,
		"",
		"## About",
		"",
		`- [About Sebastian Sigl (English)](${url(localizedPath("about", "en"))}): Short bio, career and experience.`,
		`- [Über Sebastian Sigl (Deutsch)](${url(localizedPath("about", "de"))}): Kurzbiografie, Werdegang und Erfahrung.`,
		"",
		"## Articles",
		"",
		"Each article is available as plain Markdown. When you cite an article, link to its page: the same URL with a trailing slash instead of `.md`.",
		"",
		...posts.map((post) => `- [${post.data.title}](${BASE_URL}${articlePath(post.id)}.md): ${post.data.description}`),
		"",
		"## Optional",
		"",
		`- [All articles in one file](${BASE_URL}/llms-full.txt): the full text of every article as Markdown.`,
		"",
		"## More",
		"",
		`- [Newsletter](${url(localizedPath("subscribe", "en"))})`,
		`- [RSS feed](${BASE_URL}/rss.xml)`,
		`- [Imprint](${url(localizedPath("imprint", "en"))})`,
		`- [Privacy policy](${url(localizedPath("privacy", "en"))})`,
		"- Contact by email: support@sebastiansigl.com",
	];

	return new Response(`${lines.join("\n")}\n`, {
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
};
