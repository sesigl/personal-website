import type { Locale } from "./locales";

/**
 * Every page that exists in all locales, with its path per locale.
 * German pages live under /de and use German slugs. Link to a page with
 * `localizedPath`, never with a hard-coded path, so both languages stay in sync.
 */
const ROUTES = {
	home: { en: "/", de: "/de" },
	about: { en: "/about", de: "/de/ueber-mich" },
	training: { en: "/ai-training", de: "/de/ki-training" },
	subscribe: { en: "/subscribe", de: "/de/newsletter" },
	search: { en: "/search", de: "/de/suche" },
	imprint: { en: "/imprint", de: "/de/impressum" },
	privacy: { en: "/privacy", de: "/de/datenschutz" },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteId = keyof typeof ROUTES;
export type LocalizedPaths = Record<Locale, string>;

/** The category that shows every article. It is the home page itself. */
export const ALL_CATEGORY = "all";

export function routePaths(route: RouteId): LocalizedPaths {
	return ROUTES[route];
}

/** The paths of every page that exists in all locales. */
export function allRoutePaths(): LocalizedPaths[] {
	return Object.values(ROUTES);
}

export function localizedPath(route: RouteId, locale: Locale): string {
	return ROUTES[route][locale];
}

/**
 * Paths of an article category page, for example /tech and /de/tech. The list of
 * a category is split into pages; later pages add their number: /tech/page/2.
 */
export function categoryPaths(category: string, page = 1): LocalizedPaths {
	const firstPage = category === ALL_CATEGORY ? ROUTES.home : { en: `/${category}`, de: `/de/${category}` };
	if (page === 1) {
		return firstPage;
	}

	const laterPage = (path: string) => `${path.replace(/\/$/, "")}/page/${page}`;
	return { en: laterPage(firstPage.en), de: laterPage(firstPage.de) };
}

export function categoryPath(category: string, locale: Locale, page = 1): string {
	return categoryPaths(category, page)[locale];
}

/** Articles exist in English only, so their path is the same in every locale. */
export function articlePath(slug: string): string {
	return `/blog/${slug}`;
}

interface AlternateLink {
	hreflang: Locale | "x-default";
	href: string;
}

/** hreflang entries for a page that exists in every locale. */
export function alternateLinks(paths: LocalizedPaths): AlternateLink[] {
	return [
		{ hreflang: "en", href: paths.en },
		{ hreflang: "de", href: paths.de },
		{ hreflang: "x-default", href: paths.en },
	];
}
