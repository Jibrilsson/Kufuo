import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { pages, articles } from '../src/site/pages.js';
import { accountsEnabled, inquiriesEnabled } from '../src/access.js';

// This deployment only serves public pages. Do not enable forms without a backend.
assert(!accountsEnabled && !inquiriesEnabled, 'Account and intake services are not deployed here');
const root = 'dist/client';
const read = file => readFileSync(join(root, file), 'utf8');
const html = read('index.html');
assert.match(html, /<title>Kufuo/);
assert.doesNotMatch(html, /noindex/i);
const entry = html.match(/src="\/(assets\/index-[\w-]+\.js)"/)?.[1];
assert(entry, 'Missing public app entry');
assert.match(read(entry), /Where expertise meets opportunity/, 'Check the homepage before releasing');
for (const file of readdirSync(root, { recursive: true, withFileTypes: true })) {
  assert(!file.isSymbolicLink() && !file.name.startsWith('.'), file.name);
  if (file.isFile()) assert(/\.(html|css|js|woff2|svg|jpg|mp4)$/.test(file.name), file.name);
  if (file.name.endsWith('.js')) {
    const bundle = readFileSync(join(file.parentPath, file.name), 'utf8');
    assert(!/Atlas Studio|KufuoDemo|\/api\/hiring|127\.0\.0\.1|localhost|supabase\.co|\/Users\//i.test(bundle),
      'Private or development references in public bundle');
  }
}

const base = 'https://kufuo.com';
const paths = ['/', ...Object.keys(pages), ...Object.keys(articles)];
assert(paths.every(path => /^\/[a-z/-]*$/.test(path)));
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...paths.map(path => '  <url><loc>' + base + path + '</loc></url>'),
  '</urlset>',
  '',
].join('\n');
writeFileSync(join(root, 'sitemap.xml'), sitemap);
writeFileSync(join(root, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: ' + base + '/sitemap.xml\n');
console.log('Validated public build for', base, 'with', paths.length, 'routes');
