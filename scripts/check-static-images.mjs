import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// Check the artifact, not a config string: public pages must not request image transforms at
// request time. "/_image" is Astro's runtime endpoint, "/cdn-cgi/image" is Cloudflare's paid
// service and "/_vercel/image" is the one of the former host.
const root = 'dist';
const runtimeImageUrl = /\/(_image\?|cdn-cgi\/image\/|_vercel\/image)/;
const { exclude } = JSON.parse(readFileSync(join(root, '_routes.json'), 'utf8'));
assert(exclude.includes('/_image'), 'The server must not answer the image endpoint: exclude "/_image" in astro.config.mjs.');
const pages = readdirSync(root, { recursive: true })
  .filter((path) => path.endsWith('.html') && !path.startsWith('_worker.js'));
assert(pages.length > 0, 'No static pages were built.');
let checkedImages = 0;
for (const page of pages) {
  const html = readFileSync(join(root, page), 'utf8');
  assert(!runtimeImageUrl.test(html), `Runtime image URL in ${page}`);
  for (const match of html.matchAll(/\b(src|srcset|content)\s*=\s*(["'])(.*?)\2/gs)) {
    const references = match[1] === 'srcset'
      ? match[3].split(',').map((candidate) => candidate.trim().split(/\s+/)[0])
      : [match[3]];
    for (const reference of references) {
      const url = new URL(reference, 'https://www.sebastiansigl.com');
      if (url.origin !== 'https://www.sebastiansigl.com' || !url.pathname.startsWith('/_astro/') ||
        !/\.(avif|gif|jpe?g|png|svg|webp)$/i.test(url.pathname)) continue;
      const path = decodeURIComponent(url.pathname);
      assert(existsSync(join(root, path)), `Missing static image ${path} in ${page}`);
      checkedImages += 1;
    }
  }
}
assert(checkedImages > 0, 'No optimized static images were referenced.');
console.log(`Verified ${pages.length} static pages and ${checkedImages} static image references; no runtime image URLs.`);
