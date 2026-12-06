import { c as createAstro, a as createComponent } from '../../chunks/astro/server_6_o1h4tw.mjs';
import 'kleur/colors';
import 'clsx';
export { renderers } from '../../renderers.mjs';

const $$Astro = createAstro("https://www.sebastiansigl.com");
const prerender = false;
const $$ = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$;
  const slug = Astro2.params.slug;
  return Astro2.redirect(`/blog/${slug}`);
}, "/home/user/personal-website/src/pages/posts/[...slug].astro", undefined);

const $$file = "/home/user/personal-website/src/pages/posts/[...slug].astro";
const $$url = "/posts/[...slug]";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$,
	file: $$file,
	prerender,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
