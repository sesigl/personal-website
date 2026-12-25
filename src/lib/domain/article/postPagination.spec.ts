import { describe, expect, it } from "vitest";
import type { Post } from "./PostRepository";
import { laterPages, laterPagesByCategory, paginatePosts, POSTS_PER_PAGE } from "./postPagination";

function createPosts(count: number, category = "tech"): Post[] {
  return Array.from({ length: count }, (_, i) => ({ id: `${category}-${i}`, data: { category } }) as Post);
}

describe("paginatePosts", () => {
  it("shows every post exactly once, in the given order", () => {
    const posts = createPosts(POSTS_PER_PAGE * 2 + 1);

    const pages = [1, 2, 3].map((page) => paginatePosts(posts, page));

    expect(pages.map((page) => page.posts.length)).toEqual([POSTS_PER_PAGE, POSTS_PER_PAGE, 1]);
    expect(pages.flatMap((page) => page.posts)).toEqual(posts);
    expect(pages.every((page) => page.pageCount === 3)).toBe(true);
  });

  it("does not add an empty page when the last page is full", () => {
    expect(paginatePosts(createPosts(POSTS_PER_PAGE), 1).pageCount).toBe(1);
  });

  it("has one page when there are no posts", () => {
    expect(paginatePosts([], 1)).toEqual({ posts: [], pageCount: 1 });
  });
});

describe("laterPages", () => {
  it("lists the pages after the first one", () => {
    expect(laterPages(createPosts(POSTS_PER_PAGE))).toEqual([]);
    expect(laterPages(createPosts(POSTS_PER_PAGE * 2 + 1))).toEqual([2, 3]);
  });

  it("counts the pages of each category on its own", () => {
    const posts = [...createPosts(POSTS_PER_PAGE + 1, "tech"), ...createPosts(1, "leadership")];

    expect(laterPagesByCategory(posts)).toEqual([{ category: "tech", page: 2 }]);
  });
});
