import type { Locale } from "../../../i18n/locales";

export interface Project {
	title: string;
	description: string;
	href: string;
	/** What kind of project it is, or which languages it speaks. */
	note: string;
	/** A small mark above the title ... */
	logo?: string;
	/** ... or a picture across the card, 16:9. */
	image?: string;
}

export interface HomeContent {
	seo: {
		title: string;
		description: string;
		/** Title and description of a category page, for example /tech. */
		category: { title: (name: string) => string; description: (name: string) => string };
	};
	hero: { kicker: string; avatarAlt: string; before: string; highlight: string; after: string; lede: string };
	stats: { articles: string; latest: string; withMedia: string; topics: string; topicsValue: string };
	/** Locale for `toLocaleDateString`. */
	dateLocale: string;
	articles: { title: string; filter: string; all: string };
	/** Display names of article categories. A category without an entry shows its capitalized id. */
	categories: Record<string, string>;
	talks: { title: string; meta: string };
	projects: { title: string; meta: string; items: Project[] };
	hobby: { title: string; meta: string; intro: string; items: Project[] };
}

export const homeContent: Record<Locale, HomeContent> = {
	en: {
		seo: {
			title: "AI Engineering, Search and Technical Leadership",
			description:
				"Sebastian Sigl, Staff Engineer, writes about AI-augmented engineering, search and technical leadership, and offers AI training and coaching for teams.",
			category: {
				title: (name) => `${name} articles`,
				description: (name) =>
					`${name} articles by Sebastian Sigl, Staff Engineer: notes on building software, systems and teams.`,
			},
		},
		hero: {
			kicker: "Staff Engineer · Adevinta",
			avatarAlt: "Sebastian Sigl",
			before: "Notes on building software,",
			highlight: "systems",
			after: "and teams.",
			lede: "Long-form articles on AI-augmented engineering, search, and technical leadership. Some come with a podcast, video or infographic.",
		},
		stats: {
			articles: "Articles",
			latest: "Latest",
			withMedia: "With podcast / video",
			topics: "Topics",
			topicsValue: "Tech · Leadership",
		},
		dateLocale: "en-US",
		articles: { title: "Articles", filter: "Filter articles by topic", all: "All" },
		categories: { tech: "Tech", leadership: "Leadership" },
		talks: { title: "Talks", meta: "Video" },
		projects: {
			title: "Projects",
			meta: "Products",
			items: [
				{
					title: "Weltenzelt",
					description:
						"A safe place for curious children from 3 to 6 to explore together with their parents. The first world is about sounds and letters. No ads, no tracking.",
					note: "German · Free pilot",
					image: "/images/projects/weltenzelt.webp",
					href: "https://weltenzelt.de/",
				},
				{
					title: "Saywerk",
					description:
						"The decision layer for agent-built software. It turns signals into clear problems, lets you decide in minutes, and hands your coding agents an approved plan.",
					note: "English · Waitlist open",
					image: "/images/projects/saywerk.webp",
					href: "https://saywerk.io/",
				},
			],
		},
		hobby: {
			title: "Hobby projects",
			meta: "Built with AI agents",
			intro: "What comes out when I build for fun: I say what an app should do and judge the result, AI agents write the code. Both are online for you to explore.",
			items: [
				{
					title: "Free chess learning games",
					description:
						"Learn chess by playing: a castle adventure for children from age 4 and a training camp for the London System for club players. No ads, no sign-up.",
					note: "English · German",
					image: "/images/projects/chess-games.webp",
					href: "https://chess.sebastiansigl.com/",
				},
				{
					title: "Room planner",
					description:
						"A real family flat on two floors, true to scale and in 3D. Compare several ways to furnish it, see what fits, and walk through the rooms.",
					note: "English · German",
					image: "/images/projects/room-planner.webp",
					href: "https://room-planner.sebastiansigl.com/",
				},
			],
		},
	},
	de: {
		seo: {
			title: "AI Engineering, Suche und technische Führung",
			description:
				"Sebastian Sigl, Staff Engineer, schreibt über KI-gestützte Softwareentwicklung, Suche und technische Führung und bietet KI-Training und Coaching für Teams. Die Artikel sind auf Englisch.",
			category: {
				title: (name) => `Artikel zum Thema ${name}`,
				description: (name) =>
					`Artikel zum Thema ${name} von Sebastian Sigl, Staff Engineer: Notizen über Software, Systeme und Teams. Die Artikel sind auf Englisch.`,
			},
		},
		hero: {
			kicker: "Staff Engineer · Adevinta",
			avatarAlt: "Sebastian Sigl",
			before: "Notizen über Software,",
			highlight: "Systeme",
			after: "und Teams.",
			lede: "Ausführliche Artikel über KI-gestützte Softwareentwicklung, Suche und technische Führung, geschrieben auf Englisch. Manche gibt es auch als Podcast, Video oder Infografik.",
		},
		stats: {
			articles: "Artikel",
			latest: "Neuester",
			withMedia: "Mit Podcast / Video",
			topics: "Themen",
			topicsValue: "Tech · Leadership",
		},
		dateLocale: "de-DE",
		articles: { title: "Artikel", filter: "Artikel nach Thema filtern", all: "Alle" },
		categories: { tech: "Tech", leadership: "Leadership" },
		talks: { title: "Vorträge", meta: "Video" },
		projects: {
			title: "Projekte",
			meta: "Produkte",
			items: [
				{
					title: "Weltenzelt",
					description:
						"Ein geschützter Ort für neugierige Kinder von 3 bis 6 Jahren, zum Entdecken gemeinsam mit den Eltern. In der ersten Welt geht es um Laute und Buchstaben. Ohne Werbung, ohne Tracking.",
					note: "Deutsch · Kostenloser Pilot",
					image: "/images/projects/weltenzelt.webp",
					href: "https://weltenzelt.de/",
				},
				{
					title: "Saywerk",
					description:
						"Die Entscheidungsebene für Software, die Agenten bauen. Saywerk macht aus Signalen klare Probleme, lässt dich in Minuten entscheiden und gibt deinen Coding-Agenten einen freigegebenen Plan.",
					note: "Englisch · Warteliste offen",
					image: "/images/projects/saywerk.webp",
					href: "https://saywerk.io/",
				},
			],
		},
		hobby: {
			title: "Hobbyprojekte",
			meta: "Mit KI-Agenten gebaut",
			intro: "Was entsteht, wenn ich zum Spaß baue: Ich sage, was eine App können soll, und beurteile das Ergebnis, KI-Agenten schreiben den Code. Beide sind online, schau dich um.",
			items: [
				{
					title: "Kostenlose Schach-Lernspiele",
					description:
						"Schach spielend lernen: ein Burg-Abenteuer für Kinder ab 4 und ein Trainingscamp zum London-System für Vereinsspieler. Ohne Werbung, ohne Anmeldung.",
					note: "Deutsch · Englisch",
					image: "/images/projects/chess-games.webp",
					href: "https://chess.sebastiansigl.com/de/",
				},
				{
					title: "Wohnungsplaner",
					description:
						"Eine echte Familienwohnung über zwei Etagen, maßstäblich und in 3D. Vergleiche mehrere Arten, sie einzurichten, sieh, was passt, und geh durch die Räume.",
					note: "Deutsch · Englisch",
					image: "/images/projects/room-planner.webp",
					href: "https://room-planner.sebastiansigl.com/",
				},
			],
		},
	},
};
