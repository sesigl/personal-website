import { c as createAstro, a as createComponent, r as renderTemplate, m as maybeRenderHead, e as addAttribute } from './astro/server_6_o1h4tw.mjs';
import 'kleur/colors';
import 'clsx';
import { u as useTranslations } from './Layout_ItGpXdaj.mjs';

const $$Astro = createAstro("https://www.sebastiansigl.com");
const $$WidgetBook = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$WidgetBook;
  const t = useTranslations(Astro2.currentLocale).bookWidget;
  const {
    title = t.title,
    text = t.text,
    cover = "/images/book-2.png",
    href = "https://sesigl.gumroad.com/"
  } = Astro2.props;
  return renderTemplate`${maybeRenderHead()}<section class="ss-card"> <a class="ss-widget__book"${addAttribute(href, "href")} hreflang="en" target="_blank" rel="noopener noreferrer"> ${cover ? renderTemplate`<img class="ss-widget__cover"${addAttribute(cover, "src")} width="72" height="92" alt="">` : renderTemplate`<span></span>`} <span class="ss-widget"> <span class="ss-kicker">${t.kicker}</span> <span class="ss-widget__title" style="font-size:var(--fs-base)">${title}</span> ${text ? renderTemplate`<span class="ss-widget__text">${text}</span>` : null} </span> <span class="ss-sr-only">${t.newTab}</span> </a> </section>`;
}, "/home/user/personal-website/src/components/WidgetBook.astro", undefined);

export { $$WidgetBook as $ };
