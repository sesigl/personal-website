import { c as createAstro, a as createComponent, r as renderTemplate, m as maybeRenderHead, e as addAttribute, b as renderComponent } from './astro/server_6_o1h4tw.mjs';
import 'kleur/colors';
import { $ as $$Tag } from './PostRepository_BDJL39oR.mjs';
import { t as toLocale, u as useTranslations } from './Layout_ItGpXdaj.mjs';
import { c as categoryPath } from './routes_t4edGyLJ.mjs';

const $$Astro = createAstro("https://www.sebastiansigl.com");
const $$PostItem = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$PostItem;
  const locale = toLocale(Astro2.currentLocale);
  const t = useTranslations(locale).post;
  const MEDIA = {
    app: t.media.app,
    spotify: t.media.podcast,
    podcast: t.media.podcast,
    youtube: t.media.video,
    infographic: t.media.infographic,
    flashcards: t.media.flashcards,
    quiz: t.media.quiz
  };
  const articleLang = locale === "en" ? undefined : "en";
  const {
    title,
    description,
    date,
    readingTime,
    href,
    category,
    media,
    index,
    showTags = true,
    headingLevel = 3
  } = Astro2.props;
  const H = `h${headingLevel}`;
  const iso = typeof date === "string" ? date.slice(0, 10) : date.toISOString().slice(0, 10);
  const formats = media ? [...new Set(Object.keys(MEDIA).filter((key) => media[key]).map((key) => MEDIA[key]))] : [];
  const cls = ["ss-post", index == null && "ss-post--no-index"].filter(Boolean).join(" ");
  return renderTemplate`${maybeRenderHead()}<article${addAttribute(cls, "class")}> ${index != null ? renderTemplate`<span class="ss-post__n" aria-hidden="true">${String(index).padStart(3, "0")}</span>` : null} <time class="ss-post__date"${addAttribute(iso, "datetime")}>${iso}</time> <div class="ss-post__body"> ${renderComponent($$result, "H", H, { "class": "ss-post__title", "lang": articleLang }, { "default": ($$result2) => renderTemplate`<a${addAttribute(href, "href")} hreflang="en">${title}</a>` })} ${description ? renderTemplate`<p class="ss-post__desc"${addAttribute(articleLang, "lang")}>${description}</p>` : null} ${showTags && (category || formats.length) ? renderTemplate`<div class="ss-post__tags"> ${category ? renderTemplate`${renderComponent($$result, "Tag", $$Tag, { "href": categoryPath(category, locale) }, { "default": ($$result2) => renderTemplate`${category}` })}` : null} ${formats.map((format) => renderTemplate`${renderComponent($$result, "Tag", $$Tag, { "variant": "muted" }, { "default": ($$result2) => renderTemplate`${format}` })}`)} </div>` : null} </div> <span class="ss-post__time">${readingTime ? `${readingTime} ${t.minutes}` : ""}</span> </article>`;
}, "/home/user/personal-website/src/components/PostItem.astro", undefined);

const homeContent = {
  en: {
    seo: {
      title: "Software Engineer who loves frontend, backend, architecture, data and machine-learning.",
      description: "Writer, Speaker and Developer. I write about coding, startups, and my journey as a full-time software engineer.",
      category: {
        title: (name) => `${name} articles`,
        description: (name) => `${name} articles by Sebastian Sigl, Staff Engineer: notes on building software, systems and teams.`
      }
    },
    hero: {
      kicker: "Staff Engineer · Adevinta",
      avatarAlt: "Sebastian Sigl",
      before: "Notes on building software,",
      highlight: "systems",
      after: "and teams.",
      lede: "Long-form articles on AI-augmented engineering, search, and technical leadership. Some come with a podcast, video or infographic."
    },
    stats: {
      articles: "Articles",
      latest: "Latest",
      withMedia: "With podcast / video",
      topics: "Topics",
      topicsValue: "Tech · Leadership"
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
          href: "https://skillmatch.de/"
        },
        {
          title: "DDD Template for GoLang projects",
          description: "Domain Driven Design (DDD) template for Golang to properly organize a project with many useful tools set up.",
          logo: "/images/logos/ddd_template_go_v2.png",
          href: "https://github.com/sesigl/go-project-ddd-template"
        }
      ]
    }
  },
  de: {
    seo: {
      title: "Artikel über Software, KI, Suche und Führung",
      description: "Autor, Speaker und Entwickler. Ich schreibe über Softwareentwicklung, KI, Suche und technische Führung. Die Artikel sind auf Englisch.",
      category: {
        title: (name) => `Artikel zum Thema ${name}`,
        description: (name) => `Artikel zum Thema ${name} von Sebastian Sigl, Staff Engineer: Notizen über Software, Systeme und Teams. Die Artikel sind auf Englisch.`
      }
    },
    hero: {
      kicker: "Staff Engineer · Adevinta",
      avatarAlt: "Sebastian Sigl",
      before: "Notizen über Software,",
      highlight: "Systeme",
      after: "und Teams.",
      lede: "Ausführliche Artikel über KI-gestützte Softwareentwicklung, Suche und technische Führung, geschrieben auf Englisch. Manche gibt es auch als Podcast, Video oder Infografik."
    },
    stats: {
      articles: "Artikel",
      latest: "Neuester",
      withMedia: "Mit Podcast / Video",
      topics: "Themen",
      topicsValue: "Tech · Leadership"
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
          href: "https://skillmatch.de/"
        },
        {
          title: "DDD-Template für Go-Projekte",
          description: "Ein Template für Domain-Driven Design (DDD) in Go, das ein Projekt sauber strukturiert und viele nützliche Tools mitbringt.",
          logo: "/images/logos/ddd_template_go_v2.png",
          href: "https://github.com/sesigl/go-project-ddd-template"
        }
      ]
    }
  }
};

export { $$PostItem as $, homeContent as h };
