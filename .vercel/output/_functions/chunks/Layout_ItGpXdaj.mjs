import { c as createAstro, a as createComponent, r as renderTemplate, e as addAttribute, u as unescapeHTML, m as maybeRenderHead, b as renderComponent, f as renderScript, d as renderSlot, h as renderHead } from './astro/server_6_o1h4tw.mjs';
import 'kleur/colors';
import 'clsx';
import { c as getImage } from './_astro_assets_CvBBSDSj.mjs';
import { d as alternateLinks, l as localizedPath } from './routes_t4edGyLJ.mjs';
/* empty css                               */

const LOCALES = ["en", "de"];
const DEFAULT_LOCALE = "en";
const OG_LOCALES = { en: "en_US", de: "de_DE" };
function toLocale(value) {
  return LOCALES.find((locale) => locale === value) ?? DEFAULT_LOCALE;
}
function otherLocale(locale) {
  return locale === "en" ? "de" : "en";
}

var __freeze$1 = Object.freeze;
var __defProp$1 = Object.defineProperty;
var __template$1 = (cooked, raw) => __freeze$1(__defProp$1(cooked, "raw", { value: __freeze$1(cooked.slice()) }));
var _a$1;
const $$Astro$6 = createAstro("https://www.sebastiansigl.com");
const $$BaseHead = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$6, $$props, $$slots);
  Astro2.self = $$BaseHead;
  const {
    title,
    description,
    image = "/src/images/about_v3.png",
    canonicalLink,
    paths,
    structuredData,
    noindex = false
  } = Astro2.props;
  const locale = toLocale(Astro2.currentLocale);
  const withTrailingSlash = Astro2.url.pathname.endsWith("/");
  const toCanonicalUrl = (path) => new URL(withTrailingSlash && !path.endsWith("/") ? `${path}/` : path, Astro2.site);
  const alternates = paths && !noindex ? alternateLinks(paths).map((alternate) => ({ ...alternate, href: toCanonicalUrl(alternate.href) })) : [];
  const canonicalURL = canonicalLink ? canonicalLink : new URL(Astro2.url.pathname, Astro2.site);
  const showCanonical = !noindex || Boolean(canonicalLink);
  const images = /* #__PURE__ */ Object.assign({"/src/images/about_v3.png": () => import('./about_v3_vKEMr4v2.mjs'),"/src/images/blog/posts/5-chatgpt-prompts-blog-post.png": () => import('./5-chatgpt-prompts-blog-post_C9J7wsFo.mjs'),"/src/images/blog/posts/agentic_coding_1/agentic_ai_pair_programming.jpg": () => import('./agentic_ai_pair_programming_CTPboiIQ.mjs'),"/src/images/blog/posts/agentic_coding_1/ipev-cycle.png": () => import('./ipev-cycle_BrHqkPmc.mjs'),"/src/images/blog/posts/agentic_coding_2/agentic_coding_2.png": () => import('./agentic_coding_2_DJKieFPm.mjs'),"/src/images/blog/posts/agentic_coding_2/define-generation-refinement.png": () => import('./define-generation-refinement_D6aid_Uk.mjs'),"/src/images/blog/posts/agentic_coding_2/vibe-coding.png": () => import('./vibe-coding_DaXBivbi.mjs'),"/src/images/blog/posts/aws_solution_architect_associate/aws_cover.jpeg": () => import('./aws_cover_D7fp4hdX.mjs'),"/src/images/blog/posts/aws_solution_architect_associate/aws_exam_tips.jpeg": () => import('./aws_exam_tips_B592SG-G.mjs'),"/src/images/blog/posts/aws_solution_architect_associate/aws_journey_continues.jpeg": () => import('./aws_journey_continues_BhyKniJI.mjs'),"/src/images/blog/posts/aws_solution_architect_associate/aws_play_game.jpeg": () => import('./aws_play_game_CwMKh2dA.mjs'),"/src/images/blog/posts/aws_solution_architect_associate/aws_tech_overview.jpeg": () => import('./aws_tech_overview_FM8nCe99.mjs'),"/src/images/blog/posts/aws_solution_architect_associate/aws_train_exam.jpeg": () => import('./aws_train_exam_r1dO_0xh.mjs'),"/src/images/blog/posts/bounded-contexts-cognitive-boundaries/bounded-contexts-ai-cognitive.png": () => import('./bounded-contexts-ai-cognitive_DvhdBSgU.mjs'),"/src/images/blog/posts/data-engineer-thread-image-2.png": () => import('./data-engineer-thread-image-2_BWjcIKOu.mjs'),"/src/images/blog/posts/empowered-execution-in-large-organizations/empowered-execution-in-large-organizations.webp": () => import('./empowered-execution-in-large-organizations_DeltsfIp.mjs'),"/src/images/blog/posts/event-sourcing-simplified.png": () => import('./event-sourcing-simplified_CPVbmYN6.mjs'),"/src/images/blog/posts/event-sourcing/command_entity_event_infographic.png": () => import('./command_entity_event_infographic_CZHBfkUQ.mjs'),"/src/images/blog/posts/event-sourcing/event-sourcing-components-infographic.png": () => import('./event-sourcing-components-infographic_CckEOvEk.mjs'),"/src/images/blog/posts/js-array-methods-blog-post-image.jpeg": () => import('./js-array-methods-blog-post-image_Bhw1vNqy.mjs'),"/src/images/blog/posts/llm-judge-biases/llm-judge-biases.png": () => import('./llm-judge-biases_gzp1vnvm.mjs'),"/src/images/blog/posts/mcp-servers-context-cost/hero.png": () => import('./hero_h4z6OGvT.mjs'),"/src/images/blog/posts/meeting-madness.png": () => import('./meeting-madness_B-Gixpt9.mjs'),"/src/images/blog/posts/post-thumb-01.jpg": () => import('./post-thumb-01_QDkozUZj.mjs'),"/src/images/blog/posts/post-thumb-02.jpg": () => import('./post-thumb-02_B2lEj-Rw.mjs'),"/src/images/blog/posts/post-thumb-03.jpg": () => import('./post-thumb-03_CSp7od8a.mjs'),"/src/images/blog/posts/post-thumb-04.jpg": () => import('./post-thumb-04_YaiqAkur.mjs'),"/src/images/blog/posts/post-thumb-05.jpg": () => import('./post-thumb-05_BFna3UQq.mjs'),"/src/images/blog/posts/post-thumb-06.jpg": () => import('./post-thumb-06_CHknNrC6.mjs'),"/src/images/blog/posts/post-thumb-07.jpg": () => import('./post-thumb-07_SWl2rbYu.mjs'),"/src/images/blog/posts/post-thumb-08.jpg": () => import('./post-thumb-08_cnABKVL0.mjs'),"/src/images/blog/posts/python-testing/python-testing.png": () => import('./python-testing_BZAikwZ_.mjs'),"/src/images/blog/posts/rebuilding-search-lessons-learned/bellcurve_search_meme.png": () => import('./bellcurve_search_meme_B6eMoHF1.mjs'),"/src/images/blog/posts/rebuilding-search-lessons-learned/search_lesson_learned.png": () => import('./search_lesson_learned_CyRqPHJH.mjs'),"/src/images/blog/posts/search-evolution/00-evaluation/hero.png": () => import('./hero_DYKpDIGy.mjs'),"/src/images/blog/posts/search-evolution/00-evaluation/ndcg-worked.png": () => import('./ndcg-worked_BWewPYHu.mjs'),"/src/images/blog/posts/search-evolution/01-recency/hero.jpg": () => import('./hero_BHO_qyVp.mjs'),"/src/images/blog/posts/search-evolution/01-recency/inverted-index.jpg": () => import('./inverted-index_CfsGpiWQ.mjs'),"/src/images/blog/posts/search-evolution/01-recency/matching-then-ordering.jpg": () => import('./matching-then-ordering_BOr9KSiB.mjs'),"/src/images/blog/posts/search-evolution/02-normalization/group-lookup.jpg": () => import('./group-lookup_Bn4dJXnZ.mjs'),"/src/images/blog/posts/search-evolution/02-normalization/hero.jpg": () => import('./hero_MMdIQ0rO.mjs'),"/src/images/blog/posts/search-evolution/02-normalization/recall-vs-recency.jpg": () => import('./recall-vs-recency_D7CWY2W6.mjs'),"/src/images/blog/posts/search-evolution/03-bm25/bm25-signals.jpg": () => import('./bm25-signals_CUUXV3X5.mjs'),"/src/images/blog/posts/search-evolution/03-bm25/hero.jpg": () => import('./hero_D3ur0CY5.mjs'),"/src/images/blog/posts/search-evolution/03-bm25/text-fit-beats-age.jpg": () => import('./text-fit-beats-age_-eBhsGwh.mjs'),"/src/images/blog/posts/search-evolution/04-spelling/edit-distance.jpg": () => import('./edit-distance_DpPL8v_w.mjs'),"/src/images/blog/posts/search-evolution/04-spelling/hero.jpg": () => import('./hero_DIFdLrHL.mjs'),"/src/images/blog/posts/search-evolution/04-spelling/two-close-words.jpg": () => import('./two-close-words_CNTpbDbx.mjs'),"/src/images/blog/posts/self-assessment.png": () => import('./self-assessment_BpMnR2gV.mjs'),"/src/images/blog/posts/separating-decision-gathering-and-making/Diverse-Hands-Unity.webp": () => import('./Diverse-Hands-Unity_DtHBxVqo.mjs'),"/src/images/blog/posts/separating-decision-gathering-and-making/Diverse-Team-Brainstorming.webp": () => import('./Diverse-Team-Brainstorming_DQmvEqTt.mjs'),"/src/images/blog/posts/separating-decision-gathering-and-making/Fork-in-the-Road-2024-10-20.webp": () => import('./Fork-in-the-Road-2024-10-20_BN9TYcOB.mjs'),"/src/images/blog/posts/systems-thinking-in-software-engineering/balancing-loop.png": () => import('./balancing-loop_ClYVvNMJ.mjs'),"/src/images/blog/posts/systems-thinking-in-software-engineering/death-spiral.png": () => import('./death-spiral_nNww6Hhs.mjs'),"/src/images/blog/posts/systems-thinking-in-software-engineering/reignforcing-loops.png": () => import('./reignforcing-loops_BtenlLCn.mjs'),"/src/images/blog/posts/systems-thinking-in-software-engineering/system-thinking-diagram.png": () => import('./system-thinking-diagram_wpIGjDMt.mjs'),"/src/images/blog/posts/systems-thinking-in-software-engineering/systems-thinking-in-software-engineering.png": () => import('./systems-thinking-in-software-engineering_BdyswEeg.mjs'),"/src/images/blog/posts/systems-thinking-in-software-engineering/think-beyond-events.png": () => import('./think-beyond-events_B7EFMMn8.mjs'),"/src/images/blog/posts/understand-coupling/2-devs-in-front-of-a-whiteboard.png": () => import('./2-devs-in-front-of-a-whiteboard_CyIFNgGR.mjs'),"/src/images/blog/posts/understand-coupling/cascading-effects.webp": () => import('./cascading-effects_BJfH1nQR.mjs'),"/src/images/blog/posts/understand-coupling/effort-coupling.png": () => import('./effort-coupling_DXQp2mJF.mjs')});
  const heroImagePath = image;
  if (!heroImagePath || !images[heroImagePath]) throw new Error(`"${heroImagePath}" does not exist in glob: "src/images/**/*.{jpeg,jpg,png,gif}"`);
  const heroImagePathResolved = images[heroImagePath]();
  const socialImage = (await getImage({ src: heroImagePathResolved, width: 1024 })).src;
  const socialImageFullPath = new URL(socialImage, Astro2.url);
  return renderTemplate`<link rel="sitemap" href="/sitemap-index.xml"><link rel="alternate" type="application/rss+xml"${addAttribute(title, "title")}${addAttribute(new URL("rss.xml", Astro2.site), "href")}><!-- Global Metadata --><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><meta name="generator"${addAttribute(Astro2.generator, "content")}><!-- Fonts: Geist + Geist Mono (SIL OFL) --><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Geist+Mono:wght@400;500&display=swap"><!-- Canonical URL -->${noindex ? renderTemplate`<meta name="robots" content="noindex,follow">` : null}${showCanonical ? renderTemplate`<link rel="canonical"${addAttribute(canonicalURL, "href")}>` : null}${alternates.map((alternate) => renderTemplate`<link rel="alternate"${addAttribute(alternate.hreflang, "hreflang")}${addAttribute(alternate.href, "href")}>`)}<!-- Primary Meta Tags --><title>${title}</title><meta name="title"${addAttribute(title, "content")}><meta name="description"${addAttribute(description, "content")}><!-- Open Graph / Facebook --><meta property="og:type" content="website"><meta property="og:locale"${addAttribute(OG_LOCALES[locale], "content")}>${paths && !noindex ? renderTemplate`<meta property="og:locale:alternate"${addAttribute(OG_LOCALES[otherLocale(locale)], "content")}>` : null}<meta property="og:url"${addAttribute(canonicalURL, "content")}><meta property="og:title"${addAttribute(title, "content")}><meta property="og:description"${addAttribute(description, "content")}><meta property="og:image"${addAttribute(socialImageFullPath, "content")}><!-- Twitter --><meta name="twitter:card" content="summary_large_image"><meta name="twitter:url"${addAttribute(canonicalURL, "content")}><meta name="twitter:title"${addAttribute(title, "content")}><meta name="twitter:description"${addAttribute(description, "content")}><meta name="twitter:image"${addAttribute(socialImageFullPath, "content")}>${structuredData ? renderTemplate(_a$1 || (_a$1 = __template$1(['<script type="application/ld+json">', "<\/script>"])), unescapeHTML(JSON.stringify(structuredData).replace(/</g, "\\u003c"))) : null}`;
}, "/home/user/personal-website/src/components/BaseHead.astro", undefined);

const $$Astro$5 = createAstro("https://www.sebastiansigl.com");
const $$Icon = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$5, $$props, $$slots);
  Astro2.self = $$Icon;
  const ICONS = {
    search: {
      vb: "0 0 16 16",
      w: 16,
      h: 16,
      p: [
        [
          "M7 14c-3.86 0-7-3.14-7-7s3.14-7 7-7 7 3.14 7 7-3.14 7-7 7zM7 2C4.243 2 2 4.243 2 7s2.243 5 5 5 5-2.243 5-5-2.243-5-5-5zm8.707 12.293a.999.999 0 11-1.414 1.414L11.9 13.314a8.019 8.019 0 001.414-1.414l2.393 2.393z"
        ]
      ]
    },
    sun: {
      vb: "0 0 16 16",
      w: 16,
      h: 16,
      p: [
        [
          "M7 0h2v2H7zM12.88 1.637l1.414 1.415-1.415 1.413-1.413-1.414zM14 7h2v2h-2zM12.95 14.433l-1.414-1.413 1.413-1.415 1.415 1.414zM7 14h2v2H7zM2.98 14.364l-1.413-1.415 1.414-1.414 1.414 1.415zM0 7h2v2H0zM3.05 1.706 4.463 3.12 3.05 4.535 1.636 3.12z",
          0.7
        ],
        ["M8 4C5.8 4 4 5.8 4 8s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4Z"]
      ]
    },
    moon: {
      vb: "0 0 16 16",
      w: 16,
      h: 16,
      p: [
        ["M6.2 1C3.2 1.8 1 4.6 1 7.9 1 11.8 4.2 15 8.1 15c3.3 0 6-2.2 6.9-5.2C9.7 11.2 4.8 6.3 6.2 1Z"],
        [
          "M12.5 5a.625.625 0 0 1-.625-.625 1.252 1.252 0 0 0-1.25-1.25.625.625 0 1 1 0-1.25 1.252 1.252 0 0 0 1.25-1.25.625.625 0 1 1 1.25 0c.001.69.56 1.249 1.25 1.25a.625.625 0 1 1 0 1.25c-.69.001-1.249.56-1.25 1.25A.625.625 0 0 1 12.5 5Z",
          0.7
        ]
      ]
    },
    home: {
      vb: "0 0 21 19",
      w: 21,
      h: 19,
      p: [
        ["M4 7v11h13V7l-6.5-5z", 0.16],
        ["m10.433 3.242-8.837 6.56L.404 8.198l10.02-7.44L20.59 8.194l-1.18 1.614-8.977-6.565ZM16 17V9h2v10H3V9h2v8h11Z"]
      ]
    },
    about: {
      vb: "0 0 20 20",
      w: 20,
      h: 20,
      p: [
        ["M10 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8Z", 0.16],
        ["M9 5h2v2H9V5Zm0 4h2v6H9V9Zm1-9C4.48 0 0 4.48 0 10s4.48 10 10 10 10-4.48 10-10S15.52 0 10 0Zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8Z"]
      ]
    },
    training: {
      vb: "0 0 20 20",
      w: 20,
      h: 20,
      p: [
        ["M10 3 2 7l8 4 8-4z", 0.16],
        [
          "M10 1.882 20 6.9v6.1h-2V8.118l-2 1V14c0 2.03-2.9 3.5-6 3.5S4 16.03 4 14V9.118L0 7.118v-.236l10-5ZM6 10.118V14c0 .47 1.6 1.5 4 1.5s4-1.03 4-1.5v-3.882l-4 2-4-2ZM4.472 7 10 9.764 15.528 7 10 4.236 4.472 7Z"
        ]
      ]
    },
    subscribe: {
      vb: "0 0 21 21",
      w: 21,
      h: 21,
      p: [
        ["m13.4 18-3-7.4-7.4-3L19 2z", 0.16],
        ["M13.331 15.169 17.37 3.63 5.831 7.669l5.337 2.163 2.163 5.337Zm-3.699-3.801L.17 7.53 20.63.37l-7.161 20.461-3.837-9.463Z"]
      ]
    },
    arrowRight: {
      vb: "0 0 14 12",
      w: 14,
      h: 12,
      p: [["M9.586 5 6.293 1.707 7.707.293 13.414 6l-5.707 5.707-1.414-1.414L9.586 7H0V5h9.586Z"]]
    },
    chevronLeft: {
      vb: "8 8 18 18",
      w: 18,
      h: 18,
      p: [["m16.414 17 3.293 3.293-1.414 1.414L13.586 17l4.707-4.707 1.414 1.414z"]]
    },
    play: {
      vb: "14 13 14 14",
      w: 14,
      h: 14,
      p: [["m24.765 19.5-6.263-4.375a.626.626 0 0 0-1.002.5v8.75c0 .5.564.812 1.002.5l6.263-4.375a.65.65 0 0 0 0-1Z"]]
    },
    check: {
      vb: "0 0 12 12",
      w: 12,
      h: 12,
      p: [["M10.28 2.28L3.989 8.575 1.695 6.28A1 1 0 00.28 7.695l3 3a1 1 0 001.414 0l7-7A1 1 0 0010.28 2.28z"]]
    },
    x: {
      vb: "0 0 300 271",
      w: 16,
      h: 16,
      p: [
        ["m236 0h46l-101 115 118 156h-92.6l-72.5-94.8-83 94.8h-46l107-123-113-148h94.9l65.5 86.6zm-16.1 244h25.5l-165-218h-27.4z"]
      ]
    },
    instagram: {
      vb: "0 0 24 24",
      w: 16,
      h: 16,
      p: [
        [
          "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"
        ]
      ]
    },
    linkedin: {
      vb: "0 0 24 24",
      w: 16,
      h: 16,
      p: [
        [
          "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"
        ]
      ]
    },
    github: {
      vb: "8 8 16 16",
      w: 16,
      h: 16,
      p: [
        [
          "M16 8.2c-4.4 0-8 3.6-8 8 0 3.5 2.3 6.5 5.5 7.6.4.1.5-.2.5-.4V22c-2.2.5-2.7-1-2.7-1-.4-.9-.9-1.2-.9-1.2-.7-.5.1-.5.1-.5.8.1 1.2.8 1.2.8.7 1.3 1.9.9 2.3.7.1-.5.3-.9.5-1.1-1.8-.2-3.6-.9-3.6-4 0-.9.3-1.6.8-2.1-.1-.2-.4-1 .1-2.1 0 0 .7-.2 2.2.8.6-.2 1.3-.3 2-.3s1.4.1 2 .3c1.5-1 2.2-.8 2.2-.8.4 1.1.2 1.9.1 2.1.5.6.8 1.3.8 2.1 0 3.1-1.9 3.7-3.7 3.9.3.4.6.9.6 1.6v2.2c0 .2.1.5.6.4 3.2-1.1 5.5-4.1 5.5-7.6-.1-4.4-3.7-8-8.1-8z"
        ]
      ]
    },
    patreon: {
      vb: "0 -4.5 256 256",
      w: 16,
      h: 16,
      p: [
        [
          "M45.1355837,0 L45.1355837,246.35001 L0,246.35001 L0,0 L45.1355837,0 Z M163.657111,0 C214.65668,0 256,41.3433196 256,92.3428889 C256,143.342458 214.65668,184.685778 163.657111,184.685778 C112.657542,184.685778 71.3142222,143.342458 71.3142222,92.3428889 C71.3142222,41.3433196 112.657542,0 163.657111,0 Z"
        ]
      ]
    },
    facebook: {
      vb: "8 8 16 16",
      w: 16,
      h: 16,
      p: [
        [
          "M14.023 24 14 17h-3v-3h3v-2c0-2.7 1.672-4 4.08-4 1.153 0 2.144.086 2.433.124v2.821h-1.67c-1.31 0-1.563.623-1.563 1.536V14H21l-1 3h-2.72v7h-3.257Z"
        ]
      ]
    },
    twitter: {
      vb: "8 8 16 16",
      w: 16,
      h: 16,
      p: [
        [
          "M24 11.5c-.6.3-1.2.4-1.9.5.7-.4 1.2-1 1.4-1.8-.6.4-1.3.6-2.1.8-.6-.6-1.5-1-2.4-1-1.7 0-3.2 1.5-3.2 3.3 0 .3 0 .5.1.7-2.7-.1-5.2-1.4-6.8-3.4-.3.5-.4 1-.4 1.7 0 1.1.6 2.1 1.5 2.7-.5 0-1-.2-1.5-.4 0 1.6 1.1 2.9 2.6 3.2-.3.1-.6.1-.9.1-.2 0-.4 0-.6-.1.4 1.3 1.6 2.3 3.1 2.3-1.1.9-2.5 1.4-4.1 1.4H8c1.5.9 3.2 1.5 5 1.5 6 0 9.3-5 9.3-9.3v-.4c.7-.5 1.3-1.1 1.7-1.8z"
        ]
      ]
    }
  };
  const { name, size, title, class: className } = Astro2.props;
  const def = ICONS[name];
  const w = size ?? def.w;
  const h = size ? size * (def.h / def.w) : def.h;
  return renderTemplate`${maybeRenderHead()}<svg${addAttribute(className, "class")}${addAttribute(w, "width")}${addAttribute(h, "height")}${addAttribute(def.vb, "viewBox")} fill="currentColor" xmlns="http://www.w3.org/2000/svg"${addAttribute(title ? undefined : "true", "aria-hidden")}${addAttribute(title ? "img" : undefined, "role")}> ${title ? renderTemplate`<title>${title}</title>` : null} ${def.p.map(([d, o]) => renderTemplate`<path${addAttribute(d, "d")}${addAttribute(o, "fill-opacity")}></path>`)} </svg>`;
}, "/home/user/personal-website/src/components/Icon.astro", undefined);

const en = {
  skipToContent: "Skip to content",
  nav: {
    primary: "Primary",
    primaryMobile: "Primary (mobile)",
    writing: "Writing",
    about: "About",
    training: "Training",
    search: "Search",
    subscribe: "Subscribe",
    // Label under the icon in the mobile navigation, where space is tight.
    subscribeShort: "Subscribe"
  },
  search: {
    label: "Search articles",
    placeholder: "Search articles"
  },
  languageSwitch: {
    // Written in the target language, because it addresses its readers.
    label: "DE",
    title: "Diese Seite auf Deutsch",
    // For pages that exist in one language only, such as articles.
    homeTitle: "Deutsche Startseite"
  },
  themeToggle: {
    label: "Toggle dark mode",
    text: "Switch light / dark"
  },
  footer: {
    links: "Social and legal links",
    newTab: "(opens in a new tab)",
    rss: "RSS",
    training: "Training",
    imprint: "Imprint",
    privacy: "Privacy"
  },
  sidebar: "Sidebar",
  newTab: "(opens in a new tab)",
  backToArticles: "All articles",
  newsletterForm: {
    emailLabel: "Your email",
    placeholder: "Your email…",
    submit: "Subscribe",
    submitting: "Subscribing…",
    privacy: { before: "I use your address only for the newsletter. See the", link: "privacy policy", after: "." },
    status: {
      success: {
        title: "Thanks for subscribing.",
        text: "{email} is on the list. New articles land in your inbox."
      },
      duplicate: {
        title: "Already subscribed.",
        text: "{email} is already on the list. No need to sign up again."
      },
      error: {
        title: "Something went wrong.",
        text: "Please try again."
      }
    }
  },
  newsletterWidget: {
    kicker: "Newsletter",
    title: "Big tech from the inside.",
    text: "New articles on engineering and leadership, straight to your inbox. No spam, unsubscribe anytime.",
    proof: "Join 100K+ developers",
    readers: "Newsletter readers"
  },
  bookWidget: {
    kicker: "Free · Gumroad ↗",
    title: "Free Notion Templates",
    text: "The templates I use to plan work, write and run 1:1s.",
    newTab: "(opens Gumroad in a new tab)"
  },
  trainingWidget: {
    kicker: "Training · Coaching",
    title: "Learn to work with AI.",
    text: "Hands-on AI training and coaching for individuals and teams: personal agents, agentic coding and team practices.",
    cta: "See the formats"
  },
  post: {
    minutes: "min",
    media: {
      app: "App",
      podcast: "Podcast",
      video: "Video",
      infographic: "Infographic",
      flashcards: "Flashcards",
      quiz: "Quiz"
    }
  },
  articleCount: { one: "article", other: "articles" },
  talk: { watch: "Watch" },
  notFound: {
    kicker: "Error 404",
    title: "Page not found",
    text: "The page you are looking for doesn't exist or has moved.",
    home: "Back to articles",
    search: "Search"
  }
};
const de = {
  skipToContent: "Zum Inhalt springen",
  nav: {
    primary: "Hauptnavigation",
    primaryMobile: "Hauptnavigation (mobil)",
    writing: "Artikel",
    about: "Über mich",
    training: "Training",
    search: "Suche",
    subscribe: "Abonnieren",
    subscribeShort: "Abo"
  },
  search: {
    label: "Artikel durchsuchen",
    placeholder: "Artikel durchsuchen"
  },
  languageSwitch: {
    label: "EN",
    title: "This page in English",
    homeTitle: "English home page"
  },
  themeToggle: {
    label: "Dunkles Design umschalten",
    text: "Zwischen hell und dunkel wechseln"
  },
  footer: {
    links: "Soziale Netzwerke und Rechtliches",
    newTab: "(öffnet in einem neuen Tab)",
    rss: "RSS",
    training: "Training",
    imprint: "Impressum",
    privacy: "Datenschutz"
  },
  sidebar: "Seitenleiste",
  newTab: "(öffnet in einem neuen Tab)",
  backToArticles: "Alle Artikel",
  newsletterForm: {
    emailLabel: "Deine E-Mail-Adresse",
    placeholder: "Deine E-Mail…",
    submit: "Abonnieren",
    submitting: "Wird abonniert…",
    privacy: {
      before: "Ich verwende deine Adresse nur für den Newsletter. Mehr dazu in der",
      link: "Datenschutzerklärung",
      after: "."
    },
    status: {
      success: {
        title: "Danke für dein Abo.",
        text: "{email} steht auf der Liste. Neue Artikel landen in deinem Postfach."
      },
      duplicate: {
        title: "Schon abonniert.",
        text: "{email} steht bereits auf der Liste. Du musst dich nicht noch einmal anmelden."
      },
      error: {
        title: "Etwas ist schiefgelaufen.",
        text: "Bitte versuch es noch einmal."
      }
    }
  },
  newsletterWidget: {
    kicker: "Newsletter",
    title: "Big Tech von innen.",
    text: "Neue Artikel über Engineering und Leadership direkt in dein Postfach, auf Englisch. Kein Spam, jederzeit abbestellbar.",
    proof: "Schließ dich über 100.000 Entwicklerinnen und Entwicklern an",
    readers: "Leserinnen und Leser des Newsletters"
  },
  bookWidget: {
    kicker: "Kostenlos · Gumroad ↗",
    title: "Kostenlose Notion-Templates",
    text: "Die Templates, mit denen ich Arbeit plane, schreibe und 1:1-Gespräche führe. Auf Englisch.",
    newTab: "(öffnet Gumroad in einem neuen Tab)"
  },
  trainingWidget: {
    kicker: "Training · Coaching",
    title: "Lerne, mit KI zu arbeiten.",
    text: "Praxisnahes KI-Training und Coaching für Einzelpersonen und Teams: persönliche Agenten, agentisches Programmieren und Team-Praktiken.",
    cta: "Zu den Formaten"
  },
  post: {
    minutes: "Min.",
    media: {
      app: "App",
      podcast: "Podcast",
      video: "Video",
      infographic: "Infografik",
      flashcards: "Lernkarten",
      quiz: "Quiz"
    }
  },
  articleCount: { one: "Artikel", other: "Artikel" },
  talk: { watch: "Ansehen" },
  notFound: {
    kicker: "Fehler 404",
    title: "Seite nicht gefunden",
    text: "Die Seite, die du suchst, gibt es nicht oder sie ist umgezogen.",
    home: "Zurück zu den Artikeln",
    search: "Suche"
  }
};
const ui = { en, de };
function useTranslations(locale) {
  return ui[toLocale(locale)];
}
function plural(count, forms) {
  return count === 1 ? forms.one : forms.other;
}

const $$Astro$4 = createAstro("https://www.sebastiansigl.com");
const $$Footer = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$4, $$props, $$slots);
  Astro2.self = $$Footer;
  const locale = toLocale(Astro2.currentLocale);
  const t = useTranslations(locale);
  const social = [
    { id: "github", label: "GitHub", href: "https://github.com/sesigl" },
    { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/sesigl/" },
    { id: "x", label: "X (Twitter)", href: "https://twitter.com/sesigl" },
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/sesigl89/" },
    { id: "facebook", label: "Facebook", href: "https://www.facebook.com/profile.php?id=100086253756321" },
    { id: "patreon", label: "Patreon", href: "https://patreon.com/SebastianSigl" }
  ];
  const year = (/* @__PURE__ */ new Date()).getFullYear();
  return renderTemplate`${maybeRenderHead()}<footer class="ss-footer"> <div class="ss-footer__inner"> <p class="ss-footer__copy">© ${year} Sebastian Sigl</p> <ul class="ss-footer__links"${addAttribute(t.footer.links, "aria-label")}> ${social.map((item) => renderTemplate`<li> <a class="ss-icon-btn"${addAttribute(item.href, "href")} target="_blank" rel="noopener noreferrer"${addAttribute(`${item.label} ${t.footer.newTab}`, "aria-label")}> ${renderComponent($$result, "Icon", $$Icon, { "name": item.id, "size": 16 })} </a> </li>`)} <li aria-hidden="true" class="ss-footer__sep"></li> <li><a class="ss-footer__text" href="/rss.xml" hreflang="en">${t.footer.rss}</a></li> <li><a class="ss-footer__text"${addAttribute(localizedPath("training", locale), "href")}>${t.footer.training}</a></li> <li><a class="ss-footer__text"${addAttribute(localizedPath("imprint", locale), "href")}>${t.footer.imprint}</a></li> <li><a class="ss-footer__text"${addAttribute(localizedPath("privacy", locale), "href")}>${t.footer.privacy}</a></li> </ul> </div> </footer>`;
}, "/home/user/personal-website/src/components/Footer.astro", undefined);

const $$Astro$3 = createAstro("https://www.sebastiansigl.com");
const $$SideNav = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$3, $$props, $$slots);
  Astro2.self = $$SideNav;
  const { active } = Astro2.props;
  const locale = toLocale(Astro2.currentLocale);
  const t = useTranslations(locale);
  const items = [
    { id: "home", label: t.nav.writing, icon: "home", href: localizedPath("home", locale) },
    { id: "search", label: t.nav.search, icon: "search", href: localizedPath("search", locale) },
    { id: "about", label: t.nav.about, icon: "about", href: localizedPath("about", locale) },
    { id: "training", label: t.nav.training, icon: "training", href: localizedPath("training", locale) },
    { id: "subscribe", label: t.nav.subscribeShort, icon: "subscribe", href: localizedPath("subscribe", locale) }
  ];
  return renderTemplate`${maybeRenderHead()}<nav class="ss-rail"${addAttribute(t.nav.primaryMobile, "aria-label")}> <ul class="ss-rail__list"> ${items.map((item) => renderTemplate`<li> <a class="ss-rail__link"${addAttribute(item.href, "href")}${addAttribute(active === item.id ? "page" : undefined, "aria-current")}> ${renderComponent($$result, "Icon", $$Icon, { "name": item.icon, "size": 18 })} <span class="ss-rail__label">${item.label}</span> </a> </li>`)} </ul> </nav>`;
}, "/home/user/personal-website/src/components/SideNav.astro", undefined);

const $$Astro$2 = createAstro("https://www.sebastiansigl.com");
const $$ThemeToggle = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$2, $$props, $$slots);
  Astro2.self = $$ThemeToggle;
  const t = useTranslations(Astro2.currentLocale);
  return renderTemplate`${maybeRenderHead()}<button type="button" class="ss-icon-btn" data-theme-toggle aria-pressed="false"${addAttribute(t.themeToggle.label, "aria-label")}> ${renderComponent($$result, "Icon", $$Icon, { "name": "sun", "class": "js-theme-icon-light" })} ${renderComponent($$result, "Icon", $$Icon, { "name": "moon", "class": "js-theme-icon-dark" })} <span class="ss-sr-only">${t.themeToggle.text}</span> </button>`;
}, "/home/user/personal-website/src/components/ThemeToggle.astro", undefined);

const $$Astro$1 = createAstro("https://www.sebastiansigl.com");
const $$TopBar = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro$1, $$props, $$slots);
  Astro2.self = $$TopBar;
  const { active, query = "", switchHref, switchToSamePage } = Astro2.props;
  const locale = toLocale(Astro2.currentLocale);
  const t = useTranslations(locale);
  const switchTitle = switchToSamePage ? t.languageSwitch.title : t.languageSwitch.homeTitle;
  const nav = [
    { id: "home", label: t.nav.writing, href: localizedPath("home", locale) },
    { id: "about", label: t.nav.about, href: localizedPath("about", locale) },
    { id: "training", label: t.nav.training, href: localizedPath("training", locale) }
  ];
  return renderTemplate`${maybeRenderHead()}<header class="ss-topbar"> <div class="ss-topbar__inner"> <a class="ss-brand"${addAttribute(localizedPath("home", locale), "href")}> <span class="ss-brand__mark" aria-hidden="true"></span>sebastian.sigl
</a> <nav${addAttribute(t.nav.primary, "aria-label")}> <ul class="ss-topnav"> ${nav.map((item) => renderTemplate`<li> <a${addAttribute(item.href, "href")}${addAttribute(active === item.id ? "page" : undefined, "aria-current")}>${item.label}</a> </li>`)} </ul> </nav> <form class="ss-topbar__search" role="search" method="get"${addAttribute(localizedPath("search", locale), "action")}> <div class="ss-field"> <label class="ss-sr-only" for="search">${t.search.label}</label> <div class="ss-input-wrap"> <span class="ss-input-wrap__icon">${renderComponent($$result, "Icon", $$Icon, { "name": "search", "size": 14 })}</span> <input id="search" class="ss-input" type="search" name="q"${addAttribute(t.search.placeholder, "placeholder")}${addAttribute(query, "value")} autocomplete="off"> <span class="ss-input-wrap__end" aria-hidden="true"><kbd class="ss-kbd">⌘K</kbd></span> </div> </div> </form> <div class="ss-topbar__actions"> <a class="ss-icon-btn ss-lang-switch"${addAttribute(switchHref, "href")}${addAttribute(otherLocale(locale), "hreflang")}${addAttribute(otherLocale(locale), "lang")}${addAttribute(switchTitle, "aria-label")}${addAttribute(switchTitle, "title")}> ${t.languageSwitch.label} </a> ${renderComponent($$result, "ThemeToggle", $$ThemeToggle, {})} <a class="ss-btn ss-btn--primary ss-btn--sm ss-topbar__subscribe"${addAttribute(localizedPath("subscribe", locale), "href")}>${t.nav.subscribe}</a> </div> </div> </header>`;
}, "/home/user/personal-website/src/components/TopBar.astro", undefined);

var __freeze = Object.freeze;
var __defProp = Object.defineProperty;
var __template = (cooked, raw) => __freeze(__defProp(cooked, "raw", { value: __freeze(cooked.slice()) }));
var _a;
const $$Astro = createAstro("https://www.sebastiansigl.com");
const $$Layout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Layout;
  const {
    title,
    description,
    active,
    previewImage,
    canonicalLink,
    searchQuery,
    paths,
    structuredData,
    noindex
  } = Astro2.props;
  const locale = toLocale(Astro2.currentLocale);
  const t = useTranslations(locale);
  const switchLocale = otherLocale(locale);
  const switchHref = paths ? `${paths[switchLocale]}${Astro2.url.search}` : localizedPath("home", switchLocale);
  const finalTitle = `${title} | Sebastian Sigl`;
  return renderTemplate(_a || (_a = __template(["<html", "> <head>", '<script>\n			(function () {\n				var stored = localStorage.getItem("dark-mode");\n				var dark =\n					stored === null\n						? window.matchMedia("(prefers-color-scheme: dark)").matches\n						: stored === "true";\n				document.documentElement.setAttribute(\n					"data-theme",\n					dark ? "dark" : "light",\n				);\n				document.documentElement.classList.toggle("dark", dark);\n			})();\n		<\/script>', '</head> <body> <a class="ss-skip-link" href="#main">', '</a> <div class="ss-shell"> ', ' <main id="main" tabindex="-1" class="ss-main"> <div class="ss-main__inner"> ', " </div> </main> ", " ", " </div> ", " </body> </html>"])), addAttribute(locale, "lang"), renderComponent($$result, "BaseHead", $$BaseHead, { "title": finalTitle, "description": description, "image": previewImage, "canonicalLink": canonicalLink, "paths": paths, "structuredData": structuredData, "noindex": noindex }), renderHead(), t.skipToContent, renderComponent($$result, "TopBar", $$TopBar, { "active": active, "query": searchQuery, "switchHref": switchHref, "switchToSamePage": Boolean(paths) }), renderSlot($$result, $$slots["default"]), renderComponent($$result, "Footer", $$Footer, {}), renderComponent($$result, "SideNav", $$SideNav, { "active": active }), renderScript($$result, "/home/user/personal-website/src/layouts/Layout.astro?astro&type=script&index=0&lang.ts"));
}, "/home/user/personal-website/src/layouts/Layout.astro", undefined);

export { $$Layout as $, LOCALES as L, $$Icon as a, plural as p, toLocale as t, useTranslations as u };
