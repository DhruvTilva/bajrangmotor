// Tells IndexNow search engines (Bing, Yandex, Seznam, Naver…) that the site's pages changed.
// Run after deploying the built site to the real domain:   npm run indexnow
// Uses the URLs in dist/sitemap.xml and the key file served at /<indexNowKey>.txt.
import { readFileSync } from 'node:fs';
import { business, SITE_URL } from '../src/data/business.js';

if (/YOUR-DOMAIN/.test(SITE_URL)) {
  console.error('Set SITE_URL in src/data/business.js to the live domain first.');
  process.exit(1);
}
const urlList = [...readFileSync('dist/sitemap.xml', 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE_URL).host, key: business.indexNowKey, keyLocation: `${SITE_URL}/${business.indexNowKey}.txt`, urlList }),
});
console.log(`IndexNow: HTTP ${res.status} for ${urlList.length} URLs`);
process.exit(res.ok ? 0 : 1);
