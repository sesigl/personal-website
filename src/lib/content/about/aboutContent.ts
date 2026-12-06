import type { Locale } from "../../../i18n/locales";
import { localizedPath } from "../../../i18n/routes";

export interface ExperienceItem {
	start: string;
	end: string;
	role: string;
	/** Language of the role, when it differs from the language of the page. */
	roleLang?: "en";
	org: string;
	logo: string;
	/** Logo fills the whole tile, for logos with their own background. */
	logoFill?: boolean;
	description: string;
}

export interface AboutContent {
	seo: { title: string; description: string };
	kicker: string;
	heading: { before: string; highlight: string; after: string };
	lede: string;
	imageAlt: string;
	bio: { title: string; paragraphs: string[] };
	/** Paragraphs are trusted HTML, because they contain links. */
	career: { title: string; paragraphsHtml: string[] };
	experience: { title: string; count: (roles: number) => string; items: ExperienceItem[] };
	/** Trusted HTML, because it contains links. */
	connect: { title: string; textHtml: string };
}

/** Builds links to other sites. They open in a new tab, and say so to screen readers. */
const externalLink = (newTabHint: string) => (href: string, text: string) =>
	`<a href="${href}" target="_blank" rel="noopener noreferrer">${text}<span class="ss-sr-only"> ${newTabHint}</span></a>`;

const linkEn = externalLink("(opens in a new tab)");

const en: AboutContent = {
	seo: {
		title: "About",
		description:
			"Sebastian Sigl is a Staff Engineer at Adevinta. He works on search relevance for Kleinanzeigen and has 18+ years of experience with high-load systems.",
	},
	kicker: "About",
	heading: { before: "Hi. I'm Sebastian", highlight: "@sesigl", after: "Sigl." },
	lede: "Staff Engineer at Adevinta, working on search and relevance for Kleinanzeigen, Germany's largest classifieds marketplace. 18+ years building high-load systems, data products and platforms.",
	imageAlt: "Sebastian Sigl speaking on stage",
	bio: {
		title: "Short Bio",
		paragraphs: [
			"I am a software engineer with 18+ years of experience. I like problems where scale matters: search platforms, high-load server-side systems, and data- and machine-learning-driven products. I enjoy working close to the infrastructure, with containers and cloud-native technologies. Lately, a lot of my time goes into how AI changes the way we build software.",
			"I write and speak about search, platform engineering, and AI-assisted development. This site collects what I build and what I learn along the way.",
		],
	},
	career: {
		title: "Career",
		paragraphsHtml: [
			`At Adevinta, I work on search for ${linkEn("https://www.kleinanzeigen.de/", "Kleinanzeigen")}, Germany's largest classifieds marketplace. My focus is search relevance. I lead the migration from Elasticsearch to Vespa together with multiple teams, from relevance and architecture through to production.`,
			"I joined Core Ad Search in May 2026. Before that, I led multiple teams in advertising and built a greenfield retail media system for first-party ads. In both roles, I also work on making AI a practical part of how our engineers build software.",
			`Kleinanzeigen is part of ${linkEn("https://www.adevinta.com", "Adevinta")}, a group of classifieds marketplaces across Europe.`,
			`I believe anyone with a passion for technology can learn to code. That is why I create ${linkEn("https://x.com/sesigl", "content")}: I write, give talks, and mentor engineers earlier in their careers. It also keeps me sharp and connected to the wider engineering community.`,
		],
	},
	experience: {
		title: "Experience",
		count: (roles) => `${roles} roles`,
		items: [
			{
				start: "May 2026",
				end: "Present",
				role: "Staff Engineer (MTS 2) | Search Specialist, Core Ad Search",
				org: "Kleinanzeigen (Adevinta)",
				logo: "/images/logos/kleinanzeigen.png",
				logoFill: true,
				description:
					"I work on Kleinanzeigen Search, the search behind Germany's largest classifieds marketplace. My focus is search relevance. I lead the migration from Elasticsearch to Vespa, from relevance and architecture through to production. I also drive AI-assisted development: I build the tooling and run the training that help our engineers ship faster.",
			},
			{
				start: "Dec 2022",
				end: "May 2026",
				role: "Staff Engineer (MTS 2) | Architect, Advertising",
				org: "Adevinta",
				logo: "/images/logos/adevinta.png",
				description:
					"I designed an in-house retail media platform for first-party ads and led multiple teams from domain design to production: feed ingestion of large advertiser catalogs, ad retrieval on Elasticsearch on Kubernetes, and integration with an external auction and budget-pacing service. I built the A/B testing setup for first-party ads and co-ran AI workshops for around 30 engineers, which later scaled to the whole Kleinanzeigen engineering organization.",
			},
			{
				start: "Oct 2018",
				end: "Dec 2022",
				role: "Classifieds Senior Full-Stack Engineer | Tech Lead Advertising",
				org: "eBay",
				logo: "/images/logos/ebay.png",
				description:
					"First as Senior Full-Stack Engineer, later as Tech Lead for advertising. I led the split of a Java monolith into microservices with domain-driven design and built the advertising configuration platform for first-party content and third-party ads. It delivered configuration at 50k requests per second, on Cassandra and Google Spanner with a React frontend, and contributed to 10%+ year-over-year ad revenue growth. I also grew the team with backend and frontend engineers.",
			},
			{
				start: "Oct 2016",
				end: "Sep 2018",
				role: "Senior Full-Stack Engineer",
				org: "MisterSpex",
				logo: "/images/logos/mister-spex.png",
				description:
					"I led the contact lens subscription project, which launched in Germany and Sweden in 2018 and brought recurring revenue. On the core shop platform, I helped move from a Java monolith to Spring Boot microservices on Docker and Kubernetes, and introduced React for the frontend.",
			},
			{
				start: "Oct 2014",
				end: "Sep 2016",
				role: "Full-Stack Software Engineer",
				org: "Sopra Steria",
				logo: "/images/logos/sopra-steria.png",
				description:
					"I modernized a legacy Java Swing application and split frontend and backend out of a large monolith, and built web applications with Java, Spring, and ExtJS. I introduced a test-first approach that reduced post-deployment bugs by 30%, and helped the team adopt Scrum.",
			},
			{
				start: "Oct 2005",
				end: "Sep 2014",
				role: "High School, Computer Science Master & Freelancer",
				org: "Self-Employed",
				logo: "/images/logos/freelance.png",
				description:
					"I started coding as a teenager. At 17, I co-founded EliTurka, a social network for the Turkish market that was acquired before launch. After that, I did contract work for different companies while I finished high school and my Master's in Computer Science at Freie Universität Berlin.",
			},
		],
	},
	connect: {
		title: "Let's Connect",
		textHtml: `I am happy to talk about search, platforms, AI-assisted development, or new roles. Reach me by <a href="mailto:support@sebastiansigl.com">email</a> or on ${linkEn("https://x.com/sesigl", "X")}. I also teach what I learn: have a look at my <a href="${localizedPath("training", "en")}">AI training and coaching</a> for individuals and teams.`,
	},
};

const linkDe = externalLink("(öffnet in einem neuen Tab)");

const de: AboutContent = {
	seo: {
		title: "Über mich",
		description:
			"Sebastian Sigl ist Staff Engineer bei Adevinta. Er arbeitet an der Suchrelevanz von Kleinanzeigen und hat über 18 Jahre Erfahrung mit Hochlastsystemen.",
	},
	kicker: "Über mich",
	heading: { before: "Hi. Ich bin Sebastian", highlight: "@sesigl", after: "Sigl." },
	lede: "Staff Engineer bei Adevinta. Ich arbeite an Suche und Relevanz für Kleinanzeigen, Deutschlands größtes Kleinanzeigenportal. Über 18 Jahre Erfahrung mit Hochlastsystemen, Datenprodukten und Plattformen.",
	imageAlt: "Sebastian Sigl bei einem Vortrag auf der Bühne",
	bio: {
		title: "Kurzbiografie",
		paragraphs: [
			"Ich bin Softwareentwickler mit über 18 Jahren Erfahrung. Ich mag Probleme, bei denen Skalierung zählt: Suchplattformen, serverseitige Hochlastsysteme und daten- und ML-getriebene Produkte. Ich arbeite gern nah an der Infrastruktur, mit Containern und Cloud-nativen Technologien. In letzter Zeit beschäftigt mich vor allem, wie KI verändert, wie wir Software entwickeln.",
			"Ich schreibe und spreche über Suche, Platform Engineering und KI-gestützte Entwicklung. Auf dieser Website sammle ich, was ich baue und was ich dabei lerne.",
		],
	},
	career: {
		title: "Werdegang",
		paragraphsHtml: [
			`Bei Adevinta arbeite ich an der Suche von ${linkDe("https://www.kleinanzeigen.de/", "Kleinanzeigen")}, Deutschlands größtem Kleinanzeigenportal. Mein Schwerpunkt ist die Suchrelevanz. Ich leite die Migration von Elasticsearch zu Vespa gemeinsam mit mehreren Teams, von Relevanz und Architektur bis in die Produktion.`,
			"Im Mai 2026 bin ich zu Core Ad Search gewechselt. Davor habe ich mehrere Teams im Bereich Advertising geführt und ein neues Retail-Media-System für First-Party-Anzeigen aufgebaut. In beiden Rollen arbeite ich auch daran, KI zu einem praktischen Teil der täglichen Arbeit unserer Entwicklerinnen und Entwickler zu machen.",
			`Kleinanzeigen gehört zu ${linkDe("https://www.adevinta.com", "Adevinta")}, einer Gruppe von Kleinanzeigen-Marktplätzen in ganz Europa.`,
			`Ich bin überzeugt, dass alle, die sich für Technologie begeistern, programmieren lernen können. Deshalb erstelle ich ${linkDe("https://x.com/sesigl", "Inhalte")}: Ich schreibe, halte Vorträge und begleite Entwicklerinnen und Entwickler am Anfang ihrer Laufbahn als Mentor. Das hält mich außerdem fit und in Kontakt mit der Engineering-Community.`,
		],
	},
	experience: {
		title: "Erfahrung",
		count: (roles) => `${roles} Stationen`,
		items: [
			{
				start: "Mai 2026",
				end: "Heute",
				role: "Staff Engineer (MTS 2) | Search Specialist, Core Ad Search",
				roleLang: "en",
				org: "Kleinanzeigen (Adevinta)",
				logo: "/images/logos/kleinanzeigen.png",
				logoFill: true,
				description:
					"Ich arbeite an der Kleinanzeigen-Suche, der Suche hinter Deutschlands größtem Kleinanzeigenportal. Mein Schwerpunkt ist die Suchrelevanz. Ich leite die Migration von Elasticsearch zu Vespa, von Relevanz und Architektur bis in die Produktion. Außerdem treibe ich die KI-gestützte Entwicklung voran: Ich baue die Tools und gebe die Schulungen, mit denen unsere Entwicklerinnen und Entwickler schneller liefern.",
			},
			{
				start: "Dez. 2022",
				end: "Mai 2026",
				role: "Staff Engineer (MTS 2) | Architect, Advertising",
				roleLang: "en",
				org: "Adevinta",
				logo: "/images/logos/adevinta.png",
				description:
					"Ich habe eine eigene Retail-Media-Plattform für First-Party-Anzeigen entworfen und mehrere Teams vom Domain-Design bis in die Produktion geführt: den Feed-Import großer Werbekunden-Kataloge, das Anzeigen-Retrieval mit Elasticsearch auf Kubernetes und die Anbindung an einen externen Dienst für Auktion und Budget-Pacing. Ich habe das A/B-Testing für First-Party-Anzeigen aufgebaut und KI-Workshops für rund 30 Entwicklerinnen und Entwickler mitgeleitet, die später auf die gesamte Engineering-Organisation von Kleinanzeigen ausgeweitet wurden.",
			},
			{
				start: "Okt. 2018",
				end: "Dez. 2022",
				role: "Classifieds Senior Full-Stack Engineer | Tech Lead Advertising",
				roleLang: "en",
				org: "eBay",
				logo: "/images/logos/ebay.png",
				description:
					"Zuerst als Senior Full-Stack Engineer, später als Tech Lead für Advertising. Ich habe die Aufteilung eines Java-Monolithen in Microservices mit Domain-Driven Design geleitet und die Konfigurationsplattform für Werbung aufgebaut, für First-Party-Inhalte und Third-Party-Anzeigen. Sie lieferte Konfigurationen bei 50.000 Anfragen pro Sekunde aus, auf Cassandra und Google Spanner mit einem React-Frontend, und trug zu einem Wachstum der Werbeumsätze von über 10 % pro Jahr bei. Außerdem habe ich das Team um Entwicklerinnen und Entwickler für Backend und Frontend erweitert.",
			},
			{
				start: "Okt. 2016",
				end: "Sept. 2018",
				role: "Senior Full-Stack Engineer",
				roleLang: "en",
				org: "MisterSpex",
				logo: "/images/logos/mister-spex.png",
				description:
					"Ich habe das Projekt für das Kontaktlinsen-Abo geleitet, das 2018 in Deutschland und Schweden startete und wiederkehrende Umsätze brachte. Auf der zentralen Shop-Plattform habe ich den Umstieg von einem Java-Monolithen auf Spring-Boot-Microservices mit Docker und Kubernetes mitgestaltet und React im Frontend eingeführt.",
			},
			{
				start: "Okt. 2014",
				end: "Sept. 2016",
				role: "Full-Stack Software Engineer",
				roleLang: "en",
				org: "Sopra Steria",
				logo: "/images/logos/sopra-steria.png",
				description:
					"Ich habe eine alte Java-Swing-Anwendung modernisiert, Frontend und Backend aus einem großen Monolithen herausgelöst und Webanwendungen mit Java, Spring und ExtJS gebaut. Ich habe einen Test-First-Ansatz eingeführt, der die Fehler nach Deployments um 30 % reduzierte, und dem Team bei der Einführung von Scrum geholfen.",
			},
			{
				start: "Okt. 2005",
				end: "Sept. 2014",
				role: "Abitur, Informatik-Master & Freelancer",
				org: "Selbstständig",
				logo: "/images/logos/freelance.png",
				description:
					"Ich habe als Teenager mit dem Programmieren angefangen. Mit 17 habe ich EliTurka mitgegründet, ein soziales Netzwerk für den türkischen Markt, das noch vor dem Start übernommen wurde. Danach habe ich als Freelancer für verschiedene Unternehmen gearbeitet, während ich mein Abitur und meinen Master in Informatik an der Freien Universität Berlin gemacht habe.",
			},
		],
	},
	connect: {
		title: "Kontakt",
		textHtml: `Ich spreche gern über Suche, Plattformen, KI-gestützte Entwicklung oder neue Rollen. Du erreichst mich per <a href="mailto:support@sebastiansigl.com">E-Mail</a> oder auf ${linkDe("https://x.com/sesigl", "X")}. Was ich lerne, gebe ich auch weiter: Schau dir mein <a href="${localizedPath("training", "de")}">KI-Training und Coaching</a> für Einzelpersonen und Teams an.`,
	},
};

export const aboutContent: Record<Locale, AboutContent> = { en, de };
