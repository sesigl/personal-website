const ROUTES = {
  home: { en: "/", de: "/de" },
  about: { en: "/about", de: "/de/ueber-mich" },
  training: { en: "/ai-training", de: "/de/ki-training" },
  subscribe: { en: "/subscribe", de: "/de/newsletter" },
  search: { en: "/search", de: "/de/suche" },
  imprint: { en: "/imprint", de: "/de/impressum" },
  privacy: { en: "/privacy", de: "/de/datenschutz" }
};
const ALL_CATEGORY = "all";
function routePaths(route) {
  return ROUTES[route];
}
function localizedPath(route, locale) {
  return ROUTES[route][locale];
}
function categoryPaths(category) {
  if (category === ALL_CATEGORY) {
    return ROUTES.home;
  }
  return { en: `/${category}`, de: `/de/${category}` };
}
function categoryPath(category, locale) {
  return categoryPaths(category)[locale];
}
function articlePath(slug) {
  return `/blog/${slug}`;
}
function alternateLinks(paths) {
  return [
    { hreflang: "en", href: paths.en },
    { hreflang: "de", href: paths.de },
    { hreflang: "x-default", href: paths.en }
  ];
}

export { ALL_CATEGORY as A, articlePath as a, categoryPaths as b, categoryPath as c, alternateLinks as d, localizedPath as l, routePaths as r };
