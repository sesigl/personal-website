import { BASE_URL } from "../../../consts";
import { localizedPath } from "../../../i18n/routes";
import { PERSON_ID, buildPerson } from "../person/personStructuredData";
import type { TrainingContent } from "./trainingContent";

/**
 * schema.org description of the training offer. Search engines and AI agents
 * read it to learn who offers what, to whom, where and in which language.
 */
export function buildTrainingStructuredData(content: TrainingContent): Record<string, unknown> {
	// The canonical URLs of the built site end with a slash.
	const pageUrl = `${BASE_URL}${localizedPath("training", content.locale)}/`;

	return {
		"@context": "https://schema.org",
		"@graph": [
			buildPerson(),
			{
				"@type": "Service",
				"@id": `${pageUrl}#service`,
				name: content.seo.serviceName,
				serviceType: content.seo.serviceType,
				description: content.seo.description,
				url: pageUrl,
				provider: { "@id": PERSON_ID },
				areaServed: ["Germany", "Austria", "Switzerland"].map((name) => ({ "@type": "Country", name })),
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
