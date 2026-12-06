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
				"Imprint of sebastiansigl.com: information pursuant to § 5 of the German Digital Services Act (DDG).",
		},
		kicker: "Legal · Last updated December 6, 2026",
		title: "Imprint",
		intro: "Information pursuant to § 5 of the German Digital Services Act (Digitale-Dienste-Gesetz, DDG). Responsible for the website sebastiansigl.com:",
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
		kicker: "Rechtliches · Stand: 6. Dezember 2026",
		title: "Impressum",
		intro: "Angaben gemäß § 5 des Digitale-Dienste-Gesetzes (DDG). Verantwortlich für die Website sebastiansigl.com ist:",
		country: "Deutschland",
		editorial:
			"Sebastian Sigl, Anschrift wie oben, ist auch für die redaktionellen Inhalte verantwortlich (§ 18 Abs. 2 Medienstaatsvertrag, MStV).",
	},
};
