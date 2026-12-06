import type { Locale } from "../../../i18n/locales";

export interface SearchContent {
	seo: {
		empty: string;
		results: (query: string) => string;
		category: (query: string) => string;
		emptyDescription: string;
		description: (query: string) => string;
	};
	kicker: { search: string; category: string };
	title: { empty: string; results: (query: string) => string; category: (query: string) => string };
	label: string;
	placeholder: string;
	submit: string;
	noResults: (query: string) => string;
	browse: { before: string; between: string; after: string };
}

export const searchContent: Record<Locale, SearchContent> = {
	en: {
		seo: {
			empty: "Search the archive",
			results: (query) => `Search results for “${query}”`,
			category: (query) => `Articles in “${query}”`,
			emptyDescription: "Search all articles on sebastiansigl.com about AI-augmented engineering, search and technical leadership.",
			description: (query) =>
				`Find the most relevant blog posts and resources covering “${query}” on sebastiansigl.com.`,
		},
		kicker: { search: "Search", category: "Topic" },
		title: {
			empty: "Search the archive",
			results: (query) => `Results for “${query}”`,
			category: (query) => `Articles in “${query}”`,
		},
		label: "Search articles",
		placeholder: "Try “search”, “AI” or “leadership”",
		submit: "Search",
		noResults: (query) => `No articles match “${query}”.`,
		browse: { before: "Try a broader term, or browse", between: "and", after: "." },
	},
	de: {
		seo: {
			empty: "Archiv durchsuchen",
			results: (query) => `Suchergebnisse für „${query}“`,
			category: (query) => `Artikel zum Thema „${query}“`,
			emptyDescription:
				"Durchsuche alle Artikel auf sebastiansigl.com zu KI-gestützter Entwicklung, Suche und technischer Führung. Die Artikel sind auf Englisch.",
			description: (query) =>
				`Die passendsten Artikel und Ressourcen zu „${query}“ auf sebastiansigl.com. Die Artikel sind auf Englisch.`,
		},
		kicker: { search: "Suche", category: "Thema" },
		title: {
			empty: "Archiv durchsuchen",
			results: (query) => `Ergebnisse für „${query}“`,
			category: (query) => `Artikel zum Thema „${query}“`,
		},
		label: "Artikel durchsuchen",
		// The articles are in English, so English search terms find the most.
		placeholder: "Versuch „search“, „AI“ oder „leadership“",
		submit: "Suchen",
		noResults: (query) => `Kein Artikel passt zu „${query}“.`,
		browse: { before: "Versuch einen allgemeineren Begriff oder stöbere in", between: "und", after: "." },
	},
};
