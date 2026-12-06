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

export function localizedPath(route: RouteId, locale: Locale): string {
	return ROUTES[route][locale];
}

/** Paths of an article category page, for example /tech and /de/tech. */
export function categoryPaths(category: string): LocalizedPaths {
	if (category === ALL_CATEGORY) {
		return ROUTES.home;
	}

	return { en: `/${category}`, de: `/de/${category}` };
}

export function categoryPath(category: string, locale: Locale): string {
	return categoryPaths(category)[locale];
}

/** Search for one category, as used by the tags of an article. */
export function categorySearchPath(category: string, locale: Locale): string {
	return `${ROUTES.search[locale]}?q=${encodeURIComponent(category)}&categoryOnly`;
}

/** Articles exist in English only, so their path is the same in every locale. */
export function articlePath(slug: string): string {
	return `/blog/${slug}`;
}

export interface AlternateLink {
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
