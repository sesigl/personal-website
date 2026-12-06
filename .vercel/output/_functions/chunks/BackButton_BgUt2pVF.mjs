import { c as createAstro, a as createComponent, r as renderTemplate, m as maybeRenderHead, e as addAttribute, b as renderComponent } from './astro/server_6_o1h4tw.mjs';
import 'kleur/colors';
import { t as toLocale, u as useTranslations, a as $$Icon } from './Layout_ItGpXdaj.mjs';
import { l as localizedPath } from './routes_t4edGyLJ.mjs';

const $$Astro = createAstro("https://www.sebastiansigl.com");
const $$BackButton = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$BackButton;
  const locale = toLocale(Astro2.currentLocale);
  const t = useTranslations(locale);
  const { href = localizedPath("home", locale), label = t.backToArticles } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<a class="ss-back"${addAttribute(href, "href")}>${renderComponent($$result, "Icon", $$Icon, { "name": "chevronLeft", "size": 12 })}${label}</a>`;
}, "/home/user/personal-website/src/components/BackButton.astro", undefined);

export { $$BackButton as $ };
