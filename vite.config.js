import { defineConfig } from 'vite';
import { readFile, writeFile } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import { resolve as resolvePath, join } from 'node:path';
import { business, whatsappUrl, hoursNote, SITE_URL } from './src/data/business.js';
import { carBrands } from './src/data/services.js';
import { generateSite, sitemapXml, llmsTxt, injectHomeSections, homeStructuredData, footerNav } from './scripts/site/pages.js';

const root = process.cwd();
const buildDate = new Date().toISOString().slice(0, 10);

// Writes /gu/, /services/*, /car-care/* and 404.html before Vite reads its inputs.
const pages = generateSite(root);
const videoDate = '2026-10-27'; // first published with the site

// ── {{tokens}} → values from src/data/business.js ───────────────────────────
const context = {
  ...business,
  whatsappUrl,
  hoursNote,
  siteUrl: SITE_URL,
  buildDate,
  carBrands: carBrands.join(', '),
  reviewLink: business.reviewUrl || business.links.maps,
  year: new Date().getFullYear(),
};
const lookup = (path) => path.split('.').reduce((obj, key) => obj?.[key], context);
const fillTokens = (text, escape = true) =>
  text.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (match, path) => {
    const value = lookup(path);
    if (value === undefined) throw new Error(`Unknown business token: ${match}`);
    return escape ? String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;') : String(value);
  });

// Verification tags and (optional) Google Analytics 4, only when configured in business.js.
function headExtra() {
  const tags = [];
  if (business.verification.google) tags.push(`<meta name="google-site-verification" content="${business.verification.google}" />`);
  if (business.verification.bing) tags.push(`<meta name="msvalidate.01" content="${business.verification.bing}" />`);
  const id = business.analytics.ga4;
  if (id)
    tags.push(
      `<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script>`,
      `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${id}');</script>`,
    );
  return tags.join('\n  ');
}

// Crawl files: served from the site root, built from the page list.
const robotsTemplate = readFileSync(join(root, 'scripts/site/robots.txt'), 'utf8');
const virtualFiles = {
  '/sitemap.xml': ['application/xml; charset=utf-8', () => sitemapXml(pages)],
  '/robots.txt': ['text/plain; charset=utf-8', () => fillTokens(robotsTemplate, false)],
  '/llms.txt': ['text/plain; charset=utf-8', () => fillTokens(llmsTxt(pages), false)],
  [`/${business.indexNowKey}.txt`]: ['text/plain; charset=utf-8', () => business.indexNowKey],
};

function site() {
  let outDir = 'dist';
  return {
    name: 'bajrang-site',
    configResolved(config) {
      outDir = resolvePath(config.root, config.build.outDir);
    },
    transformIndexHtml(html) {
      return fillTokens(
        injectHomeSections(html)
          .replace('<!-- @footer-nav -->', () => footerNav())
          .replace('<!-- @structured-data -->', () => homeStructuredData('en', videoDate))
          .replace('<!-- @structured-data:gu -->', () => homeStructuredData('gu', videoDate))
          .replace('<!-- @head-extra -->', () => headExtra()),
      );
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const file = virtualFiles[req.url];
        if (!file) return next();
        res.setHeader('Content-Type', file[0]);
        res.end(file[1]());
      });
    },
    configurePreviewServer(server) {
      // Before static files: canonical trailing slash for page folders, cache headers.
      server.middlewares.use((req, res, next) => {
        const [pathname, query] = req.url.split('?');
        if (!pathname.endsWith('/') && !pathname.includes('.') && existsSync(join(outDir, pathname, 'index.html'))) {
          res.statusCode = 301;
          res.setHeader('Location', `${pathname}/${query ? `?${query}` : ''}`);
          return res.end();
        }
        if (pathname.startsWith('/assets/')) res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
        else if (/\.(webp|jpg|png|svg|ico|mp4|glb)$/.test(pathname)) res.setHeader('Cache-Control', 'public, max-age=604800');
        res.setHeader('X-Content-Type-Options', 'nosniff');
        res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
        next();
      });
      // After static files and the HTML fallback (which rewrites /x/ to /x/index.html):
      // anything that still matches no file is a real 404 with the 404 page.
      return () =>
        server.middlewares.use(async (req, res, next) => {
          const pathname = decodeURIComponent(req.url.split('?')[0]);
          if (pathname.endsWith('.html') && existsSync(join(outDir, pathname))) return next();
          res.statusCode = 404;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(await readFile(join(outDir, '404.html'), 'utf8'));
        });
    },
    async closeBundle() {
      if (!existsSync(outDir)) return;
      for (const [file, [, make]] of Object.entries(virtualFiles)) await writeFile(join(outDir, file), make());
    },
  };
}

// Preloads the Latin display font (English headings) once the build knows its hashed file name.
function preloadFonts() {
  return {
    name: 'preload-fonts',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx.bundle || /<html[^>]*lang="gu"/.test(html)) return html;
        const fonts = Object.keys(ctx.bundle).filter((f) => /archivo-latin-wdth-normal-[\w-]+\.woff2$/.test(f));
        return {
          html,
          tags: fonts.map((f) => ({
            tag: 'link',
            attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `/${f}`, crossorigin: '' },
            injectTo: 'head',
          })),
        };
      },
    },
  };
}

const siteHost = new URL(SITE_URL).hostname;
const input = Object.fromEntries(
  [...pages.map((p) => p.file), 'credits.html'].map((f) => [
    f.replace(/\/?index\.html$/, '').replace(/\.html$/, '').replace(/\//g, '-') || 'main',
    resolvePath(root, f),
  ]),
);

export default defineConfig({
  appType: 'mpa',
  plugins: [site(), preloadFonts()],
  server: { port: 5173 },
  preview: { allowedHosts: ['bajrangmotor.onrender.com', siteHost, `www.${siteHost}`] },
  build: { rollupOptions: { input }, sourcemap: !!process.env.SOURCEMAP },
});
