import { a as createComponent, r as renderTemplate, b as renderComponent } from '../../chunks/astro/server_6_o1h4tw.mjs';
import 'kleur/colors';
import { $ as $$SearchPage } from '../../chunks/SearchPage_CseqGD6M.mjs';
export { renderers } from '../../renderers.mjs';

const prerender = false;
const $$Suche = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "SearchPage", $$SearchPage, {})}`;
}, "/home/user/personal-website/src/pages/de/suche.astro", undefined);

const $$file = "/home/user/personal-website/src/pages/de/suche.astro";
const $$url = "/de/suche";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Suche,
	file: $$file,
	prerender,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
