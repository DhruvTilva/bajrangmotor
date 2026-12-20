// SEO quality gate for the built site (runs after `npm run build`).
//   node scripts/seo-check.mjs            errors fail, placeholder domain only warns
//   STRICT=1 node scripts/seo-check.mjs   also fails while SITE_URL is still a placeholder
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'node-html-parser';
import { SITE_URL } from '../src/data/business.js';

const dist = 'dist';
const errors = [];
const warnings = [];
const err = (f, m) => errors.push(`${f}: ${m}`);
const warn = (f, m) => warnings.push(`${f}: ${m}`);

const walk = (dir) => readdirSync(dir).flatMap((n) => (statSync(join(dir, n)).isDirectory() ? walk(join(dir, n)) : [join(dir, n)]));
const htmlFiles = walk(dist).filter((f) => f.endsWith('.html'));
const titles = new Map();
const descriptions = new Map();

const resolveLocal = (href) => {
  const path = decodeURIComponent(href.split('#')[0].split('?')[0]);
  if (!path) return true;
  const file = path.endsWith('/') ? join(dist, path, 'index.html') : join(dist, path);
  return existsSync(file);
};

for (const file of htmlFiles) {
  const rel = file.slice(dist.length);
  const html = readFileSync(file, 'utf8');
  const doc = parse(html);
  const noindex = /noindex/.test(doc.querySelector('meta[name="robots"]')?.getAttribute('content') || '');

  if (/localhost|127\.0\.0\.1/.test(html)) err(rel, 'contains a localhost URL');
  if (/\{\{[\w.\s]+\}\}/.test(html)) err(rel, 'unfilled {{token}}');

  const title = doc.querySelector('title')?.text.trim();
  if (!title) err(rel, 'missing <title>');
  else {
    if (title.length > 70) warn(rel, `title is ${title.length} characters (may be cut off in results)`);
    if (!noindex) titles.set(title, [...(titles.get(title) || []), rel]);
  }
  const desc = doc.querySelector('meta[name="description"]')?.getAttribute('content');
  if (!desc) err(rel, 'missing meta description');
  else {
    if (desc.length > 165 || desc.length < 50) warn(rel, `description is ${desc.length} characters`);
    if (!noindex) descriptions.set(desc, [...(descriptions.get(desc) || []), rel]);
  }

  if (!noindex && rel !== '/credits.html') {
    const canonical = doc.querySelector('link[rel="canonical"]')?.getAttribute('href');
    if (!canonical) err(rel, 'missing canonical');
    else if (!canonical.startsWith(SITE_URL)) err(rel, `canonical ${canonical} is not on SITE_URL`);
    if (doc.querySelectorAll('h1').length !== 1) err(rel, `has ${doc.querySelectorAll('h1').length} <h1> elements`);
    if (!doc.querySelector('meta[property="og:image"]')) err(rel, 'missing og:image');
  }

  for (const s of doc.querySelectorAll('script[type="application/ld+json"]')) {
    try {
      JSON.parse(s.text);
    } catch (e) {
      err(rel, `invalid JSON-LD: ${e.message}`);
    }
  }
  for (const img of doc.querySelectorAll('img')) {
    const src = img.getAttribute('src');
    if (!img.hasAttribute('alt')) err(rel, `<img ${src}> has no alt attribute`);
    if (!img.hasAttribute('width') || !img.hasAttribute('height')) warn(rel, `<img ${src}> has no width/height`);
    if (src?.startsWith('/') && !resolveLocal(src)) err(rel, `image not found: ${src}`);
  }
  for (const a of doc.querySelectorAll('a[href]')) {
    const href = a.getAttribute('href');
    if (href.startsWith('/') && !href.startsWith('//') && !resolveLocal(href)) err(rel, `broken internal link: ${href}`);
    if (a.getAttribute('target') === '_blank' && !/noopener/.test(a.getAttribute('rel') || '')) warn(rel, `target=_blank without rel=noopener: ${href}`);
    if (!a.text.trim() && !a.getAttribute('aria-label') && !a.querySelector('img[alt]:not([alt=""])')) err(rel, `link without text: ${href}`);
  }
}

for (const [t, files] of titles) if (files.length > 1) err(files.join(', '), `duplicate title "${t}"`);
for (const [d, files] of descriptions) if (files.length > 1) err(files.join(', '), 'duplicate meta description');

// Sitemap: every URL must be a real, indexable page.
const sitemap = existsSync(join(dist, 'sitemap.xml')) ? readFileSync(join(dist, 'sitemap.xml'), 'utf8') : '';
if (!sitemap) err('/sitemap.xml', 'missing');
for (const [, loc] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  if (!loc.startsWith(SITE_URL)) err('/sitemap.xml', `${loc} is not on SITE_URL`);
  const path = loc.slice(SITE_URL.length) || '/';
  if (!resolveLocal(path)) err('/sitemap.xml', `${loc} has no page`);
}
const robots = existsSync(join(dist, 'robots.txt')) ? readFileSync(join(dist, 'robots.txt'), 'utf8') : '';
if (!robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`)) err('/robots.txt', 'missing Sitemap line');
if (/^Disallow:\s*\/\s*$/m.test(robots)) err('/robots.txt', 'blocks the whole site');

if (/YOUR-DOMAIN/.test(SITE_URL)) (process.env.STRICT ? err : warn)('src/data/business.js', 'SITE_URL is still the placeholder https://YOUR-DOMAIN: set the real domain before deploying');

for (const w of warnings) console.warn(`  ⚠ ${w}`);
for (const e of errors) console.error(`  ✗ ${e}`);
console.log(`SEO check: ${htmlFiles.length} pages, ${errors.length} errors, ${warnings.length} warnings`);
process.exit(errors.length ? 1 : 0);
