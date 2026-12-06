import type { InquiryAudience, InquiryFormat, InquiryLocale } from "../../domain/inquiry/TrainingInquiry";

/**
 * Copy for the AI Training & Coaching page, one object per language.
 *
 * Wording note: the offer is teaching (training, workshops, coaching, talks).
 * Keep it that way when you edit: no "consulting", no done-for-you delivery.
 */
export interface TrainingContent {
	locale: InquiryLocale;
	seo: { title: string; description: string; serviceName: string; serviceType: string };
	hero: { kicker: string; before: string; highlight: string; after: string; lede: string; cta: string };
	audiences: { title: string; items: { kicker: string; title: string; text: string }[] };
	topics: { title: string; intro: string; items: { title: string; text: string }[] };
	formats: {
		title: string;
		items: { id: InquiryFormat; title: string; audience: string; text: string }[];
		/** A second way to the form, for readers who stop after the formats. */
		cta: { text: string; link: string };
	};
	start: { title: string; steps: string[] };
	about: {
		title: string;
		paragraphs: string[];
		writingIntro: string;
		talksLink: string;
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
	};
}

export interface InquiryFormCopy {
	locale: InquiryLocale;
	name: string;
	email: string;
	/** Shown by the browser when the address has no domain, for example "name@company". */
	emailFormat: string;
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
	privacy: { before: string; link: string; after: string };
	noScript: string;
	status: {
		success: { title: string; text: string };
		invalid: { title: string; text: string };
		busy: { title: string; text: string };
		check: { title: string; text: string };
		error: { title: string; text: string };
	};
}

const en: TrainingContent = {
	locale: "en",
	seo: {
		title: "AI Training, Workshops & Coaching for Teams",
		description:
			"Hands-on AI training, workshops and 1:1 AI coaching with Staff Engineer Sebastian Sigl: personal agents, agentic coding, team practices. Remote or on-site.",
		serviceName: "AI Training & Coaching",
		serviceType: "AI training, workshops and coaching",
	},
	hero: {
		kicker: "Training · Workshops · Coaching",
		before: "AI training, workshops and coaching for",
		highlight: "teams, companies and individuals",
		after: ".",
		lede: "I teach you how to get real work done with today's AI: personal agents, current models, coding agents and the team practices around them. You practice hands-on with your own tasks, so what you learn keeps working after the session ends.",
		cta: "Send an inquiry",
	},
	audiences: {
		title: "Who is this for?",
		items: [
			{
				kicker: "Individuals",
				title: "You want AI to take work off your plate",
				text: "You have tried ChatGPT or Grok and you sense there is more in it. In 1:1 AI coaching you set up, with my guidance, a personal agent that knows your context. You also build the habits that save you time every week, at work and in your private life.",
			},
			{
				kicker: "Companies and teams",
				title: "Your team has the licenses, but the way of working hasn't changed",
				text: "Many teams get access to AI tools and then use them as a better autocomplete. In AI workshops and team programs your engineers learn agentic workflows on their own codebase, and your leadership learns how to guide the adoption with clear expectations.",
			},
		],
	},
	topics: {
		title: "What can you learn?",
		intro: "We pick the topics that match your goals. The aim is the same in every format: you get more done in less time, and you build skills that keep paying off when the tools change.",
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
				text: "Turn recurring work into scheduled routines: a morning brief, a dependency update, a pull request that is watched until it is green. You start with one routine you really need and learn to make it reliable before you add the next.",
			},
			{
				title: "Team practices for AI-assisted development",
				text: "Shared instructions, review rules, clear rules for security and data, and a way to measure whether AI makes the team faster. These practices turn individual tricks into a team habit, and they help junior engineers keep learning while agents write more of the code.",
			},
			{
				title: "Evaluation, search and retrieval",
				text: "When you build AI into your product, you need to know if it works. You learn to evaluate with judged test sets and LLM-as-a-judge, and you learn how search relevance and retrieval decide the quality of a RAG system.",
			},
			{
				title: "AI literacy for leadership",
				text: "How models work, what they can and cannot do today, what they cost, and how to pick the first use cases. Your leadership team leaves with a shared language and a realistic picture, which is the basis for every adoption decision.",
			},
		],
	},
	formats: {
		title: "Which formats are there?",
		items: [
			{
				id: "individual-coaching",
				title: "1:1 coaching",
				audience: "Individuals",
				text: "Remote sessions of 60 to 90 minutes on your own tasks. You set up your tools with my guidance, practice between the sessions, and we review what worked. The content comes from the topics above, for example personal agents, routines or agentic coding. For professionals, founders and engineers who want to learn with personal guidance.",
			},
			{
				id: "team-workshop",
				title: "Team workshop",
				audience: "Teams",
				text: "Half a day or a full day, remote or on-site. Short explanations are followed by hands-on exercises in your own codebase and toolchain. By the end, everyone has set up their own environment and knows practices they can use the next morning.",
			},
			{
				id: "team-program",
				title: "Multi-week team program",
				audience: "Teams",
				text: "Weekly sessions over several weeks, with practice in between. New habits need repetition, so your team learns one practice at a time, we look at real pull requests together, and I adjust the content to what the team struggles with.",
			},
			{
				id: "adoption-coaching",
				title: "AI adoption coaching for leadership",
				audience: "Companies",
				text: "I teach your leadership team how AI works and how to plan the adoption: choosing the first use cases, setting expectations, bringing people along and measuring the effect. You apply these methods to your company and make the decisions yourselves.",
			},
			{
				id: "talk",
				title: "Talks and keynotes",
				audience: "Events",
				text: "Talks for conferences, meetups and company events on AI engineering, agentic coding and search.",
			},
		],
		cta: {
			text: "Not sure which format fits? We'll find out in a free intro call.",
			link: "Send an inquiry",
		},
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
			"I am a Staff Engineer with 18+ years of experience, and I work on search for Kleinanzeigen, Germany's largest classifieds marketplace. AI-assisted development is part of my daily work there: I build the tooling and run the training that help our engineers ship faster.",
			"I co-ran AI workshops for around 30 engineers, and the format later scaled to the whole engineering organization. What I teach is what worked in those workshops and in my daily work.",
			"I offer training and coaching as a freelance trainer. My work is teaching: you and your team build and own the results. I don't sell tools or licenses, so what I teach isn't tied to a vendor.",
		],
		writingIntro: "I also write about these topics. A few places to start:",
		talksLink: "Watch my talks",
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
				answer: "I work with the current models from Anthropic, OpenAI, Google and xAI, with open models, and with the common coding harnesses. In a company we use the tools you have already approved, so nothing we practice breaks your rules.",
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
				question: "Does training help with AI literacy under the EU AI Act?",
				answer: "Article 4 of the EU AI Act is about AI literacy: companies should make sure that the people who work with AI systems know enough about them. Hands-on training is a practical way to build that literacy. The rules around the AI Act are still changing, and I am not a lawyer, so please check your legal questions with one.",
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
			emailFormat: "An address like name@example.com",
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
				"adoption-coaching": "AI adoption coaching",
				talk: "Talk or keynote",
				"not-sure": "Not sure yet",
			},
			message: "What do you want to learn?",
			messagePlaceholder: "Where are you with AI today, and what should be different after the training?",
			messageHint: "A few sentences are enough.",
			submit: "Send inquiry",
			submitting: "Sending…",
			privacy: {
				before: "I use your details only to answer your inquiry. See the",
				link: "privacy policy",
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
				check: {
					title: "The spam check did not complete.",
					text: "Please try again. If it keeps failing, write to support@sebastiansigl.com.",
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
		text: "Tell me where you are with AI today. We'll find the right format in a short call.",
		cta: "Send an inquiry",
		facts: [
			{ label: "Formats", value: "1:1 coaching, workshops, programs, talks" },
			{ label: "Where", value: "Remote, or on-site in Germany, Austria and Switzerland" },
			{ label: "Languages", value: "German, English" },
		],
	},
};

const de: TrainingContent = {
	locale: "de",
	seo: {
		title: "KI-Schulung, KI-Workshop & Coaching für Teams",
		description:
			"KI-Schulungen, KI-Workshops und 1:1-KI-Coaching mit Staff Engineer Sebastian Sigl: persönliche KI-Agenten, agentisches Programmieren, Team-Praktiken.",
		serviceName: "KI-Training & Coaching",
		serviceType: "KI-Schulungen, Workshops und Coaching",
	},
	hero: {
		kicker: "KI-Training · Workshops · Coaching",
		before: "KI-Schulungen, Workshops und Coaching für",
		highlight: "Teams, Unternehmen und Einzelpersonen",
		after: ".",
		lede: "Ich bringe dir bei, wie du mit der KI von heute deine Arbeit erledigst: mit persönlichen Agenten, aktuellen Modellen, Coding-Agenten und den passenden Team-Praktiken. Du übst an deinen eigenen Aufgaben. So kannst du das Gelernte auch nach dem Termin anwenden.",
		cta: "Zum Anfrageformular",
	},
	audiences: {
		title: "Für wen ist das?",
		items: [
			{
				kicker: "Einzelpersonen",
				title: "Du möchtest, dass KI dir Arbeit abnimmt",
				text: "Du hast ChatGPT oder Grok ausprobiert und merkst, dass mehr darin steckt. Im 1:1-KI-Coaching richtest du unter meiner Anleitung einen persönlichen Agenten ein, der deinen Kontext kennt, und baust die Gewohnheiten auf, die dir jede Woche Zeit sparen, im Beruf und privat.",
			},
			{
				kicker: "Unternehmen und Teams",
				title: "Euer Team hat die Lizenzen, aber die Arbeitsweise ist dieselbe geblieben",
				text: "Viele Teams bekommen Zugang zu KI-Tools und nutzen sie dann als bessere Autovervollständigung. In KI-Workshops und Team-Programmen lernen eure Entwicklerinnen und Entwickler agentische Arbeitsweisen an ihrer eigenen Codebasis, und eure Führungskräfte lernen, wie sie die Einführung mit klaren Erwartungen begleiten.",
			},
		],
	},
	topics: {
		title: "Was kannst du lernen?",
		intro: "Wir wählen die Themen, die zu deinen Zielen passen. Das Ziel ist in jedem Format dasselbe: Du schaffst mehr in weniger Zeit und baust Fähigkeiten auf, die sich auch dann noch auszahlen, wenn die Tools wechseln.",
		items: [
			{
				title: "Persönliche Agenten, die für dich arbeiten",
				text: "Richte einen persönlichen Agenten wie Hermes Agent, Grok, Claude oder ChatGPT so ein, dass er deinen Kontext kennt, sich das Wichtige merkt und wiederkehrende Arbeit übernimmt: Recherche, Planung, Texte und dein Postfach. Du lernst auch, wo ein Mensch die Kontrolle behalten muss.",
			},
			{
				title: "AI Engineering mit State-of-the-Art-Modellen",
				text: "Arbeite mit Coding-Agenten und Harnesses wie Claude Code, Codex und Cursor so, wie erfahrene Teams es tun: erst planen, dem Agenten den richtigen Kontext geben, Tests und Typen als Leitplanken nutzen und das Ergebnis prüfen.",
			},
			{
				title: "Context Engineering, Skills und MCP",
				text: "Ein Agent ist nur so gut wie der Kontext, den er bekommt. Du lernst, Projektanweisungen und wiederverwendbare Skills zu schreiben, Arbeit auf Subagenten zu verteilen und MCP-Server nur dort einzusetzen, wo sie ihre Kontextkosten wert sind.",
			},
			{
				title: "Routinen, die ohne dich laufen",
				text: "Mach aus wiederkehrender Arbeit zeitgesteuerte Routinen: ein Morgen-Briefing, ein Dependency-Update, ein Pull Request, der beobachtet wird, bis er grün ist. Du beginnst mit einer Routine, die du wirklich brauchst, und lernst, sie zuverlässig zu machen, bevor die nächste dazukommt.",
			},
			{
				title: "Team-Praktiken für KI-gestützte Entwicklung",
				text: "Gemeinsame Anweisungen, Review-Regeln, klare Regeln für Sicherheit und Daten und eine Methode, mit der ihr messt, ob KI das Team schneller macht. Mit diesen Praktiken werden aus einzelnen Tricks Gewohnheiten im Team, und Juniors lernen weiter, auch wenn Agenten mehr Code schreiben.",
			},
			{
				title: "Evaluation, Suche und Retrieval",
				text: "Wer KI in sein Produkt einbaut, muss wissen, ob sie funktioniert. Du lernst, mit bewerteten Testsets und LLM-as-a-Judge zu evaluieren, und du lernst, wie Suchrelevanz und Retrieval die Qualität eines RAG-Systems bestimmen.",
			},
			{
				title: "KI-Kompetenz für Führungskräfte",
				text: "Wie Modelle funktionieren, was sie heute können und was nicht, was sie kosten und wie man die ersten Anwendungsfälle auswählt. Euer Führungsteam geht mit einer gemeinsamen Sprache und einem realistischen Bild aus dem Termin. Das ist die Grundlage für jede Entscheidung zur Einführung.",
			},
		],
	},
	formats: {
		title: "Welche Formate gibt es?",
		items: [
			{
				id: "individual-coaching",
				title: "1:1-Coaching",
				audience: "Einzelpersonen",
				text: "Remote-Termine von 60 bis 90 Minuten an deinen eigenen Aufgaben. Du richtest deine Tools unter meiner Anleitung ein, übst zwischen den Terminen, und wir besprechen, was funktioniert hat. Die Inhalte kommen aus den Themen oben, zum Beispiel persönliche Agenten, Routinen oder agentisches Programmieren. Geeignet für Berufstätige, Gründerinnen und Gründer sowie Entwicklerinnen und Entwickler, die mit persönlicher Anleitung lernen möchten.",
			},
			{
				id: "team-workshop",
				title: "Team-Workshop",
				audience: "Teams",
				text: "Ein halber oder ein ganzer Tag, remote oder vor Ort. Auf kurze Erklärungen folgen praktische Übungen in eurer eigenen Codebasis und Toolchain. Am Ende haben alle ihre eigene Umgebung eingerichtet und kennen Praktiken, die sie am nächsten Morgen anwenden können.",
			},
			{
				id: "team-program",
				title: "Mehrwöchiges Team-Programm",
				audience: "Teams",
				text: "Wöchentliche Termine über mehrere Wochen, mit Übungsphasen dazwischen. Neue Gewohnheiten brauchen Wiederholung. Deshalb lernt euer Team eine Arbeitsweise nach der anderen, wir sehen uns gemeinsam echte Pull Requests an, und ich passe die Inhalte an das an, womit sich das Team schwertut.",
			},
			{
				id: "adoption-coaching",
				title: "Coaching zur KI-Einführung für Führungskräfte",
				audience: "Unternehmen",
				text: "Euer Führungsteam lernt, wie KI funktioniert und mit welchen Methoden ihr die Einführung plant: die ersten Anwendungsfälle auswählen, Erwartungen klären, die Menschen mitnehmen und die Wirkung messen. Ihr wendet die Methoden auf euer Unternehmen an und trefft die Entscheidungen selbst.",
			},
			{
				id: "talk",
				title: "Vorträge und Keynotes",
				audience: "Events",
				text: "Vorträge für Konferenzen, Meetups und Firmenveranstaltungen zu AI Engineering, agentischem Programmieren und Suche.",
			},
		],
		cta: {
			text: "Unsicher, welches Format passt? Das klären wir in einem kostenlosen Erstgespräch.",
			link: "Zum Anfrageformular",
		},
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
			"Ich bin Staff Engineer mit über 18 Jahren Erfahrung und arbeite an der Suche von Kleinanzeigen, Deutschlands größtem Kleinanzeigenportal. KI-gestützte Entwicklung gehört dort zu meiner täglichen Arbeit: Ich baue die Tools und gebe die Schulungen, mit denen unsere Entwicklerinnen und Entwickler schneller liefern.",
			"Ich habe KI-Workshops für rund 30 Entwicklerinnen und Entwickler mitgeleitet, und das Format wurde später auf die gesamte Engineering-Organisation ausgeweitet. Ich unterrichte, was sich dort und in meiner täglichen Arbeit bewährt hat.",
			"Training und Coaching biete ich als freiberuflicher Trainer an. Meine Arbeit ist das Unterrichten: Was dabei entsteht, erarbeitet ihr selbst, und es gehört euch. Ich verkaufe keine Tools oder Lizenzen. Was ich unterrichte, ist deshalb herstellerunabhängig.",
		],
		writingIntro: "Ich schreibe auch über diese Themen (auf Englisch). Ein paar Artikel zum Einstieg:",
		talksLink: "Meine Vorträge ansehen",
		aboutLink: "Mehr über mich",
	},
	faq: {
		title: "Häufige Fragen",
		items: [
			{
				question: "Muss ich programmieren können?",
				answer: "Nein. Für persönliche Agenten, Routinen und KI-Kompetenz brauchst du keine Programmierkenntnisse. Die Themen rund um AI Engineering richten sich an Softwareentwicklerinnen und -entwickler und an technische Führungskräfte.",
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
				question: "Hilft eine KI-Schulung bei der KI-Kompetenz nach der KI-Verordnung?",
				answer: "In Artikel 4 der KI-Verordnung (EU AI Act) geht es um KI-Kompetenz: Unternehmen sollen dafür sorgen, dass alle, die bei ihnen mit KI-Systemen arbeiten, genug darüber wissen. Eine praxisnahe KI-Schulung ist ein guter Weg, diese Kompetenz aufzubauen. Die Regeln rund um die KI-Verordnung ändern sich noch, und ich bin kein Jurist. Rechtliche Fragen klärst du bitte mit einer Anwältin oder einem Anwalt.",
			},
		],
	},
	inquiry: {
		title: "Schreib mir, was du lernen möchtest",
		intro: "Schreib ein paar Zeilen über dich oder dein Team und darüber, was du erreichen möchtest. Ich antworte in der Regel innerhalb weniger Werktage.",
		form: {
			locale: "de",
			name: "Name",
			email: "E-Mail",
			emailFormat: "Eine Adresse wie name@beispiel.de",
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
				"adoption-coaching": "Coaching zur KI-Einführung",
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
				check: {
					title: "Die Spam-Prüfung wurde nicht abgeschlossen.",
					text: "Bitte versuch es noch einmal. Wenn es weiter nicht klappt, schreib an support@sebastiansigl.com.",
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
		cta: "Zum Anfrageformular",
		facts: [
			{ label: "Formate", value: "1:1-Coaching, Workshops, Programme, Vorträge" },
			{ label: "Ort", value: "Remote, vor Ort im DACH-Raum" },
			{ label: "Sprachen", value: "Deutsch, Englisch" },
		],
	},
};

export const trainingContent: Record<InquiryLocale, TrainingContent> = { en, de };

/**
 * Slugs of the articles the training page recommends. The page looks them up
 * in the blog collection, so a renamed or removed article fails the build
 * instead of leaving a dead link.
 */
export const TRAINING_ARTICLE_SLUGS = [
	"why-teams-fail-ai-coding-strategies-that-work",
	"mcp-servers-context-cost",
	"bounded-contexts-cognitive-boundaries-ai-humans",
	"llm-judge-biases-and-how-to-fix-them",
];
