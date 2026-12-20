// ─────────────────────────────────────────────────────────────────────────────
// SITE GENERATOR — writes the extra HTML entry pages before Vite builds them:
//   /gu/                      Gujarati home page (prerendered from index.html + src/i18n/gu.js)
//   /services/<slug>/         one page per real service   (src/content/services.js)
//   /car-care/ and guides     practical car-care guides    (src/content/guides.js)
//   /404.html                 not-found page (noindex)
// Generated files are git-ignored; vite.config.js runs this on every dev/build start.
// {{tokens}} left in the output are filled by the business-tokens plugin like index.html.
// ─────────────────────────────────────────────────────────────────────────────
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { execSync } from 'node:child_process';
import { parse } from 'node-html-parser';
import { business, whatsappUrl, SITE_URL } from '../../src/data/business.js';
import { coreServices, carBrands } from '../../src/data/services.js';
import { faq } from '../../src/data/faq.js';
import { servicePages } from '../../src/content/services.js';
import { guides } from '../../src/content/guides.js';
import { page as guPage, ui as guUi, title as guTitle } from '../../src/i18n/gu.js';
import * as S from './schema.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const today = new Date().toISOString().slice(0, 10);

// Last commit date of the given files (falls back to today for uncommitted work).
function gitDate(files) {
  try {
    const d = execSync(`git log -1 --format=%cs -- ${files.map((f) => `"${f}"`).join(' ')}`, { stdio: ['ignore', 'pipe', 'ignore'] })
      .toString()
      .trim();
    return d || today;
  } catch {
    return today;
  }
}
const newest = (...dates) => dates.filter(Boolean).sort().at(-1);

// ── Home-page sections shared by / and /gu/ ─────────────────────────────────
const servicePath = { alignment: '/services/wheel-alignment/', balancing: '/services/wheel-balancing/', tyres: '/services/tyres/', repair: '/services/car-repair/' };

export const faqHtml = () =>
  faq
    .map(
      (f, i) => `<details class="faq__item" data-reveal>
          <summary><h3 class="faq__q" data-i18n="faq.q${i + 1}">${esc(f.q)}</h3><i class="faq__icon" aria-hidden="true"></i></summary>
          <p class="faq__a" data-i18n="faq.a${i + 1}">${esc(f.a)}</p>
        </details>`,
    )
    .join('\n        ');

export const coreServicesHtml = () =>
  coreServices
    .map(
      (s, i) => `<article class="care-card svc-card" data-reveal>
          <p class="care-card__num">${String(i + 1).padStart(2, '0')}</p>
          <h3 class="care-card__title svc-card__title"><a class="svc-card__link" href="${servicePath[s.id]}" data-i18n="svc.${s.id}.t">${esc(s.title)}</a></h3>
          <p class="care-card__body svc-card__body" data-i18n="svc.${s.id}.p">${esc(s.body)}</p>
          <p class="svc-card__more" aria-hidden="true">→</p>
        </article>`,
    )
    .join('\n        ');

export const injectHomeSections = (html) =>
  html.replace('<!-- @faq -->', () => faqHtml()).replace('<!-- @core-services -->', () => coreServicesHtml());

// Home-page JSON-LD (English and Gujarati versions of the same page).
export function homeStructuredData(lang, videoDate) {
  const gu = lang === 'gu';
  const path = gu ? '/gu/' : '/';
  return S.jsonLd([
    S.businessEntity(),
    ...S.coreServiceEntities(),
    S.websiteEntity(),
    S.webPage({
      path,
      name: gu ? guTitle : 'Bajrang Motors, Rajula | Car Repair, 3D Wheel Alignment & Tyres',
      description: gu ? guMeta.description : homeMeta.description,
      lang: gu ? 'gu-IN' : 'en-IN',
      image: '/og-image.jpg',
      extra: { mainEntity: { '@id': S.BUSINESS_ID }, video: { '@id': S.abs('/#film') } },
    }),
    S.videoEntity({ uploadDate: videoDate }),
    S.faqPage(path, gu ? faq.map((f) => f.gu) : faq),
  ]);
}

export const homeMeta = {
  description: `Bajrang Motors, Rajula: car repair, 3D wheel alignment, wheel balancing & tyres on Jafrabad Road for ${business.legacy.years}+ years. Call ${business.phone.display}.`,
};
const guMeta = {
  description: `બજરંગ મોટર્સ, રાજુલા: કાર રીપેર, 3D વ્હીલ અલાઈનમેન્ટ, વ્હીલ બેલેન્સીંગ અને ટાયર. જાફરાબાદ રોડ પર ${business.legacy.years}+ વર્ષથી. ફોન ${business.phone.display}.`,
  ogTitle: 'બજરંગ મોટર્સ, રાજુલા · કાર રીપેર, 3D વ્હીલ અલાઈનમેન્ટ અને ટાયર',
};

// ── Gujarati home page: index.html with every data-i18n element translated ─
function gujaratiHome(indexHtml) {
  const root = parse(injectHomeSections(indexHtml), { comment: true });
  const html = root.querySelector('html');
  html.setAttribute('lang', 'gu');
  html.setAttribute('class', 'is-gu');
  html.setAttribute('data-page-lang', 'gu');
  for (const el of root.querySelectorAll('[data-i18n]')) {
    const value = guPage[el.getAttribute('data-i18n')];
    if (value !== undefined) el.set_content(value);
  }
  for (const el of root.querySelectorAll('[data-i18n-text]')) {
    const value = guUi[el.getAttribute('data-i18n-text')];
    if (value) el.set_content(esc(value));
  }
  const set = (sel, attr, value) => root.querySelector(sel)?.setAttribute(attr, value);
  root.querySelector('title').set_content(esc(guTitle));
  set('meta[name="description"]', 'content', guMeta.description);
  set('link[rel="canonical"]', 'href', '{{siteUrl}}/gu/');
  set('meta[property="og:url"]', 'content', '{{siteUrl}}/gu/');
  set('meta[property="og:locale"]', 'content', 'gu_IN');
  set('meta[property="og:locale:alternate"]', 'content', 'en_IN');
  set('meta[property="og:title"]', 'content', guMeta.ogTitle);
  set('meta[property="og:description"]', 'content', guMeta.description);
  set('meta[name="twitter:title"]', 'content', guMeta.ogTitle);
  set('meta[name="twitter:description"]', 'content', guMeta.description);
  for (const btn of root.querySelectorAll('[data-lang-toggle]')) {
    btn.setAttribute('aria-pressed', 'true');
    btn.setAttribute('aria-label', 'EN ગુજરાતી: switch to English');
  }
  root.querySelector('.skip-link')?.set_content(esc(guPage.skip));
  return root.toString().replace('<!-- @structured-data -->', '<!-- @structured-data:gu -->');
}

// ── Shared chrome for the content pages ─────────────────────────────────────
let brandLink = '';
let markSvg = '';
const phoneSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1z" fill="currentColor"/></svg>';

const navLinks = [
  ['/#services', 'Services'],
  ['/services/wheel-alignment/', 'Wheel alignment'],
  ['/services/tyres/', 'Tyres'],
  ['/car-care/', 'Car care'],
  ['/#visit', 'Visit'],
];

export const footerNav = () => `<nav class="footer__nav" aria-label="Services and guides">
      <a href="/services/wheel-alignment/">3D wheel alignment</a>
      <a href="/services/wheel-balancing/">Wheel balancing</a>
      <a href="/services/tyres/">Tyres &amp; punctures</a>
      <a href="/services/car-repair/">Car repair &amp; service</a>
      <a href="/car-care/">Car-care guides</a>
      <a href="/gu/" hreflang="gu" lang="gu">ગુજરાતી</a>
    </nav>`;

function header(path) {
  const link = (href, label) => `<a href="${href}"${href === path ? ' aria-current="page"' : ''}>${label}</a>`;
  return `<a class="skip-link" href="#main">Skip to content</a>
  <header class="nav is-scrolled" data-nav>
    ${brandLink}
    <nav class="nav__links" aria-label="Main">
      ${navLinks.map(([h, l]) => link(h, l)).join('\n      ')}
    </nav>
    <div class="nav__actions">
      <a class="lang-toggle" href="/gu/" hreflang="gu" aria-label="EN ગુજરાતી: ગુજરાતી હોમ પેજ (Gujarati home page)"><span class="lang-toggle__opt lang-toggle__opt--en">EN</span><span class="lang-toggle__opt lang-toggle__opt--gu" lang="gu">ગુજરાતી</span></a>
      <a class="nav__call btn btn--small" href="tel:{{phone.tel}}">${phoneSvg}<span>{{phone.display}}</span></a>
    </div>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="menu" data-menu-toggle><span class="sr-only">Menu</span><i></i><i></i></button>
  </header>
  <div class="menu" id="menu" hidden data-menu>
    <nav aria-label="Mobile">
      <a href="/"><small>01</small>Home</a>
      ${navLinks.map(([h, l], i) => `<a href="${h}"><small>${String(i + 2).padStart(2, '0')}</small>${l}</a>`).join('\n      ')}
    </nav>
    <div class="menu__contact">
      <a href="tel:{{phone.tel}}">{{phone.display}}</a>
      <a href="tel:{{phoneAlt.tel}}">{{phoneAlt.display}}</a>
      <p>{{address.street}}, {{address.city}}</p>
    </div>
  </div>`;
}

const footer = () => `<footer class="footer footer--page">
    <div class="footer__brand">
      <div class="footer__mark">
        ${markSvg.replace('class="mark"', 'class="mark mark--large"')}
        <p class="footer__mark-read"><b>Bajrang Motors</b><span lang="gu">{{nameGujarati}}</span><span>Serving Rajula for {{legacy.years}}+ years</span></p>
      </div>
    </div>
    ${footerNav()}
    <div class="footer__cols">
      <div><h2 class="footer__h">Workshop</h2><address>{{address.street}}<br/>{{address.landmark}}<br/>{{address.city}} {{address.pin}}, {{address.state}}</address></div>
      <div><h2 class="footer__h">Contact</h2><p><a href="tel:{{phone.tel}}">{{phone.display}}</a><br/><a href="tel:{{phoneAlt.tel}}">{{phoneAlt.display}}</a><br/><a href="mailto:{{email}}">{{email}}</a></p></div>
      <div><h2 class="footer__h">Elsewhere</h2><p><a href="{{links.maps}}" target="_blank" rel="noopener" aria-label="Bajrang Motors on Google Maps (opens in a new tab)">Google Maps</a><br/><a href="{{links.justdial}}" target="_blank" rel="noopener" aria-label="Bajrang Motors on Justdial (opens in a new tab)">Justdial</a><br/><a href="{{links.facebook}}" target="_blank" rel="noopener" aria-label="Bajrang Motors on Facebook (opens in a new tab)">Facebook</a></p></div>
      <div><h2 class="footer__h">Hours</h2><p>{{hours.days}}<br/>{{hours.time}}<br/><small>{{hoursNote}}</small></p></div>
    </div>
    <div class="footer__base">
      <span>© {{year}} {{name}}, {{address.city}}</span>
      <span><a href="/credits.html">Credits</a> · Website by <a href="{{developer.url}}" target="_blank" rel="noopener" aria-label="{{developer.name}} on GitHub (opens in a new tab)">{{developer.name}}</a></span>
    </div>
  </footer>
  <div class="quickbar is-visible" data-quickbar>
    <a href="tel:{{phone.tel}}">Call</a>
    <a href="{{links.directions}}" target="_blank" rel="noopener">Directions</a>
    ${whatsappUrl ? '<a href="{{whatsappUrl}}" target="_blank" rel="noopener" aria-label="WhatsApp Bajrang Motors (opens in a new tab)">WhatsApp</a>' : ''}
  </div>`;

const ctaButtons = (topic) => `<div class="btn-row">
          <a class="btn btn--primary" href="tel:{{phone.tel}}">Call {{phone.display}}</a>
          ${whatsappUrl ? `<a class="btn btn--ghost" href="{{whatsappUrl}}?text=${encodeURIComponent(`Hello Bajrang Motors, I have a question about ${topic}.`)}" target="_blank" rel="noopener" aria-label="WhatsApp Bajrang Motors about ${esc(topic)} (opens in a new tab)">WhatsApp</a>` : ''}
          <a class="btn btn--ghost" href="{{links.directions}}" target="_blank" rel="noopener" aria-label="Get directions to Bajrang Motors in Google Maps (opens in a new tab)">Get directions</a>
        </div>`;

const visitCard = (topic) => `<aside class="visit-card" aria-labelledby="visit-card-title">
        <h2 class="visit-card__title" id="visit-card-title">Bajrang Motors, Rajula</h2>
        <address class="visit-card__address">{{address.street}}<br/>{{address.landmark}}<br/>{{address.city}} {{address.pin}}, {{address.state}}</address>
        <dl class="visit-card__facts">
          <div><dt>Hours</dt><dd>{{hours.days}}, {{hours.time}}<br/><small>{{hoursNote}}</small><span class="open-status" data-open-status></span></dd></div>
          <div><dt>Phone</dt><dd><a href="tel:{{phone.tel}}">{{phone.display}}</a><a href="tel:{{phoneAlt.tel}}">{{phoneAlt.display}}</a></dd></div>
        </dl>
        ${ctaButtons(topic)}
      </aside>`;

function block(b) {
  if (b.note) return `<p class="prose__note">${esc(b.note)}</p>`;
  const h = `<h2>${esc(b.h2)}</h2>`;
  if (b.p) return h + b.p.map((t) => `<p>${esc(t)}</p>`).join('');
  if (b.list) return h + `<ul class="prose__list">${b.list.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;
  if (b.steps) return h + `<ol class="prose__steps">${b.steps.map((t) => `<li>${esc(t)}</li>`).join('')}</ol>`;
  if (b.checklist)
    return h + `<ul class="checklist">${b.checklist.map((t) => `<li><label><input type="checkbox" /> <span>${esc(t)}</span></label></li>`).join('')}</ul>`;
  return '';
}

const crumbs = (items) => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items
  .map(([name, url], i) => (i === items.length - 1 ? `<li aria-current="page">${esc(name)}</li>` : `<li><a href="${url}">${esc(name)}</a></li>`))
  .join('')}</ol></nav>`;

const heroPhoto = (img, caption) => `<figure class="photo page-hero__photo">
        <div class="photo__frame"><img src="${img.src}" alt="${esc(img.alt)}" width="${img.w}" height="${img.h}" fetchpriority="high" decoding="async" /></div>
        ${caption ? `<figcaption><span>Real photo</span>${esc(caption)}</figcaption>` : ''}
      </figure>`;

function layout({ path, title, description, ogImage, ogType = 'website', graph, body, noindex = false, preloadImage }) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  ${noindex ? '<meta name="robots" content="noindex, follow" />' : `<link rel="canonical" href="{{siteUrl}}${path}" />\n  <meta name="robots" content="index, follow, max-image-preview:large" />`}
  <meta name="theme-color" content="#0b0d10" />
  <meta name="geo.region" content="IN-GJ" />
  <meta name="geo.placename" content="Rajula" />
  <meta name="geo.position" content="{{geo.lat}};{{geo.lng}}" />
  <meta name="ICBM" content="{{geo.lat}}, {{geo.lng}}" />
  <meta property="og:type" content="${ogType}" />
  <meta property="og:site_name" content="{{name}}" />
  <meta property="og:url" content="{{siteUrl}}${path}" />
  <meta property="og:locale" content="en_IN" />
  <meta property="og:title" content="${esc(title)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:image" content="{{siteUrl}}${ogImage}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(title)}" />
  <meta name="twitter:description" content="${esc(description)}" />
  <meta name="twitter:image" content="{{siteUrl}}${ogImage}" />
  <link rel="icon" href="/favicon.ico" sizes="48x48" />
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
  <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
  <link rel="manifest" href="/site.webmanifest" />
  ${preloadImage ? `<link rel="preload" as="image" href="${preloadImage}" fetchpriority="high" />` : ''}
  <script>
    document.documentElement.classList.add('js');
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('motion');
    setTimeout(function () { if (!document.documentElement.classList.contains('app-ready')) document.documentElement.classList.remove('motion'); }, 5000);
  </script>
  ${S.jsonLd(graph)}
  <!-- @head-extra -->
  <script type="module" src="/src/page.js"></script>
</head>
<body class="page">
  ${header(path)}
  <main id="main" class="page-main">
${body}
  </main>
  ${footer()}
</body>
</html>
`;
}

// ── Page builders ───────────────────────────────────────────────────────────
const relatedCards = (slugs) => {
  const items = slugs.map((s) => servicePages.find((p) => p.slug === s)).filter(Boolean);
  return items.length
    ? `<section class="related" aria-labelledby="related-title">
        <h2 class="related__title" id="related-title">Related services in Rajula</h2>
        <div class="related__grid">${items
          .map((p) => `<a class="link-card related__card" href="/services/${p.slug}/"><span class="link-card__k">Service</span><span class="link-card__t">${esc(p.h1.replace(' in Rajula', ''))}</span><span class="link-card__arrow" aria-hidden="true">→</span></a>`)
          .join('')}</div>
      </section>`
    : '';
};
const guideCards = (slugs, title = 'Car-care guides') => {
  const items = slugs.map((s) => guides.find((g) => g.slug === s)).filter(Boolean);
  return items.length
    ? `<section class="related" aria-labelledby="guides-title">
        <h2 class="related__title" id="guides-title">${title}</h2>
        <div class="related__grid">${items
          .map((g) => `<a class="link-card related__card" href="/car-care/${g.slug}/"><span class="link-card__k">Guide</span><span class="link-card__t">${esc(g.h1.split(':')[0])}</span><span class="link-card__arrow" aria-hidden="true">→</span></a>`)
          .join('')}</div>
      </section>`
    : '';
};
const pageFaq = (items) => `<section class="faq faq--page" aria-labelledby="page-faq-title">
        <h2 class="related__title" id="page-faq-title">Questions</h2>
        <div class="faq__list">${items
          .map((f) => `<details class="faq__item"><summary><h3 class="faq__q">${esc(f.q)}</h3><i class="faq__icon" aria-hidden="true"></i></summary><p class="faq__a">${esc(f.a)}</p></details>`)
          .join('')}</div>
      </section>`;

function servicePage(p) {
  const path = `/services/${p.slug}/`;
  const trail = [['Home', '/'], [p.h1.replace(' in Rajula', ''), path]];
  const graph = [
    S.webPage({ path, name: p.title, description: p.description, image: p.image.src, breadcrumb: true, extra: { mainEntity: { '@id': S.abs(`${path}#service`) } } }),
    S.breadcrumbList(path, trail),
    S.serviceEntity(p.id, { name: p.h1, description: p.description, serviceType: p.serviceType }),
    S.businessEntity(),
    S.faqPage(path, p.faq),
  ];
  const body = `    ${crumbs(trail)}
    <header class="page-hero">
      <div class="page-hero__text">
        <p class="kicker">${esc(p.kicker)}</p>
        <h1 class="page-hero__title">${esc(p.h1)}</h1>
        <p class="lead">${esc(p.lead)}</p>
        ${ctaButtons(p.serviceType.toLowerCase())}
      </div>
      ${heroPhoto(p.image, p.image.caption)}
    </header>
    <div class="page-body">
      <article class="prose">
        ${p.body.map(block).join('\n        ')}
        <p class="prose__brands"><b>Cars we work on:</b> ${carBrands.join(', ')} and other common makes.</p>
      </article>
      ${visitCard(p.serviceType.toLowerCase())}
    </div>
    ${pageFaq(p.faq)}
    ${relatedCards(p.related)}
    ${guideCards(p.guides)}`;
  return {
    path,
    file: `services/${p.slug}/index.html`,
    html: layout({ path, title: p.title, description: p.description, ogImage: p.og, graph, body, preloadImage: p.image.src }),
    lastmod: p.updated,
    images: [p.image.src],
  };
}

function guidePage(g) {
  const path = `/car-care/${g.slug}/`;
  const trail = [['Home', '/'], ['Car care', '/car-care/'], [g.h1.split(':')[0], path]];
  const graph = [
    S.webPage({ path, name: g.title, description: g.description, image: g.image.src, breadcrumb: true }),
    S.breadcrumbList(path, trail),
    S.article(g),
    S.businessEntity(),
  ];
  const body = `    ${crumbs(trail)}
    <header class="page-hero page-hero--guide">
      <div class="page-hero__text">
        <p class="kicker">Car-care guide · Bajrang Motors, Rajula</p>
        <h1 class="page-hero__title">${esc(g.h1)}</h1>
        <p class="lead">${esc(g.lead)}</p>
        <p class="page-hero__meta">By the Bajrang Motors workshop, Rajula · Updated <time datetime="${g.updated}">${new Date(g.updated).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</time></p>
        ${g.printable ? '<button class="btn btn--ghost btn--small" type="button" data-print>Print this checklist</button>' : ''}
      </div>
      ${heroPhoto(g.image)}
    </header>
    <div class="page-body">
      <article class="prose">
        ${g.body.map(block).join('\n        ')}
      </article>
      ${visitCard('my car')}
    </div>
    ${relatedCards(g.services)}
    ${guideCards(guides.filter((x) => x.slug !== g.slug).map((x) => x.slug), 'More car-care guides')}`;
  return {
    path,
    file: `car-care/${g.slug}/index.html`,
    html: layout({ path, title: g.title, description: g.description, ogImage: g.og, ogType: 'article', graph, body, preloadImage: g.image.src }),
    lastmod: g.updated,
    images: [g.image.src],
  };
}

function careHub() {
  const path = '/car-care/';
  const title = 'Car-Care Guides from a Rajula Workshop | Bajrang Motors';
  const description = 'Practical car-care guides from Bajrang Motors, Rajula: alignment vs balancing, tyre care for Gujarat roads, and a printable long-drive checklist.';
  const trail = [['Home', '/'], ['Car care', path]];
  const graph = [
    S.webPage({ path, name: title, description, type: 'CollectionPage', breadcrumb: true, image: '/media/inspection-pit.webp',
      extra: { hasPart: guides.map((g) => ({ '@id': S.abs(`/car-care/${g.slug}/#article`) })) } }),
    S.breadcrumbList(path, trail),
    S.businessEntity(),
  ];
  const body = `    ${crumbs(trail)}
    <header class="page-hero page-hero--hub">
      <div class="page-hero__text">
        <p class="kicker">Car care · Bajrang Motors, Rajula</p>
        <h1 class="page-hero__title">Car-care guides</h1>
        <p class="lead">Plain advice from a workshop that has looked after cars in Rajula for more than ${business.legacy.years} years: what the symptoms mean, what you can check yourself, and when a car needs a mechanic.</p>
      </div>
    </header>
    <div class="guide-grid">
      ${guides
        .map(
          (g) => `<article class="care-card guide-card">
        <img src="${g.image.src}" alt="${esc(g.image.alt)}" width="${g.image.w}" height="${g.image.h}" loading="lazy" decoding="async" />
        <h2 class="svc-card__title"><a class="svc-card__link" href="/car-care/${g.slug}/">${esc(g.h1)}</a></h2>
        <p class="care-card__body">${esc(g.description)}</p>
      </article>`,
        )
        .join('\n      ')}
    </div>
    ${relatedCards(['wheel-alignment', 'wheel-balancing', 'tyres', 'car-repair'])}`;
  return { path, file: 'car-care/index.html', html: layout({ path, title, description, ogImage: '/og/car-repair.jpg', graph, body }), lastmod: newest(...guides.map((g) => g.updated)), images: guides.map((g) => g.image.src) };
}

function notFound() {
  const body = `    <header class="page-hero page-hero--hub">
      <div class="page-hero__text">
        <p class="kicker">404 · Page not found</p>
        <h1 class="page-hero__title">This road doesn’t go anywhere.</h1>
        <p class="lead">The page you were looking for isn’t here. Try one of these instead, or call the workshop on <a href="tel:{{phone.tel}}">{{phone.display}}</a>.</p>
        <div class="btn-row"><a class="btn btn--primary" href="/">Bajrang Motors home</a><a class="btn btn--ghost" href="/car-care/">Car-care guides</a></div>
      </div>
    </header>
    ${relatedCards(['wheel-alignment', 'wheel-balancing', 'tyres', 'car-repair'])}`;
  return { path: '/404.html', file: '404.html', html: layout({ path: '/404.html', title: 'Page not found | Bajrang Motors, Rajula', description: 'This page could not be found. Visit the Bajrang Motors home page or call the workshop in Rajula.', ogImage: '/og-image.jpg', graph: [S.businessEntity()], body, noindex: true }), noindex: true };
}

// ── Entry point ─────────────────────────────────────────────────────────────
export const GENERATED_DIRS = ['gu', 'services', 'car-care'];

export function generateSite(root) {
  const indexHtml = readFileSync(join(root, 'index.html'), 'utf8');
  brandLink = indexHtml.match(/<a class="nav__brand brand" href="#top">[\s\S]*?<\/a>/)[0].replace('href="#top"', 'href="/" aria-label="Bajrang Motors, Rajula: home"');
  markSvg = indexHtml.match(/<svg class="mark" [\s\S]*?<\/svg>/)[0];

  for (const dir of GENERATED_DIRS) rmSync(join(root, dir), { recursive: true, force: true });

  const homeDate = newest(gitDate(['index.html', 'src/data', 'src/i18n', 'src/styles']), servicePages[0].updated);
  const pages = [
    { path: '/', file: 'index.html', lastmod: homeDate, alternates: { en: '/', gu: '/gu/' }, images: ['/media/garage-front.webp', '/media/garage-forecourt.webp', '/media/alignment-rig.webp', '/media/tyre-bay.webp', '/media/machine-line.webp', '/media/engine-bay.webp', '/media/inspection-pit.webp', '/media/roadside-sign.webp'], video: true },
    { path: '/gu/', file: 'gu/index.html', html: gujaratiHome(indexHtml), lastmod: homeDate, alternates: { en: '/', gu: '/gu/' }, images: ['/media/garage-front.webp'] },
    ...servicePages.map(servicePage),
    careHub(),
    ...guides.map(guidePage),
    notFound(),
  ];
  for (const p of pages) {
    if (!p.html) continue;
    mkdirSync(dirname(join(root, p.file)), { recursive: true });
    writeFileSync(join(root, p.file), p.html);
  }
  return pages;
}

export function sitemapXml(pages) {
  const url = (p) => {
    const alt = p.alternates
      ? Object.entries(p.alternates).map(([l, h]) => `\n    <xhtml:link rel="alternate" hreflang="${l}" href="${SITE_URL}${h}"/>`).join('') +
        `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/"/>`
      : '';
    const imgs = (p.images || []).map((i) => `\n    <image:image><image:loc>${SITE_URL}${i}</image:loc></image:image>`).join('');
    const video = p.video
      ? `\n    <video:video>
      <video:thumbnail_loc>${SITE_URL}/media/film/bajrang-motors-transformation-poster.jpg</video:thumbnail_loc>
      <video:title>Broken in, road-ready out: Bajrang Motors, Rajula</video:title>
      <video:description>Illustrative film: a dented hatchback arrives at the Bajrang Motors workshop in Rajula, is put right and drives back onto the road.</video:description>
      <video:content_loc>${SITE_URL}/media/film/bajrang-motors-transformation.mp4</video:content_loc>
      <video:duration>24</video:duration>
    </video:video>`
      : '';
    return `  <url>\n    <loc>${SITE_URL}${p.path}</loc>\n    <lastmod>${p.lastmod}</lastmod>${alt}${imgs}${video}\n  </url>`;
  };
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${pages.filter((p) => !p.noindex).map(url).join('\n')}
</urlset>
`;
}
