import { renderers } from './renderers.mjs';
import { c as createExports } from './chunks/entrypoint_PdicTlIm.mjs';
import { manifest } from './manifest_BzsOB_Gz.mjs';

const serverIslandMap = new Map();;

const _page0 = () => import('./pages/_image.astro.mjs');
const _page1 = () => import('./pages/_actions/_---path_.astro.mjs');
const _page2 = () => import('./pages/404.astro.mjs');
const _page3 = () => import('./pages/about.astro.mjs');
const _page4 = () => import('./pages/admin.astro.mjs');
const _page5 = () => import('./pages/ai-training.astro.mjs');
const _page6 = () => import('./pages/blog/_slug_/flashcards.astro.mjs');
const _page7 = () => import('./pages/blog/_slug_/quiz.astro.mjs');
const _page8 = () => import('./pages/blog/_---slug_.astro.mjs');
const _page9 = () => import('./pages/de/datenschutz.astro.mjs');
const _page10 = () => import('./pages/de/impressum.astro.mjs');
const _page11 = () => import('./pages/de/ki-training.astro.mjs');
const _page12 = () => import('./pages/de/newsletter.astro.mjs');
const _page13 = () => import('./pages/de/suche.astro.mjs');
const _page14 = () => import('./pages/de/ueber-mich.astro.mjs');
const _page15 = () => import('./pages/de/_category_.astro.mjs');
const _page16 = () => import('./pages/de.astro.mjs');
const _page17 = () => import('./pages/imprint.astro.mjs');
const _page18 = () => import('./pages/llms.txt.astro.mjs');
const _page19 = () => import('./pages/newsletter/unsubscribe/_unsubscribekey_.astro.mjs');
const _page20 = () => import('./pages/posts/_---slug_.astro.mjs');
const _page21 = () => import('./pages/privacy.astro.mjs');
const _page22 = () => import('./pages/rss.xml.astro.mjs');
const _page23 = () => import('./pages/search.astro.mjs');
const _page24 = () => import('./pages/subscribe.astro.mjs');
const _page25 = () => import('./pages/_category_.astro.mjs');
const _page26 = () => import('./pages/index.astro.mjs');
const pageMap = new Map([
    ["node_modules/astro/dist/assets/endpoint/generic.js", _page0],
    ["node_modules/astro/dist/actions/runtime/route.js", _page1],
    ["src/pages/404.astro", _page2],
    ["src/pages/about.astro", _page3],
    ["src/pages/admin/index.astro", _page4],
    ["src/pages/ai-training.astro", _page5],
    ["src/pages/blog/[slug]/flashcards.astro", _page6],
    ["src/pages/blog/[slug]/quiz.astro", _page7],
    ["src/pages/blog/[...slug].astro", _page8],
    ["src/pages/de/datenschutz.astro", _page9],
    ["src/pages/de/impressum.astro", _page10],
    ["src/pages/de/ki-training.astro", _page11],
    ["src/pages/de/newsletter.astro", _page12],
    ["src/pages/de/suche.astro", _page13],
    ["src/pages/de/ueber-mich.astro", _page14],
    ["src/pages/de/[category].astro", _page15],
    ["src/pages/de/index.astro", _page16],
    ["src/pages/imprint.astro", _page17],
    ["src/pages/llms.txt.ts", _page18],
    ["src/pages/newsletter/unsubscribe/[unsubscribeKey].astro", _page19],
    ["src/pages/posts/[...slug].astro", _page20],
    ["src/pages/privacy.astro", _page21],
    ["src/pages/rss.xml.js", _page22],
    ["src/pages/search.astro", _page23],
    ["src/pages/subscribe.astro", _page24],
    ["src/pages/[category].astro", _page25],
    ["src/pages/index.astro", _page26]
]);

const _manifest = Object.assign(manifest, {
    pageMap,
    serverIslandMap,
    renderers,
    actions: () => import('./_astro-internal_actions.mjs'),
    middleware: () => import('./_astro-internal_middleware.mjs')
});
const _args = {
    "middlewareSecret": "5df387cf-14d6-4a70-b64b-bf4ecd8c39d5",
    "skewProtection": false
};
const _exports = createExports(_manifest, _args);
const __astrojsSsrVirtualEntry = _exports.default;

export { __astrojsSsrVirtualEntry as default, pageMap };
