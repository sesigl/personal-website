import type { InquiryAudience, InquiryFormat, InquiryLocale } from "../../domain/inquiry/TrainingInquiry";

/**
 * Copy for the AI Training & Coaching page, one object per language.
 *
 * Wording note: the offer is teaching (training, workshops, coaching, talks).
 * Keep it that way when you edit: no "consulting", no done-for-you delivery.
 */
export interface TrainingContent {
	locale: InquiryLocale;
	path: string;
	seo: { title: string; description: string; serviceName: string; serviceType: string };
	hero: { kicker: string; before: string; highlight: string; after: string; lede: string; cta: string };
	audiences: { title: string; items: { kicker: string; title: string; text: string }[] };
	topics: { title: string; intro: string; items: { title: string; text: string }[] };
	formats: { title: string; items: { id: InquiryFormat; title: string; audience: string; text: string }[] };
	start: { title: string; steps: string[] };
	about: {
		title: string;
		paragraphs: string[];
		writingIntro: string;
		writing: { title: string; href: string }[];
		aboutLink: string;
	};
	faq: { title: string; items: { question: string; answer: string }[] };
	inquiry: {
		title: string;
		intro: string;
		form: InquiryFormCopy;
	};
	aside: {
		kicker: string;
		title: string;
		text: string;
		cta: string;
		facts: { label: string; value: string }[];
		otherLanguage: { label: string; href: string; hreflang: InquiryLocale };
	};
}

export interface InquiryFormCopy {
	locale: InquiryLocale;
	name: string;
	email: string;
	organization: string;
	optional: string;
	audience: string;
	audienceOptions: Record<InquiryAudience, string>;
	format: string;
	formatOptions: Record<InquiryFormat, string>;
	message: string;
	messagePlaceholder: string;
	messageHint: string;
	submit: string;
	submitting: string;
	privacy: { before: string; link: string; href: string; after: string };
	noScript: string;
	status: {
		success: { title: string; text: string };
		invalid: { title: string; text: string };
		busy: { title: string; text: string };
		error: { title: string; text: string };
	};
}

const EN_PATH = "/ai-training";
const DE_PATH = "/de/ki-training";

const en: TrainingContent = {
	locale: "en",
	path: EN_PATH,
	seo: {
		title: "AI Training & Coaching for Teams and Individuals",
		description:
			"Hands-on AI training, workshops and 1:1 coaching by Staff Engineer Sebastian Sigl: personal agents, agentic coding, team practices. Remote or on-site in DACH.",
		serviceName: "AI Training & Coaching",
		serviceType: "AI training, workshops and coaching",
	},
	hero: {
		kicker: "Training · Workshops · Coaching",
		before: "AI training and coaching for",
		highlight: "engineers, teams and individuals",
		after: ".",
		lede: "I teach you how to get real work done with today's AI: personal agents, state-of-the-art models, coding harnesses and the team practices around them. We work hands-on with your own tasks, so what you learn keeps working after the session ends.",
		cta: "Send an inquiry",
	},
	audiences: {
		title: "Who is this for?",
		items: [
			{
				kicker: "Individuals",
				title: "You want AI to take work off your plate",
				text: "You have tried ChatGPT or Grok and you sense there is more in it. In 1:1 coaching we set up a personal agent that knows your context, and you build the habits that save you time every week, at work and in your private life.",
			},
			{
				kicker: "Companies and teams",
				title: "Your team has the licenses, but the way of working hasn't changed",
				text: "Many teams get access to AI tools and then use them as a better autocomplete. In workshops and programs your engineers learn agentic workflows on their own codebase, and your leadership learns how to guide the adoption with clear expectations.",
			},
		],
	},
	topics: {
		title: "What can you learn?",
		intro: "We pick the topics that match your goals. The aim is the same in every format: you get more done in less time, and you grow while you do it.",
		items: [
			{
				title: "Personal agents that work for you",
				text: "Set up a personal agent such as Hermes Agent, Grok, Claude or ChatGPT so it knows your context, remembers what matters and takes over recurring work like research, planning, writing and your inbox. You also learn where a human has to stay in the loop.",
			},
			{
				title: "AI engineering with state-of-the-art models",
				text: "Work with coding agents and harnesses such as Claude Code, Codex and Cursor the way experienced teams do: plan first, give the agent the right context, let tests and types act as guardrails, and review what comes back.",
			},
			{
				title: "Context engineering, skills and MCP",
				text: "An agent is only as good as the context it gets. You learn to write project instructions and reusable skills, to split work across subagents, and to add MCP servers only where they earn their context cost.",
			},
			{
				title: "Routines that run without you",
				text: "Turn recurring work into scheduled routines: a morning brief, a dependency update, a pull request that is watched until it is green. We start with one routine you really need and make it reliable before we add the next.",
			},
			{
				title: "Team practices for AI-assisted development",
				text: "Shared instructions, review rules, security and data boundaries, and a way to measure whether AI makes the team faster. These practices turn individual tricks into a team habit, and they help junior engineers keep learning while agents write more of the code.",
			},
			{
				title: "Evaluation, search and retrieval",
				text: "When you build AI into your product, you need to know if it works. I teach evaluation with judged test sets and LLM-as-a-judge, and how search relevance and retrieval decide the quality of a RAG system.",
			},
			{
				title: "AI literacy for leadership",
				text: "How models work, what they can and cannot do today, what they cost, and how to pick the first use cases. Your leadership team leaves with a shared language and a realistic picture, which is the base for every adoption decision.",
			},
		],
	},
	formats: {
		title: "How can we work together?",
		items: [
			{
				id: "individual-coaching",
				title: "1:1 coaching",
				audience: "Individuals",
				text: "Remote sessions of 60 to 90 minutes on your own tasks. We set up your tools together, you practice between the sessions, and we review what worked. A good fit for professionals, founders and engineers who want a personal sparring partner.",
			},
			{
				id: "team-workshop",
				title: "Team workshop",
				audience: "Teams",
				text: "Half a day or a full day, remote or on-site. Short inputs are followed by hands-on exercises in your own codebase and toolchain. Your engineers leave with a working setup and practices they can use the next morning.",
			},
			{
				id: "team-program",
				title: "Multi-week team program",
				audience: "Teams",
				text: "Weekly sessions over several weeks, with practice in between. New habits need repetition, so we introduce one practice at a time, look at real pull requests and adjust to what your team struggles with.",
			},
			{
				id: "adoption-coaching",
				title: "AI adoption coaching for leadership",
				audience: "Companies",
				text: "I teach your leadership team how AI works and coach you while you figure out your own way toward successful adoption: where to start, what to expect, how to bring people along and how to see if it pays off. You make the decisions, and you make them well informed.",
			},
			{
				id: "talk",
				title: "Talks and keynotes",
				audience: "Events",
				text: "Talks for conferences, meetups and company events on AI engineering, agentic coding and search. A talk gives a larger group a shared starting point.",
			},
		],
	},
	start: {
		title: "How do we start?",
		steps: [
			"You send me a short message about what you want to learn.",
			"We have a free intro call, so I understand your situation and your goals.",
			"You get a proposal with format, content and price. If it fits, we pick the dates.",
		],
	},
	about: {
		title: "Why learn this from me?",
		paragraphs: [
			"I am a Staff Engineer with 18+ years of experience, and I work on search for Kleinanzeigen, Germany's largest marketplace. AI-assisted development is part of my daily work there: I build the tooling and run the training that help our engineers ship faster.",
			"I co-ran AI workshops for around 30 engineers, and the format later scaled to the whole engineering organization. What I teach comes from practice with real teams, real codebases and real deadlines.",
			"I offer training and coaching as an independent freelance trainer. My work is teaching: you and your team build and own the results, and I don't sell tools or licenses, so my recommendations stay independent.",
		],
		writingIntro: "I also write about these topics. A few places to start:",
		writing: [
			{
				title: "Why Most Teams Fail at AI Coding (And the Two Strategies That Actually Work)",
				href: "/blog/disciplined-augmentation-augmented-coding-2",
			},
			{
				title: "MCP Servers Have a Context Cost. Make Sure They Earn It.",
				href: "/blog/mcp-servers-context-cost",
			},
			{
				title: "Bounded Contexts as Cognitive Boundaries for AI and Humans",
				href: "/blog/bounded-contexts-cognitive-boundaries-ai-humans",
			},
			{
				title: "The 5 Biases That Can Silently Kill Your LLM Evaluations",
				href: "/blog/llm-as-a-judge",
			},
		],
		aboutLink: "More about me",
	},
	faq: {
		title: "Questions people ask",
		items: [
			{
				question: "Do I need to be a programmer?",
				answer: "No. Personal agents, routines and AI literacy need no coding background. The AI engineering topics are made for software engineers and technical leads.",
			},
			{
				question: "Which tools and models do you work with?",
				answer: "I work with the current models from Anthropic, OpenAI, Google and xAI, with open models, and with the common coding harnesses. In a company we use the tools you already have approved, so nothing we practice breaks your rules.",
			},
			{
				question: "Is it remote or on-site, and in which language?",
				answer: "Remote sessions work worldwide. On-site workshops are possible in Germany, Austria and Switzerland. I teach in German or English.",
			},
			{
				question: "What does it cost?",
				answer: "It depends on the format, the group size and the preparation. The intro call is free, and after it you get a proposal with a fixed price.",
			},
			{
				question: "What about our confidential code and data?",
				answer: "We work inside your company's rules for tools and data. If you need a non-disclosure agreement, we sign it before the first session.",
			},
			{
				question: "Does training help with the AI literacy duty in the EU AI Act?",
				answer: "Article 4 of the EU AI Act asks companies that use AI systems to make sure their people have enough AI literacy. Hands-on training is a practical way to build that literacy and to document it. I am not a lawyer, so please check your legal questions with one.",
			},
		],
	},
	inquiry: {
		title: "Tell me what you want to learn",
		intro: "Write a few lines about you or your team and what you want to achieve. I usually reply within a few working days.",
		form: {
			locale: "en",
			name: "Name",
			email: "Email",
			organization: "Company",
			optional: "optional",
			audience: "I am writing",
			audienceOptions: {
				individual: "for myself",
				company: "for a company or team",
			},
			format: "I am interested in",
			formatOptions: {
				"individual-coaching": "1:1 coaching",
				"team-workshop": "Team workshop",
				"team-program": "Multi-week team program",
				"adoption-coaching": "AI adoption coaching for leadership",
				talk: "Talk or keynote",
				"not-sure": "Not sure yet",
			},
			message: "What do you want to learn?",
			messagePlaceholder: "Where do you stand today, and what should be different after the training?",
			messageHint: "A few sentences are enough.",
			submit: "Send inquiry",
			submitting: "Sending…",
			privacy: {
				before: "I use your details only to answer your inquiry. See the",
				link: "privacy policy",
				href: "/privacy",
				after: ".",
			},
			noScript: "The form needs JavaScript. You can also write to support@sebastiansigl.com.",
			status: {
				success: {
					title: "Thanks, your inquiry is in.",
					text: "I read every message myself and usually reply within a few working days.",
				},
				invalid: {
					title: "Please check your input.",
					text: "I need your name, a valid email address and a few sentences about what you want to learn.",
				},
				busy: {
					title: "Too many inquiries right now.",
					text: "Please try again later or write to support@sebastiansigl.com.",
				},
				error: {
					title: "Something went wrong.",
					text: "Please try again or write to support@sebastiansigl.com.",
				},
			},
		},
	},
	aside: {
		kicker: "Free intro call",
		title: "Not sure what fits?",
		text: "Tell me where you stand today. We find the right format in a short call.",
		cta: "Send an inquiry",
		facts: [
			{ label: "Formats", value: "1:1 coaching, workshops, programs, talks" },
			{ label: "Where", value: "Remote, on-site in DACH" },
			{ label: "Languages", value: "German, English" },
		],
		otherLanguage: { label: "Diese Seite auf Deutsch", href: DE_PATH, hreflang: "de" },
	},
};

const de: TrainingContent = {
	locale: "de",
	path: DE_PATH,
	seo: {
		title: "KI-Training & Coaching: Schulungen und Workshops",
		description:
			"KI-Schulungen, Workshops und 1:1-Coaching mit Staff Engineer Sebastian Sigl: persönliche KI-Agenten, agentisches Programmieren, Team-Praktiken. Auch remote.",
		serviceName: "KI-Training & Coaching",
		serviceType: "KI-Schulungen, Workshops und Coaching",
	},
	hero: {
		kicker: "Training · Workshops · Coaching",
		before: "KI-Training und Coaching für",
		highlight: "Teams, Unternehmen und Einzelpersonen",
		after: ".",
		lede: "Ich bringe dir bei, wie du mit aktueller KI echte Arbeit erledigst: mit persönlichen Agenten, den besten Modellen, Coding-Harnesses und den passenden Team-Praktiken. Wir arbeiten praktisch an deinen eigenen Aufgaben, damit das Gelernte auch nach dem Termin weiter funktioniert.",
		cta: "Anfrage senden",
	},
	audiences: {
		title: "Für wen ist das?",
		items: [
			{
				kicker: "Einzelpersonen",
				title: "Du möchtest, dass KI dir Arbeit abnimmt",
				text: "Du hast ChatGPT oder Grok ausprobiert und merkst, dass mehr darin steckt. Im 1:1-Coaching richten wir einen persönlichen Agenten ein, der deinen Kontext kennt, und du baust die Gewohnheiten auf, die dir jede Woche Zeit sparen, im Beruf und privat.",
			},
			{
				kicker: "Unternehmen und Teams",
				title: "Euer Team hat die Lizenzen, aber die Arbeitsweise ist dieselbe geblieben",
				text: "Viele Teams bekommen Zugang zu KI-Werkzeugen und nutzen sie dann als bessere Autovervollständigung. In Workshops und Programmen lernen eure Entwicklerinnen und Entwickler agentische Arbeitsweisen an ihrer eigenen Codebasis, und eure Führungskräfte lernen, wie sie die Einführung mit klaren Erwartungen begleiten.",
			},
		],
	},
	topics: {
		title: "Was kannst du lernen?",
		intro: "Wir wählen die Themen, die zu deinen Zielen passen. Das Ziel ist in jedem Format dasselbe: Du schaffst mehr in weniger Zeit und wächst dabei.",
		items: [
			{
				title: "Persönliche Agenten, die für dich arbeiten",
				text: "Richte einen persönlichen Agenten wie Hermes Agent, Grok, Claude oder ChatGPT so ein, dass er deinen Kontext kennt, sich das Wichtige merkt und wiederkehrende Arbeit übernimmt: Recherche, Planung, Texte und dein Postfach. Du lernst auch, wo ein Mensch die Kontrolle behalten muss.",
			},
			{
				title: "AI Engineering mit den besten Modellen",
				text: "Arbeite mit Coding-Agenten und Harnesses wie Claude Code, Codex und Cursor so, wie erfahrene Teams es tun: erst planen, dem Agenten den richtigen Kontext geben, Tests und Typen als Leitplanken nutzen und das Ergebnis prüfen.",
			},
			{
				title: "Context Engineering, Skills und MCP",
				text: "Ein Agent ist nur so gut wie der Kontext, den er bekommt. Du lernst, Projektanweisungen und wiederverwendbare Skills zu schreiben, Arbeit auf Subagenten zu verteilen und MCP-Server nur dort einzusetzen, wo sie ihre Kontextkosten wert sind.",
			},
			{
				title: "Routinen, die ohne dich laufen",
				text: "Mach aus wiederkehrender Arbeit geplante Routinen: ein Morgen-Briefing, ein Dependency-Update, ein Pull Request, der beobachtet wird, bis er grün ist. Wir beginnen mit einer Routine, die du wirklich brauchst, und machen sie zuverlässig, bevor die nächste dazukommt.",
			},
			{
				title: "Team-Praktiken für KI-gestützte Entwicklung",
				text: "Gemeinsame Anweisungen, Review-Regeln, Grenzen für Sicherheit und Daten und ein Weg zu messen, ob KI das Team schneller macht. Mit diesen Praktiken werden aus einzelnen Tricks Gewohnheiten im Team, und Junior-Entwickler lernen weiter, auch wenn Agenten mehr Code schreiben.",
			},
			{
				title: "Evaluation, Suche und Retrieval",
				text: "Wer KI in sein Produkt einbaut, muss wissen, ob sie funktioniert. Ich vermittle Evaluation mit bewerteten Testsets und LLM-as-a-Judge, und wie Suchrelevanz und Retrieval die Qualität eines RAG-Systems bestimmen.",
			},
			{
				title: "KI-Kompetenz für Führungskräfte",
				text: "Wie Modelle funktionieren, was sie heute können und was nicht, was sie kosten und wie man die ersten Anwendungsfälle auswählt. Euer Führungsteam geht mit einer gemeinsamen Sprache und einem realistischen Bild aus dem Termin, und das ist die Grundlage für jede Entscheidung zur Einführung.",
			},
		],
	},
	formats: {
		title: "Wie können wir zusammenarbeiten?",
		items: [
			{
				id: "individual-coaching",
				title: "1:1-Coaching",
				audience: "Einzelpersonen",
				text: "Remote-Termine von 60 bis 90 Minuten an deinen eigenen Aufgaben. Wir richten deine Werkzeuge gemeinsam ein, du übst zwischen den Terminen, und wir besprechen, was funktioniert hat. Passt für Berufstätige, Gründerinnen und Gründer und für Entwickler, die einen persönlichen Sparringspartner suchen.",
			},
			{
				id: "team-workshop",
				title: "Team-Workshop",
				audience: "Teams",
				text: "Ein halber oder ein ganzer Tag, remote oder vor Ort. Auf kurze Impulse folgen praktische Übungen in eurer eigenen Codebasis und Toolchain. Euer Team geht mit einem funktionierenden Setup und mit Praktiken nach Hause, die es am nächsten Morgen anwenden kann.",
			},
			{
				id: "team-program",
				title: "Mehrwöchiges Team-Programm",
				audience: "Teams",
				text: "Wöchentliche Termine über mehrere Wochen, mit Praxis dazwischen. Neue Gewohnheiten brauchen Wiederholung. Deshalb führen wir eine Praktik nach der anderen ein, schauen auf echte Pull Requests und gehen auf das ein, womit sich euer Team schwertut.",
			},
			{
				id: "adoption-coaching",
				title: "Coaching zur KI-Einführung für Führungskräfte",
				audience: "Unternehmen",
				text: "Ich vermittle eurem Führungsteam, wie KI funktioniert, und begleite euch als Coach, während ihr euren eigenen Weg zu einer erfolgreichen Einführung findet: wo ihr anfangt, was ihr erwarten könnt, wie ihr die Menschen mitnehmt und woran ihr erkennt, ob es sich auszahlt. Die Entscheidungen trefft ihr selbst, und ihr trefft sie gut informiert.",
			},
			{
				id: "talk",
				title: "Vorträge und Keynotes",
				audience: "Events",
				text: "Vorträge für Konferenzen, Meetups und Firmenveranstaltungen zu AI Engineering, agentischem Programmieren und Suche. Ein Vortrag gibt einer größeren Gruppe einen gemeinsamen Ausgangspunkt.",
			},
		],
	},
	start: {
		title: "Wie fangen wir an?",
		steps: [
			"Du schreibst mir kurz, was du lernen möchtest.",
			"Wir führen ein kostenloses Erstgespräch, damit ich deine Situation und deine Ziele verstehe.",
			"Du bekommst ein Angebot mit Format, Inhalten und Preis. Wenn es passt, legen wir die Termine fest.",
		],
	},
	about: {
		title: "Warum bei mir lernen?",
		paragraphs: [
			"Ich bin Staff Engineer mit über 18 Jahren Erfahrung und arbeite an der Suche von Kleinanzeigen, Deutschlands größtem Online-Marktplatz. KI-gestützte Entwicklung gehört dort zu meiner täglichen Arbeit: Ich baue die Werkzeuge und gebe die Schulungen, mit denen unsere Entwicklerinnen und Entwickler schneller liefern.",
			"Ich habe KI-Workshops für rund 30 Entwicklerinnen und Entwickler mitgeleitet, und das Format wurde später auf die gesamte Engineering-Organisation ausgeweitet. Was ich vermittle, kommt aus der Praxis mit echten Teams, echten Codebasen und echten Deadlines.",
			"Training und Coaching biete ich als unabhängiger, freiberuflicher Trainer an. Meine Arbeit ist das Unterrichten: Du und dein Team bauen die Ergebnisse selbst und behalten sie, und ich verkaufe keine Tools oder Lizenzen. So bleiben meine Empfehlungen unabhängig.",
		],
		writingIntro: "Ich schreibe auch über diese Themen (auf Englisch). Ein paar Einstiege:",
		writing: en.about.writing,
		aboutLink: "Mehr über mich (auf Englisch)",
	},
	faq: {
		title: "Häufige Fragen",
		items: [
			{
				question: "Muss ich programmieren können?",
				answer: "Nein. Für persönliche Agenten, Routinen und KI-Kompetenz brauchst du keinen Programmierhintergrund. Die Themen rund um AI Engineering richten sich an Softwareentwickler und technische Führungskräfte.",
			},
			{
				question: "Mit welchen Tools und Modellen arbeitest du?",
				answer: "Ich arbeite mit den aktuellen Modellen von Anthropic, OpenAI, Google und xAI, mit offenen Modellen und mit den gängigen Coding-Harnesses. Im Unternehmen nutzen wir die Tools, die bei euch bereits freigegeben sind, damit nichts von dem, was wir üben, gegen eure Regeln verstößt.",
			},
			{
				question: "Remote oder vor Ort, und in welcher Sprache?",
				answer: "Remote-Termine sind weltweit möglich. Workshops vor Ort biete ich in Deutschland, Österreich und der Schweiz an. Ich unterrichte auf Deutsch oder Englisch.",
			},
			{
				question: "Was kostet das?",
				answer: "Das hängt vom Format, von der Gruppengröße und von der Vorbereitung ab. Das Erstgespräch ist kostenlos, und danach bekommst du ein Angebot mit einem festen Preis.",
			},
			{
				question: "Was ist mit vertraulichem Code und vertraulichen Daten?",
				answer: "Wir arbeiten innerhalb der Regeln, die in eurem Unternehmen für Tools und Daten gelten. Wenn ihr eine Vertraulichkeitsvereinbarung braucht, unterschreiben wir sie vor dem ersten Termin.",
			},
			{
				question: "Hilft eine Schulung bei der Pflicht zur KI-Kompetenz aus der KI-Verordnung?",
				answer: "Artikel 4 der KI-Verordnung (EU AI Act) verlangt von Unternehmen, die KI-Systeme einsetzen, dass ihre Mitarbeitenden über ausreichende KI-Kompetenz verfügen. Eine praxisnahe Schulung ist ein guter Weg, diese Kompetenz aufzubauen und zu dokumentieren. Ich bin kein Jurist, rechtliche Fragen klärst du bitte mit einer Anwältin oder einem Anwalt.",
			},
		],
	},
	inquiry: {
		title: "Schreib mir, was du lernen möchtest",
		intro: "Schreib ein paar Zeilen über dich oder dein Team und darüber, was ihr erreichen wollt. Ich antworte in der Regel innerhalb weniger Werktage.",
		form: {
			locale: "de",
			name: "Name",
			email: "E-Mail",
			organization: "Unternehmen",
			optional: "optional",
			audience: "Ich schreibe",
			audienceOptions: {
				individual: "für mich selbst",
				company: "für ein Unternehmen oder Team",
			},
			format: "Mich interessiert",
			formatOptions: {
				"individual-coaching": "1:1-Coaching",
				"team-workshop": "Team-Workshop",
				"team-program": "Mehrwöchiges Team-Programm",
				"adoption-coaching": "Coaching zur KI-Einführung für Führungskräfte",
				talk: "Vortrag oder Keynote",
				"not-sure": "Weiß ich noch nicht",
			},
			message: "Was möchtest du lernen?",
			messagePlaceholder: "Wo stehst du heute, und was soll nach dem Training anders sein?",
			messageHint: "Ein paar Sätze genügen.",
			submit: "Anfrage senden",
			submitting: "Wird gesendet…",
			privacy: {
				before: "Ich verwende deine Angaben nur, um deine Anfrage zu beantworten. Mehr dazu in der",
				link: "Datenschutzerklärung",
				href: "/de/datenschutz",
				after: ".",
			},
			noScript: "Das Formular braucht JavaScript. Du kannst auch an support@sebastiansigl.com schreiben.",
			status: {
				success: {
					title: "Danke, deine Anfrage ist angekommen.",
					text: "Ich lese jede Nachricht selbst und antworte in der Regel innerhalb weniger Werktage.",
				},
				invalid: {
					title: "Bitte prüfe deine Angaben.",
					text: "Ich brauche deinen Namen, eine gültige E-Mail-Adresse und ein paar Sätze dazu, was du lernen möchtest.",
				},
				busy: {
					title: "Gerade kommen zu viele Anfragen an.",
					text: "Bitte versuch es später noch einmal oder schreib an support@sebastiansigl.com.",
				},
				error: {
					title: "Etwas ist schiefgelaufen.",
					text: "Bitte versuch es noch einmal oder schreib an support@sebastiansigl.com.",
				},
			},
		},
	},
	aside: {
		kicker: "Kostenloses Erstgespräch",
		title: "Unsicher, was passt?",
		text: "Erzähl mir, wo du heute stehst. In einem kurzen Gespräch finden wir das passende Format.",
		cta: "Anfrage senden",
		facts: [
			{ label: "Formate", value: "1:1-Coaching, Workshops, Programme, Vorträge" },
			{ label: "Ort", value: "Remote, vor Ort in DACH" },
			{ label: "Sprachen", value: "Deutsch, Englisch" },
		],
		otherLanguage: { label: "This page in English", href: EN_PATH, hreflang: "en" },
	},
};

export const trainingContent: Record<InquiryLocale, TrainingContent> = { en, de };

/** hreflang alternates, shared by both language versions. */
export const trainingAlternates = [
	{ hreflang: "en", href: EN_PATH },
	{ hreflang: "de", href: DE_PATH },
	{ hreflang: "x-default", href: EN_PATH },
];
