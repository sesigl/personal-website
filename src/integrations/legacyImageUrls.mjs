// Newsletters that were sent while the site ran on Vercel link to images as
// /_vercel/image?url=<path>&w=<width>&q=<quality>. Astro ignores page folders
// that start with an underscore, so the route is registered here.
export default function legacyImageUrls() {
    return {
        name: 'legacy-image-urls',
        hooks: {
            'astro:config:setup': ({ injectRoute }) => {
                injectRoute({
                    pattern: '/_vercel/image',
                    entrypoint: './src/lib/infrastructure/http/legacyImageEndpoint.ts',
                    prerender: false,
                });
            },
        },
    };
}
