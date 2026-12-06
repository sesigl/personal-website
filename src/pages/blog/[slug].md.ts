import type { APIRoute, GetStaticPaths } from "astro";
import { getCollection, type CollectionEntry } from "astro:content";
import { articleUrl } from "../../lib/content/article/articleStructuredData";
import { toArticleMarkdown } from "../../lib/domain/article/articleMarkdown";

/** /blog/<slug>.md: every article as plain Markdown for AI agents. /llms.txt links to these files. */
export const getStaticPaths: GetStaticPaths = async () => {
	const posts = await getCollection("blog");

	return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
};

export const GET: APIRoute<{ post: CollectionEntry<"blog"> }> = ({ props: { post } }) =>
	new Response(
		toArticleMarkdown({
			title: post.data.title,
			description: post.data.description,
			url: articleUrl(post.id),
			publishedAt: post.data.pubDate,
			updatedAt: post.data.updatedDate,
			body: post.body ?? "",
		}),
		{ headers: { "Content-Type": "text/markdown; charset=utf-8" } }
	);
