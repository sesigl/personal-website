import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const checker = fileURLToPath(new URL('./check-static-images.mjs', import.meta.url));

const withoutImageEndpoint = { version: 1, include: ['/admin'], exclude: ['/_image'] };

function checkPage(t, html, files, routes = withoutImageEndpoint) {
  const directory = mkdtempSync(join(tmpdir(), 'static-images-'));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const root = join(directory, 'dist');
  mkdirSync(join(root, '_astro'), { recursive: true });
  writeFileSync(join(root, 'index.html'), html);
  writeFileSync(join(root, '_routes.json'), JSON.stringify(routes));
  for (const file of files) writeFileSync(join(root, '_astro', file), 'image fixture');
  return spawnSync(process.execPath, [checker], { cwd: directory, encoding: 'utf8' });
}

test('rejects a missing srcset image even when the fallback image exists', (t) => {
  const result = checkPage(t,
    '<img src="/_astro/fallback.webp" srcset="/_astro/missing.avif 2x">',
    ['fallback.webp']);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Missing static image \/_astro\/missing\.avif/);
});

test('checks single-quoted source sets and static image formats beyond WebP', (t) => {
  const result = checkPage(t,
    "<source srcset='/_astro/small.avif 1x, /_astro/large.png 2x'>" +
    '<img src="/_astro/original.jpg?download=1">' +
    '<meta content="https://www.sebastiansigl.com/_astro/social.jpeg">',
    ['small.avif', 'large.png', 'original.jpg', 'social.jpeg']);
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /4 static image references/);
});

test('rejects runtime image URLs in a source set', (t) => {
  const result = checkPage(t,
    '<img src="/_astro/fallback.webp" srcset="/_vercel/image?url=photo.jpg 2x">',
    ['fallback.webp']);
  assert.equal(result.status, 1);
  assert.match(result.stderr, /Runtime image URL/);
});

test('rejects images that Astro or Cloudflare would transform at request time', (t) => {
  for (const url of ['/_image?href=%2F_astro%2Fphoto.jpg&w=640', '/cdn-cgi/image/width=640/photo.jpg']) {
    const result = checkPage(t, `<img src="${url}"><img src="/_astro/fallback.webp">`, ['fallback.webp']);
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Runtime image URL/);
  }
});

test('rejects a build that serves the image endpoint', (t) => {
  for (const routes of [
    { version: 1, include: ['/_image', '/admin'], exclude: [] },
    { version: 1, include: ['/*'], exclude: ['/_astro/*'] },
  ]) {
    const result = checkPage(t, '<img src="/_astro/fallback.webp">', ['fallback.webp'], routes);
    assert.equal(result.status, 1);
    assert.match(result.stderr, /image endpoint/);
  }
});
