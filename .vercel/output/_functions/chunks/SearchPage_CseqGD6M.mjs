import { c as createAstro, a as createComponent, r as renderTemplate, b as renderComponent, m as maybeRenderHead, e as addAttribute } from './astro/server_6_o1h4tw.mjs';
import 'kleur/colors';
import { $ as $$BackButton } from './BackButton_BgUt2pVF.mjs';
import { t as toLocale, $ as $$Layout, a as $$Icon, p as plural, u as useTranslations } from './Layout_ItGpXdaj.mjs';
import { h as homeContent, $ as $$PostItem } from './homeContent_DoPWYKXk.mjs';
import { $ as $$WidgetBook } from './WidgetBook_CbyGKx8Z.mjs';
import { P as PostRepository } from './PostRepository_BDJL39oR.mjs';
import { r as routePaths, l as localizedPath, a as articlePath, c as categoryPath } from './routes_t4edGyLJ.mjs';

const searchContent = {
  en: {
    seo: {
      empty: "Search the archive",
      results: (query) => `Search results for “${query}”`,
      category: (query) => `Articles in “${query}”`,
      emptyDescription: "Search all articles on sebastiansigl.com about AI-augmented engineering, search and technical leadership.",
      description: (query) => `Find the most relevant blog posts and resources covering “${query}” on sebastiansigl.com.`
    },
    kicker: { search: "Search", category: "Topic" },
    title: {
      empty: "Search the archive",
      results: (query) => `Results for “${query}”`,
      category: (query) => `Articles in “${query}”`
    },
    label: "Search articles",
    placeholder: "Try “search”, “AI” or “leadership”",
    submit: "Search",
    noResults: (query) => `No articles match “${query}”.`,
    browse: { before: "Try a broader term, or browse", between: "and", after: "." }
  },
  de: {
    seo: {
      empty: "Archiv durchsuchen",
      results: (query) => `Suchergebnisse für „${query}“`,
      category: (query) => `Artikel zum Thema „${query}“`,
      emptyDescription: "Durchsuche alle Artikel auf sebastiansigl.com zu KI-gestützter Entwicklung, Suche und technischer Führung. Die Artikel sind auf Englisch.",
      description: (query) => `Die passendsten Artikel und Ressourcen zu „${query}“ auf sebastiansigl.com. Die Artikel sind auf Englisch.`
    },
    kicker: { search: "Suche", category: "Thema" },
    title: {
      empty: "Archiv durchsuchen",
      results: (query) => `Ergebnisse für „${query}“`,
      category: (query) => `Artikel zum Thema „${query}“`
    },
    label: "Artikel durchsuchen",
    // The articles are in English, so English search terms find the most.
    placeholder: "Versuch „search“, „AI“ oder „leadership“",
    submit: "Suchen",
    noResults: (query) => `Kein Artikel passt zu „${query}“.`,
    browse: { before: "Versuch einen allgemeineren Begriff oder stöbere in", between: "und", after: "." }
  }
};

const $$Astro = createAstro("https://www.sebastiansigl.com");
const $$SearchPage = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$SearchPage;
  const locale = toLocale(Astro2.currentLocale);
  const t = useTranslations(locale);
  const content = searchContent[locale];
  const categories = homeContent[locale].categories;
  const postRepository = new PostRepository();
  const params = Astro2.url.searchParams;
  const searchQuery = params.get("q")?.trim() ?? "";
  const isCategoryOnly = params.get("categoryOnly") !== null;
  let searchResultPosts = [];
  if (searchQuery) {
    searchResultPosts = await postRepository.findPostByQuery(searchQuery, isCategoryOnly);
  }
  const seoMetaTitle = searchQuery ? isCategoryOnly ? content.seo.category(searchQuery) : content.seo.results(searchQuery) : content.seo.empty;
  const heading = searchQuery ? isCategoryOnly ? content.title.category(searchQuery) : content.title.results(searchQuery) : content.title.empty;
  return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "active": "search", "title": seoMetaTitle, "description": searchQuery ? content.seo.description(searchQuery) : content.seo.emptyDescription, "searchQuery": isCategoryOnly ? "" : searchQuery, "paths": routePaths("search"), "noindex": true }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<div class="ss-page"> <div class="ss-page__col"> <div class="ss-stack-6"> <div>${renderComponent($$result2, "BackButton", $$BackButton, {})}</div> <div class="ss-stack-4"> <div class="ss-kicker">${isCategoryOnly ? content.kicker.category : content.kicker.search}</div> <h1 class="ss-h1" aria-live="polite">${heading}</h1> <form role="search" method="get"${addAttribute(localizedPath("search", locale), "action")} style="display:flex;gap:8px;max-width:560px"> <div style="flex:1"> <label class="ss-sr-only" for="search-page">${content.label}</label> <div class="ss-input-wrap"> <span class="ss-input-wrap__icon">${renderComponent($$result2, "Icon", $$Icon, { "name": "search", "size": 14 })}</span> <input id="search-page" class="ss-input ss-input--lg" type="search" name="q"${addAttribute(content.placeholder, "placeholder")}${addAttribute(searchQuery, "value")}> </div> </div> <button class="ss-btn ss-btn--primary ss-btn--lg" type="submit">${content.submit}</button> </form> </div> <div> ${searchQuery ? renderTemplate`<div class="ss-toolbar"> <span class="ss-kicker"> ${searchResultPosts.length} ${plural(searchResultPosts.length, t.articleCount)} </span> </div>` : null} ${searchResultPosts.length ? renderTemplate`<ol class="ss-post-list"> ${searchResultPosts.map((post) => renderTemplate`<li> ${renderComponent($$result2, "PostItem", $$PostItem, { "title": post.data.title, "description": post.data.description, "date": post.data.pubDate, "readingTime": post.data.readingTimeInMinutes ?? 10, "href": post.data.link ?? articlePath(post.data.slug), "category": post.data.category, "showTags": true, "headingLevel": 2 })} </li>`)} </ol>` : searchQuery ? renderTemplate`<div class="ss-empty"> <p class="ss-h4">${content.noResults(searchQuery)}</p> <p> ${content.browse.before}${" "}<a${addAttribute(categoryPath("tech", locale), "href")}>${categories.tech}</a>${" "}${content.browse.between}${" "}<a${addAttribute(categoryPath("leadership", locale), "href")}>${categories.leadership}</a>${content.browse.after} </p> </div>` : null} </div> </div> </div> <aside class="ss-page__aside"${addAttribute(t.sidebar, "aria-label")}> <div class="ss-page__sticky"> ${renderComponent($$result2, "WidgetBook", $$WidgetBook, {})} </div> </aside> </div> ` })}`;
}, "/home/user/personal-website/src/components/pages/SearchPage.astro", undefined);

export { $$SearchPage as $ };
