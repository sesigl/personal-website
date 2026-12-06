import type { Locale } from "../../../i18n/locales";

export interface SubscribeContent {
	seo: { title: string; description: string };
	kicker: string;
	title: string;
	lede: string;
	placeholder: string;
	proof: string;
	benefits: { title: string; items: string[] };
	testimonials: { title: string };
}

/** Reader quotes stay in the language they were written in. */
export const testimonials = [
	{
		title: "Incredible Value",
		quote:
			"With Sebastian's help, I quickly acquired the essential skills to progress in my career, and I'm thankful for his resources. I would highly suggest him to others.",
		author: "Mary Coyle",
		avatar: "/images/testimonial-01.jpg",
	},
	{
		title: "The Best Newsletter",
		quote:
			"Sebastian provided me with the necessary resources to swiftly acquire the skills needed for career advancement, and I'm grateful. I would definitely endorse him to anyone seeking similar assistance.",
		author: "Daniel Burka",
		avatar: "/images/testimonial-02.jpg",
	},
];

export const subscribeContent: Record<Locale, SubscribeContent> = {
	en: {
		seo: {
			title: "Subscribe",
			description:
				"Subscribe to Sebastian Sigl's newsletter and benefit from big tech insights, actionable advice, and an independent viewpoint.",
		},
		kicker: "Newsletter · Monthly",
		title: "Never miss an update.",
		lede: "This newsletter is written by Sebastian Sigl, who works at Adevinta and previously worked at eBay and other successful companies. Here is what to expect by subscribing:",
		placeholder: "you@company.com",
		proof: "Join 100K+ developers. Unsubscribe anytime.",
		benefits: {
			title: "What you get",
			items: [
				"Big tech from the inside.",
				"Actionable advice for engineering managers, software engineers and tech workers.",
				"A pulse on the tech market and scoop worth knowing.",
				"An independent viewpoint.",
			],
		},
		testimonials: { title: "What readers say" },
	},
	de: {
		seo: {
			title: "Newsletter abonnieren",
			description:
				"Abonniere den Newsletter von Sebastian Sigl: Einblicke aus Big Tech, umsetzbare Tipps und eine unabhängige Sichtweise. Der Newsletter erscheint auf Englisch.",
		},
		kicker: "Newsletter · Monatlich",
		title: "Verpasse kein Update.",
		lede: "Diesen Newsletter schreibt Sebastian Sigl. Er arbeitet bei Adevinta und war davor bei eBay und anderen erfolgreichen Unternehmen. Der Newsletter erscheint auf Englisch. Das erwartet dich, wenn du abonnierst:",
		placeholder: "du@firma.de",
		proof: "Schließ dich über 100.000 Entwicklerinnen und Entwicklern an. Jederzeit abbestellbar.",
		benefits: {
			title: "Was du bekommst",
			items: [
				"Big Tech von innen.",
				"Umsetzbare Tipps für Engineering Manager, Softwareentwicklerinnen und -entwickler und alle, die in Tech arbeiten.",
				"Ein Gespür für den Tech-Markt und Neuigkeiten, die man kennen sollte.",
				"Eine unabhängige Sichtweise.",
			],
		},
		testimonials: { title: "Was Leserinnen und Leser sagen" },
	},
};
