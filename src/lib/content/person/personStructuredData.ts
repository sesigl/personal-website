import { BASE_URL, SOCIAL_LINKS } from "../../../consts";
import type { Locale } from "../../../i18n/locales";
import { localizedPath } from "../../../i18n/routes";

// The canonical URLs of the built site end with a slash.
const PERSON_URL = `${BASE_URL}${localizedPath("about", "en")}/`;

/** One id for Sebastian in every language and on every page, so all pages describe the same entity. */
export const PERSON_ID = `${PERSON_URL}#person`;

/** schema.org Person node. It is the same on every page that uses it. */
export function buildPerson(): Record<string, unknown> {
	return {
		"@type": "Person",
		"@id": PERSON_ID,
		name: "Sebastian Sigl",
		url: PERSON_URL,
		image: `${BASE_URL}/images/me_sesigl_2.png`,
		jobTitle: "Staff Engineer",
		worksFor: { "@type": "Organization", name: "Adevinta" },
		sameAs: [SOCIAL_LINKS.linkedIn, SOCIAL_LINKS.github, SOCIAL_LINKS.x],
		knowsAbout: [
			"Artificial intelligence",
			"AI agents",
			"AI-assisted software development",
			"Search engines",
			"Information retrieval",
			"Software architecture",
		],
	};
}

/** schema.org description of the About page: a profile page about one person. */
export function buildProfilePageStructuredData(locale: Locale): Record<string, unknown> {
	const pageUrl = `${BASE_URL}${localizedPath("about", locale)}/`;

	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "ProfilePage",
				"@id": `${pageUrl}#profile`,
				url: pageUrl,
				inLanguage: locale,
				mainEntity: { "@id": PERSON_ID },
			},
			buildPerson(),
		],
	};
}
