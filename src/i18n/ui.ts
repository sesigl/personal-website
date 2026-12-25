import { toLocale, type Locale } from "./locales";

/**
 * Texts of the site chrome and of shared components, one object per locale.
 * `de` must have the shape of `en`, so a missing translation fails the type check.
 * Longer page copy lives next to its page in src/lib/content.
 */
const en = {
	skipToContent: "Skip to content",
	nav: {
		primary: "Primary",
		primaryMobile: "Primary (mobile)",
		writing: "Writing",
		about: "About",
		training: "Training",
		search: "Search",
		subscribe: "Subscribe",
		// Label under the icon in the mobile navigation, where space is tight.
		subscribeShort: "Subscribe",
	},
	search: {
		label: "Search articles",
		placeholder: "Search articles",
	},
	languageSwitch: {
		// Written in the target language, because it addresses its readers.
		label: "DE",
		title: "Diese Seite auf Deutsch",
		// For pages that exist in one language only, such as articles.
		homeTitle: "Deutsche Startseite",
	},
	themeToggle: {
		label: "Toggle dark mode",
		text: "Switch light / dark",
	},
	footer: {
		links: "Social and legal links",
		newTab: "(opens in a new tab)",
		rss: "RSS",
		training: "Training",
		imprint: "Imprint",
		privacy: "Privacy",
	},
	sidebar: "Sidebar",
	newTab: "(opens in a new tab)",
	backToArticles: "All articles",
	newsletterForm: {
		emailLabel: "Your email",
		placeholder: "Your email…",
		submit: "Subscribe",
		submitting: "Subscribing…",
		privacy: { before: "I use your address only for the newsletter. See the", link: "privacy policy", after: "." },
		status: {
			success: {
				title: "Thanks for subscribing.",
				text: "{email} is on the list. New articles land in your inbox.",
			},
			duplicate: {
				title: "Already subscribed.",
				text: "{email} is already on the list. No need to sign up again.",
			},
			error: {
				title: "Something went wrong.",
				text: "Please try again.",
			},
		},
	},
	newsletterWidget: {
		kicker: "Newsletter",
		title: "Big tech from the inside.",
		text: "New articles on engineering and leadership, straight to your inbox. No spam, unsubscribe anytime.",
		proof: "Join 100K+ developers",
		readers: "Newsletter readers",
	},
	bookWidget: {
		kicker: "Free · Gumroad ↗",
		title: "Free Notion Templates",
		text: "The templates I use to plan work, write and run 1:1s.",
		newTab: "(opens Gumroad in a new tab)",
	},
	trainingWidget: {
		kicker: "Training · Coaching",
		title: "Learn to work with AI.",
		text: "Hands-on AI training and coaching for individuals and teams: personal agents, agentic coding and team practices.",
		cta: "See the formats",
	},
	post: {
		minutes: "min",
		media: {
			app: "App",
			podcast: "Podcast",
			video: "Video",
			infographic: "Infographic",
			flashcards: "Flashcards",
			quiz: "Quiz",
		},
	},
	articleCount: { one: "article", other: "articles" },
	pagination: { label: "Article pages", page: "Page", previous: "Previous page", next: "Next page" },
	talk: { watch: "Watch" },
	notFound: {
		kicker: "Error 404",
		title: "Page not found",
		text: "The page you are looking for doesn't exist or has moved.",
		home: "Back to articles",
		search: "Search",
	},
};

type UiCopy = typeof en;

const de: UiCopy = {
	skipToContent: "Zum Inhalt springen",
	nav: {
		primary: "Hauptnavigation",
		primaryMobile: "Hauptnavigation (mobil)",
		writing: "Artikel",
		about: "Über mich",
		training: "Training",
		search: "Suche",
		subscribe: "Abonnieren",
		subscribeShort: "Abo",
	},
	search: {
		label: "Artikel durchsuchen",
		placeholder: "Artikel durchsuchen",
	},
	languageSwitch: {
		label: "EN",
		title: "This page in English",
		homeTitle: "English home page",
	},
	themeToggle: {
		label: "Dunkles Design umschalten",
		text: "Zwischen hell und dunkel wechseln",
	},
	footer: {
		links: "Soziale Netzwerke und Rechtliches",
		newTab: "(öffnet in einem neuen Tab)",
		rss: "RSS",
		training: "Training",
		imprint: "Impressum",
		privacy: "Datenschutz",
	},
	sidebar: "Seitenleiste",
	newTab: "(öffnet in einem neuen Tab)",
	backToArticles: "Alle Artikel",
	newsletterForm: {
		emailLabel: "Deine E-Mail-Adresse",
		placeholder: "Deine E-Mail…",
		submit: "Abonnieren",
		submitting: "Wird abonniert…",
		privacy: {
			before: "Ich verwende deine Adresse nur für den Newsletter. Mehr dazu in der",
			link: "Datenschutzerklärung",
			after: ".",
		},
		status: {
			success: {
				title: "Danke für dein Abo.",
				text: "{email} steht auf der Liste. Neue Artikel landen in deinem Postfach.",
			},
			duplicate: {
				title: "Schon abonniert.",
				text: "{email} steht bereits auf der Liste. Du musst dich nicht noch einmal anmelden.",
			},
			error: {
				title: "Etwas ist schiefgelaufen.",
				text: "Bitte versuch es noch einmal.",
			},
		},
	},
	newsletterWidget: {
		kicker: "Newsletter",
		title: "Big Tech von innen.",
		text: "Neue Artikel über Engineering und Leadership direkt in dein Postfach, auf Englisch. Kein Spam, jederzeit abbestellbar.",
		proof: "Schließ dich über 100.000 Entwicklerinnen und Entwicklern an",
		readers: "Leserinnen und Leser des Newsletters",
	},
	bookWidget: {
		kicker: "Kostenlos · Gumroad ↗",
		title: "Kostenlose Notion-Templates",
		text: "Die Templates, mit denen ich Arbeit plane, schreibe und 1:1-Gespräche führe. Auf Englisch.",
		newTab: "(öffnet Gumroad in einem neuen Tab)",
	},
	trainingWidget: {
		kicker: "Training · Coaching",
		title: "Lerne, mit KI zu arbeiten.",
		text: "Praxisnahes KI-Training und Coaching für Einzelpersonen und Teams: persönliche Agenten, agentisches Programmieren und Team-Praktiken.",
		cta: "Zu den Formaten",
	},
	post: {
		minutes: "Min.",
		media: {
			app: "App",
			podcast: "Podcast",
			video: "Video",
			infographic: "Infografik",
			flashcards: "Lernkarten",
			quiz: "Quiz",
		},
	},
	articleCount: { one: "Artikel", other: "Artikel" },
	pagination: { label: "Artikelseiten", page: "Seite", previous: "Vorherige Seite", next: "Nächste Seite" },
	talk: { watch: "Ansehen" },
	notFound: {
		kicker: "Fehler 404",
		title: "Seite nicht gefunden",
		text: "Die Seite, die du suchst, gibt es nicht oder sie ist umgezogen.",
		home: "Zurück zu den Artikeln",
		search: "Suche",
	},
};

const ui: Record<Locale, UiCopy> = { en, de };

/** Returns the UI texts for a locale, for example `useTranslations(Astro.currentLocale)`. */
export function useTranslations(locale: string | undefined): UiCopy {
	return ui[toLocale(locale)];
}

/** Picks the singular or plural form of a counted word. */
export function plural(count: number, forms: { one: string; other: string }): string {
	return count === 1 ? forms.one : forms.other;
}
