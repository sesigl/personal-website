import type { Locale } from "../../../i18n/locales";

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
	projects: {
		title: string;
		meta: string;
		items: { title: string; description: string; logo: string; href: string }[];
	};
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
			meta: "Open source · Products",
			items: [
				{
					title: "Skill Match",
					description: "Find and book experts, coaches and trainers based on their skills.",
					logo: "/images/logos/skillmatch.svg",
					href: "https://skillmatch.de/",
				},
				{
					title: "DDD Template for GoLang projects",
					description:
						"Domain Driven Design (DDD) template for Golang to properly organize a project with many useful tools set up.",
					logo: "/images/logos/ddd_template_go_v2.png",
					href: "https://github.com/sesigl/go-project-ddd-template",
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
			meta: "Open Source · Produkte",
			items: [
				{
					title: "Skill Match",
					description: "Finde und buche Expertinnen und Experten, Coaches sowie Trainerinnen und Trainer nach ihren Skills.",
					logo: "/images/logos/skillmatch.svg",
					href: "https://skillmatch.de/",
				},
				{
					title: "DDD-Template für Go-Projekte",
					description:
						"Ein Template für Domain-Driven Design (DDD) in Go, das ein Projekt sauber strukturiert und viele nützliche Tools mitbringt.",
					logo: "/images/logos/ddd_template_go_v2.png",
					href: "https://github.com/sesigl/go-project-ddd-template",
				},
			],
		},
	},
};
