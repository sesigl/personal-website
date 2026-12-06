import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { articleUrl } from "../lib/content/article/articleStructuredData";
import { toArticleMarkdown } from "../lib/domain/article/articleMarkdown";

/** /llms-full.txt: all articles in one Markdown file, newest first, for agents that want everything at once. */
export const GET: APIRoute = async () => {
	const posts = (await getCollection("blog")).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

	const articles = posts.map((post) =>
		toArticleMarkdown({
			title: post.data.title,
			description: post.data.description,
			url: articleUrl(post.id),
			publishedAt: post.data.pubDate,
			updatedAt: post.data.updatedDate,
			body: post.body ?? "",
		})
	);

	return new Response(articles.join("\n---\n\n"), {
		headers: { "Content-Type": "text/plain; charset=utf-8" },
	});
};
