// @ts-check
import { defineConfig, envField } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import mermaid from 'astro-mermaid';
import rehypeLinksInNewTab from './src/markdown/rehypeLinksInNewTab.mjs';

import tailwind from '@astrojs/tailwind';

import react from '@astrojs/react';

import cloudflare from '@astrojs/cloudflare';
import legacyImageUrls from './src/integrations/legacyImageUrls.mjs';
import { allRoutePaths, categoryPaths } from './src/i18n/routes.ts';
import { createSitemapSerializer, readSitemapArticles } from './src/seo/sitemap.ts';

const sitemapArticles = readSitemapArticles('./src/content/blog');
const articleCategories = [...new Set(sitemapArticles.flatMap((article) => article.category ?? []))];

// https://astro.build/config
export default defineConfig({
    site: 'https://www.sebastiansigl.com',
    // English pages have no prefix, German pages live under /de.
    // Paths per locale are defined in src/i18n/routes.ts.
    i18n: {
        defaultLocale: 'en',
        locales: ['en', 'de'],
        routing: {
            prefixDefaultLocale: false,
        },
    },
    markdown: {
        rehypePlugins: [rehypeLinksInNewTab],
    },
    integrations: [mermaid({
        theme: 'default',
        autoTheme: true,
        // Show flowcharts at their natural size; the code block scrolls instead
        // of scaling a wide diagram down until the labels are unreadable.
        mermaidConfig: { flowchart: { useMaxWidth: false } },
    }), mdx(), sitemap({
        // Not for search engines: the admin panel, search result pages, and /all,
        // which shows the same list as the home page.
        filter: (page) => !/\/(admin|all|search|suche)\/$/.test(page),
        // Adds the language versions (hreflang) and the dates of the last change.
        serialize: createSitemapSerializer({
            bilingualPaths: [...allRoutePaths(), ...articleCategories.map((category) => categoryPaths(category))],
            articles: sitemapArticles,
        }),
    }), tailwind({ applyBaseStyles: false }), react(), legacyImageUrls()],
    adapter: cloudflare({
        // Optimize images during the build with Sharp. The result is content-hashed
        // static files, so no image is transformed (or billed) at request time.
        imageService: 'compile',
        // So nothing needs Astro's runtime image endpoint. Keep it off the server: version 12.4.1
        // of the adapter answered "/_image?href=<any URL>" with the content of a foreign site.
        routes: { extend: { exclude: [{ pattern: '/_image' }] } },
    }),
    vite: {
        resolve: {
            // The Yoopta email editor bundles its own React; keep one copy in
            // the dev server so the admin island mounts reliably.
            dedupe: ['react', 'react-dom'],
        },
        optimizeDeps: {
            include: [
                'react',
                'react-dom',
                'react-dom/client',
                'react/jsx-runtime',
                'react/jsx-dev-runtime',
                '@astrojs/react/client.js',
                '@yoopta/email-builder',
            ],
        },
        ssr: {
            noExternal: ['astro', '@astrojs/mdx', '@astrojs/sitemap', '@astrojs/tailwind', '@astrojs/react']
        }
    },
    env: {
        schema: {
            DATABASE_URL: envField.string({ context: "server", access: "secret", optional: false }),
            USER_SECRET_KEY: envField.string({ context: "server", access: "secret", optional: false }),
            ADMIN_PASSWORD: envField.string({ context: "server", access: "secret", optional: false }),
            AWS_ACCESS_KEY_ID: envField.string({ context: "server", access: "secret", optional: false }),
            AWS_SECRET_ACCESS_KEY: envField.string({ context: "server", access: "secret", optional: false }),
            AWS_REGION: envField.string({ context: "server", access: "secret", optional: false }),
            // Secret key of the Cloudflare Turnstile widget that protects the inquiry form.
            TURNSTILE_SECRET_KEY: envField.string({ context: "server", access: "secret", optional: false }),
        }
    }
});
