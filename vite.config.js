import { defineConfig } from 'vite';
import { readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { resolve as resolvePath } from 'node:path';
import { business, whatsappUrl, hoursNote, SITE_URL } from './src/data/business.js';
import { coreServices, carBrands } from './src/data/services.js';
import { faq } from './src/data/faq.js';

const buildDate = new Date().toISOString().slice(0, 10);
const abs = (path) => `${SITE_URL}${path}`;
const escHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Google Maps listing id (the "0x…:0x…" pair in the embed URL): its second half is the listing's CID.
const cidHex = business.links.mapEmbed.match(/!1s0x[0-9a-f]+%3A(0x[0-9a-f]+)/i)?.[1];
const mapsListing = cidHex ? `https://maps.google.com/?cid=${BigInt(cidHex)}` : business.links.maps;

// ── Structured data (JSON-LD) ────────────────────────────────────────────────
// Built from the same data as the page, so names, phones, hours and FAQ text can't drift apart.
function structuredData() {
  const id = abs('/#business');
  const tel = (p) => p.tel;
  const business_ = {
    '@type': 'AutoRepair',
    '@id': id,
    name: business.name,
    alternateName: [business.nameGujarati, `${business.name} ${business.address.city}`],
    url: abs('/'),
    logo: { '@type': 'ImageObject', url: abs('/brand/bajrang-motors-logo.png'), width: 2352, height: 480 },
    image: [
      abs('/og-image.jpg'),
      abs('/media/garage-front.webp'),
      abs('/media/garage-forecourt.webp'),
      abs('/media/alignment-rig.webp'),
      abs('/media/tyre-bay.webp'),
    ],
    description: `${business.name} is a car repair workshop on Jafrabad Road, Rajula, Gujarat, serving Rajula for ${business.legacy.years}+ years with computerised 3D wheel alignment, wheel balancing, tyre changing and puncture repair, and general car repair and service.`,
    telephone: tel(business.phone),
    email: business.email,
    contactPoint: [business.phone, business.phoneAlt].map((p) => ({
      '@type': 'ContactPoint',
      telephone: tel(p),
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['gu', 'hi', 'en'],
    })),
    priceRange: '₹₹',
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${business.address.street}, ${business.address.landmark}`,
      addressLocality: business.address.city,
      addressRegion: business.address.state,
      postalCode: business.address.pin,
      addressCountry: 'IN',
    },
    geo: { '@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lng },
    hasMap: mapsListing,
    areaServed: [
      ...business.areaServed.map((name, i) => ({ '@type': i < 2 ? 'City' : 'Place', name })),
      { '@type': 'AdministrativeArea', name: `${business.district} district` },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '08:00',
        closes: '20:00',
      },
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `Car services at ${business.name}, ${business.address.city}`,
      itemListElement: coreServices.map((s) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: s.title,
          description: s.body,
          provider: { '@id': id },
          areaServed: { '@type': 'City', name: business.address.city },
        },
      })),
    },
    sameAs: [business.links.facebook, business.links.justdial],
  };
  const website = {
    '@type': 'WebSite',
    '@id': abs('/#website'),
    url: abs('/'),
    name: business.name,
    alternateName: [business.nameGujarati, `${business.name} ${business.address.city}`],
    inLanguage: ['en-IN', 'gu-IN'],
    publisher: { '@id': id },
  };
  const faqPage = {
    '@type': 'FAQPage',
    '@id': abs('/#faq'),
    mainEntity: faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': [business_, website, faqPage] });
  return `<script type="application/ld+json">\n${json.replace(/</g, '\\u003c')}\n</script>`;
}

// ── Build-time sections ─────────────────────────────────────────────────────
const faqHtml = () =>
  faq
    .map(
      (f, i) => `<details class="faq__item" data-reveal>
          <summary><h3 class="faq__q" data-i18n="faq.q${i + 1}">${escHtml(f.q)}</h3><i class="faq__icon" aria-hidden="true"></i></summary>
          <p class="faq__a" data-i18n="faq.a${i + 1}">${escHtml(f.a)}</p>
        </details>`,
    )
    .join('\n        ');

const servicesHtml = () =>
  coreServices
    .map(
      (s, i) => `<article class="care-card svc-card" data-reveal>
          <p class="care-card__num">${String(i + 1).padStart(2, '0')}</p>
          <h3 class="care-card__title svc-card__title" data-i18n="svc.${s.id}.t">${escHtml(s.title)}</h3>
          <p class="care-card__body svc-card__body" data-i18n="svc.${s.id}.p">${escHtml(s.body)}</p>
        </article>`,
    )
    .join('\n        ');

// Replaces {{path.to.value}} tokens with values from src/data/business.js, so contact details
// live in one file but still ship as plain, crawlable HTML. Also fills the build-time sections.
const context = {
  ...business,
  whatsappUrl,
  hoursNote,
  siteUrl: SITE_URL,
  buildDate,
  carBrands: carBrands.join(', '),
  year: new Date().getFullYear(),
};
const lookup = (path) => path.split('.').reduce((obj, key) => obj?.[key], context);
const fillTokens = (text, escape = true) =>
  text.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (match, path) => {
    const value = lookup(path);
    if (value === undefined) throw new Error(`Unknown business token: ${match}`);
    return escape ? String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;') : String(value);
  });

// Crawl files kept in public/ with {{siteUrl}} tokens, filled on build and in dev.
const crawlFiles = { '/sitemap.xml': 'application/xml; charset=utf-8', '/robots.txt': 'text/plain; charset=utf-8' };

function businessTokens() {
  let outDir = 'dist';
  return {
    name: 'business-tokens',
    configResolved(config) {
      outDir = resolvePath(config.root, config.build.outDir);
    },
    transformIndexHtml(html) {
      return fillTokens(
        html
          .replace('<!-- @structured-data -->', () => structuredData())
          .replace('<!-- @faq -->', () => faqHtml())
          .replace('<!-- @core-services -->', () => servicesHtml()),
      );
    },
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const type = crawlFiles[req.url];
        if (!type) return next();
        res.setHeader('Content-Type', type);
        res.end(fillTokens(await readFile(`public${req.url}`, 'utf8'), false));
      });
    },
    async closeBundle() {
      for (const file of Object.keys(crawlFiles)) {
        const path = `${outDir}${file}`;
        if (existsSync(path)) await writeFile(path, fillTokens(await readFile(path, 'utf8'), false));
      }
    },
  };
}

// Preloads the Latin display font (hero heading) once the build knows its hashed file name.
function preloadFonts() {
  return {
    name: 'preload-fonts',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        if (!ctx.bundle) return html;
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

export default defineConfig({
  plugins: [businessTokens(), preloadFonts()],
  server: { port: 5173 },
  preview: { allowedHosts: ['bajrangmotor.onrender.com', siteHost, `www.${siteHost}`] },
  build: { rollupOptions: { input: { main: 'index.html', credits: 'credits.html' } } },
});
