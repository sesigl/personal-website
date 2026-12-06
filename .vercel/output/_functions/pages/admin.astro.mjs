import { a as createComponent, r as renderTemplate, b as renderComponent, h as renderHead } from '../chunks/astro/server_6_o1h4tw.mjs';
import 'kleur/colors';
/* empty css                                       */
export { renderers } from '../renderers.mjs';

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const prerender = false;
const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate(_a || (_a = __template(['<html lang="en"> <head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><title>Newsletter admin | Sebastian Sigl</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap"><script>\n			(function () {\n				var stored = localStorage.getItem("dark-mode");\n				var dark =\n					stored === null\n						? window.matchMedia("(prefers-color-scheme: dark)").matches\n						: stored === "true";\n				document.documentElement.setAttribute(\n					"data-theme",\n					dark ? "dark" : "light",\n				);\n				document.documentElement.classList.toggle("dark", dark);\n			})();\n		<\/script>', '</head> <body style="min-height:100vh;background:var(--bg-page)"> <header class="ss-topbar"> <div class="ss-topbar__inner"> <a class="ss-brand" href="/"> <span class="ss-brand__mark" aria-hidden="true"></span>sebastian.sigl\n</a> <span class="ss-kicker hidden sm:inline">/ newsletter</span> <span class="ss-badge ss-badge--neutral hidden sm:inline-flex">Admin</span> <span style="flex:1"></span> <a class="ss-btn ss-btn--ghost ss-btn--sm" href="/">View site</a> </div> </header> ', " </body></html>"])), renderHead(), renderComponent($$result, "Editor", null, { "client:only": "react", "client:component-hydration": "only", "client:component-path": "/home/user/personal-website/src/components/admin/Editor", "client:component-export": "default" }));
}, "/home/user/personal-website/src/pages/admin/index.astro", undefined);

const $$file = "/home/user/personal-website/src/pages/admin/index.astro";
const $$url = "/admin";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
	__proto__: null,
	default: $$Index,
	file: $$file,
	prerender,
	url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
