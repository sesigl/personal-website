import type { Locale } from "../../../i18n/locales";

export interface ImprintContent {
	seo: { title: string; description: string };
	kicker: string;
	title: string;
	intro: string;
	country: string;
	editorial: string;
}

export const imprintContent: Record<Locale, ImprintContent> = {
	en: {
		seo: {
			title: "Imprint",
			description:
				"Imprint of sebastiansigl.com: the responsible person within the meaning of § 5 of the German Digital Services Act (DDG).",
		},
		kicker: "Legal · Published 3.3.2023",
		title: "Imprint",
		intro: "The responsible person within the meaning of § 5 of the German Digital Services Act (Digitale-Dienste-Gesetz, DDG) for the website sebastiansigl.com is:",
		country: "Germany",
		editorial:
			"Sebastian Sigl, at the address above, is also responsible for the editorial content within the meaning of § 18 (2) of the German Interstate Media Treaty (Medienstaatsvertrag, MStV).",
	},
	de: {
		seo: {
			title: "Impressum",
			description:
				"Impressum von sebastiansigl.com: Angaben gemäß § 5 des Digitale-Dienste-Gesetzes (DDG).",
		},
		kicker: "Rechtliches · Veröffentlicht am 3.3.2023",
		title: "Impressum",
		intro: "Angaben gemäß § 5 des Digitale-Dienste-Gesetzes (DDG). Verantwortlich für die Website sebastiansigl.com ist:",
		country: "Deutschland",
		editorial:
			"Sebastian Sigl, Anschrift wie oben, ist auch für die redaktionellen Inhalte verantwortlich (§ 18 Abs. 2 Medienstaatsvertrag, MStV).",
	},
};
