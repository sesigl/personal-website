import type { Post } from "./PostRepository";

/** Small enough that the sections below the list (talks, projects) are quick to reach. */
export const POSTS_PER_PAGE = 6;

interface PostPage {
  posts: Post[];
  pageCount: number;
}

/** The posts of one page. Pages count from 1. */
export function paginatePosts(posts: Post[], page: number): PostPage {
  const start = (page - 1) * POSTS_PER_PAGE;

  return {
    posts: posts.slice(start, start + POSTS_PER_PAGE),
    pageCount: Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE)),
  };
}

/** Numbers of the pages after the first one, which has a URL of its own (see `categoryPaths`). */
export function laterPages(posts: Post[]): number[] {
  const { pageCount } = paginatePosts(posts, 1);

  return Array.from({ length: pageCount - 1 }, (_, index) => index + 2);
}

/** The later pages of every category that has more posts than fit on one page. */
export function laterPagesByCategory(posts: Post[]): { category: string; page: number }[] {
  const categories = [...new Set(posts.map((post) => post.data.category))];

  return categories.flatMap((category) =>
    laterPages(posts.filter((post) => post.data.category === category)).map((page) => ({ category, page })),
  );
}
