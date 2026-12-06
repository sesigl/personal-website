import { BASE_URL, SOCIAL_LINKS } from "../../../consts";
import { localizedPath } from "../../../i18n/routes";
import type { TrainingContent } from "./trainingContent";

/**
 * schema.org description of the training offer. Search engines and AI agents
 * read it to learn who offers what, to whom, where and in which language.
 */
export function buildTrainingStructuredData(content: TrainingContent): Record<string, unknown> {
	// The canonical URLs of the built site end with a slash.
	const pageUrl = `${BASE_URL}${localizedPath("training", content.locale)}/`;
	const aboutUrl = `${BASE_URL}${localizedPath("about", content.locale)}/`;
	// One id for the person in every language, so both pages describe the same entity.
	const personId = `${BASE_URL}${localizedPath("about", "en")}/#person`;

	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "Person",
				"@id": personId,
				name: "Sebastian Sigl",
				url: aboutUrl,
				jobTitle: "Staff Engineer",
				sameAs: [SOCIAL_LINKS.linkedIn, SOCIAL_LINKS.github, SOCIAL_LINKS.x],
				knowsAbout: content.topics.items.map((topic) => topic.title),
			},
			{
				"@type": "Service",
				"@id": `${pageUrl}#service`,
				name: content.seo.serviceName,
				serviceType: content.seo.serviceType,
				description: content.seo.description,
				url: pageUrl,
				inLanguage: content.locale,
				provider: { "@id": personId },
				areaServed: ["Germany", "Austria", "Switzerland"].map((name) => ({ "@type": "Country", name })),
				availableLanguage: ["de", "en"],
				availableChannel: {
					"@type": "ServiceChannel",
					serviceUrl: `${pageUrl}#inquiry`,
					availableLanguage: ["de", "en"],
				},
				hasOfferCatalog: {
					"@type": "OfferCatalog",
					name: content.formats.title,
					itemListElement: content.formats.items.map((format) => ({
						"@type": "Offer",
						itemOffered: {
							"@type": "Service",
							name: format.title,
							description: format.text,
							audience: { "@type": "Audience", audienceType: format.audience },
						},
					})),
				},
			},
			{
				"@type": "FAQPage",
				"@id": `${pageUrl}#faq`,
				inLanguage: content.locale,
				mainEntity: content.faq.items.map((item) => ({
					"@type": "Question",
					name: item.question,
					acceptedAnswer: { "@type": "Answer", text: item.answer },
				})),
			},
		],
	};
}
