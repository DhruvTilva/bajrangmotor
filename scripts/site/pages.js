// ─────────────────────────────────────────────────────────────────────────────
// SITE GENERATOR — writes the extra HTML entry pages before Vite builds them:
//   /gu/                      Gujarati home page (prerendered from index.html + src/i18n/gu.js)
//   /services/<slug>/         one page per real service   (src/content/services.js)
//   /car-care/ and guides     practical car-care guides    (src/content/guides.js)
//   /gu/services/…, /gu/car-care/…  the same pages in Gujarati (src/content/gu.js)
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
import { servicesGu, guidesGu, hubGu, chromeGu } from '../../src/content/gu.js';
import { carMakes } from '../../src/data/car-makes.js';
import { problems, problemLabels } from '../../src/content/problems.js';
import { tools, toolsHub, toolsPublished } from '../../src/content/tools.js';
import { brands, brandLabels, brandsPublished } from '../../src/content/brands.js';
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

// ── Languages ───────────────────────────────────────────────────────────────
// Every content page exists in English (/services/…) and Gujarati (/gu/services/…).
const prefix = (lang) => (lang === 'gu' ? '/gu' : '');
const enPath = (path) => path.replace(/^\/gu(?=\/)/, '');
const pair = (path) => ({ en: enPath(path), gu: `/gu${enPath(path)}` });

const chromeEn = {
  skip: 'Skip to content',
  home: 'Home',
  menu: 'Menu',
  nav: ['Services', 'Wheel alignment', 'Tyres', 'Oil & filters', 'Car care', 'Visit'],
  call: 'Call',
  callNumber: 'Call',
  directions: 'Directions',
  getDirections: 'Get directions',
  whatsappAbout: (topic) => `Hello Bajrang Motors, I have a question about ${topic}.`,
  realPhoto: 'Real photo',
  hours: 'Hours',
  phone: 'Phone',
  workshop: 'Workshop',
  contact: 'Contact',
  elsewhere: 'Elsewhere',
  years: (n) => `Serving Rajula for ${n}+ years`,
  carsWeWorkOn: 'Cars we work on:',
  carsTail: 'and other common makes.',
  brands: carBrands.join(', '),
  questions: 'Questions',
  relatedServices: 'Related services in Rajula',
  service: 'Service',
  guide: 'Guide',
  guides: 'Car-care guides',
  moreGuides: 'More car-care guides',
  carCare: 'Car care',
  guideKicker: 'Car-care guide · Bajrang Motors, Rajula',
  byline: 'By the Bajrang Motors workshop, Rajula · Updated',
  print: 'Print this checklist',
  myCar: 'my car',
  credits: 'Credits',
  websiteBy: 'Website by',
};
const L = (lang) => (lang === 'gu' ? chromeGu : chromeEn);

// Address and hours tokens in each language (filled by the business-tokens plugin).
const addr = (lang) =>
  lang === 'gu'
    ? { street: '{{gu.street}}', landmark: '{{gu.landmark}}', city: '{{gu.city}}', state: '{{gu.state}}', days: '{{gu.days}}', time: '{{gu.time}}', note: '{{gu.hoursNote}}', name: '{{gu.name}}' }
    : { street: '{{address.street}}', landmark: '{{address.landmark}}', city: '{{address.city}}', state: '{{address.state}}', days: '{{hours.days}}', time: '{{hours.time}}', note: '{{hoursNote}}', name: '{{name}}' };

// English page data merged with its Gujarati text.
const svc = (p, lang) => {
  if (lang !== 'gu') return { ...p, short: p.h1.replace(' in Rajula', '') };
  const g = servicesGu[p.slug];
  return { ...p, ...g, image: { ...p.image, alt: g.alt, caption: g.caption } };
};
const gde = (x, lang) => {
  if (lang !== 'gu') return { ...x, short: x.h1.split(':')[0] };
  const g = guidesGu[x.slug];
  return { ...x, ...g, image: { ...x.image, alt: g.alt } };
};

// ── Car makes strip: every make we work on, as a slow logo marquee ─────────
// The list is written twice; the copy is hidden from screen readers and only
// there so the loop has no gap.
export const brandStrip = (lang = 'en', home = false) => {
  const gu = lang === 'gu';
  const items = carMakes
    .map((m) =>
      m.path
        ? `<li class="make"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${m.path}"/></svg><span>${esc(m.name)}</span></li>`
        : `<li class="make make--word"><span>${esc(m.name)}</span></li>`,
    )
    .join('');
  const label = gu ? 'અહીં બધી કંપનીની ગાડીઓનું કામ થાય છે' : 'We work on every make';
  const note = gu
    ? 'બ્રાન્ડના નામ અને લોગો તેમના માલિકોના છે. બજરંગ મોટર્સ સ્વતંત્ર વર્કશોપ છે, કોઈ કંપનીનું અધિકૃત સર્વિસ સેન્ટર નથી.'
    : 'Brand names and logos belong to their owners. Bajrang Motors is an independent workshop, not an authorised dealer.';
  const i18n = (k) => (home ? ` data-i18n="makes.${k}"` : '');
  return `<div class="makes" role="region" aria-label="${gu ? 'અમે રીપેર કરીએ છીએ તે ગાડીઓ' : 'Car makes we repair'}"${home ? ' data-reveal' : ''}>
        <p class="makes__label"${i18n('label')}>${label}</p>
        <div class="makes__viewport">
          <ul class="makes__track">${items}</ul>
          <ul class="makes__track" aria-hidden="true">${items}</ul>
        </div>
        <p class="makes__tips"><span${i18n('tips')}>${gu ? 'કંપની પ્રમાણે ટીપ્સ:' : 'Care tips by brand:'}</span> ${brands
          .map((b) => `<a href="${prefix(lang)}/cars/${b.slug}/">${esc(b[lang].short)}</a>`)
          .join('')}</p>
        <p class="makes__note"${i18n('note')}>${note}</p>
      </div>`;
};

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

export const coreServicesHtml = (lang = 'en') =>
  coreServices
    .map(
      (s, i) => `<article class="care-card svc-card" data-reveal>
          <p class="care-card__num">${String(i + 1).padStart(2, '0')}</p>
          <h3 class="care-card__title svc-card__title"><a class="svc-card__link" href="${prefix(lang)}${servicePath[s.id]}" data-i18n="svc.${s.id}.t">${esc(s.title)}</a></h3>
          <p class="care-card__body svc-card__body" data-i18n="svc.${s.id}.p">${esc(s.body)}</p>
          <p class="svc-card__more" aria-hidden="true">→</p>
        </article>`,
    )
    .join('\n        ');

export const injectHomeSections = (html, lang = 'en') =>
  html
    .replace('<!-- @faq -->', () => faqHtml())
    .replace('<!-- @core-services -->', () => coreServicesHtml(lang))
    .replace('<!-- @brand-strip -->', () => brandStrip(lang, true))
    .replace('<!-- @problems -->', () => homeProblems(lang));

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
  const root = parse(injectHomeSections(indexHtml, 'gu').replace('<!-- @footer-nav -->', () => footerNav('gu')), { comment: true });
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
  // Links to the content pages go to their Gujarati versions.
  for (const a of root.querySelectorAll('a[href^="/services/"], a[href^="/car-care/"]')) a.setAttribute('href', `/gu${a.getAttribute('href')}`);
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

const navHrefs = ['/#services', '/services/wheel-alignment/', '/services/tyres/', '/services/oil-change/', '/car-care/', '/#visit'];
const navLinks = (lang) => navHrefs.map((h, i) => [`${prefix(lang)}${h}`, L(lang).nav[i]]);

export const footerNav = (lang = 'en') => {
  const p = prefix(lang);
  const t =
    lang === 'gu'
      ? ['3D વ્હીલ અલાઈનમેન્ટ', 'વ્હીલ બેલેન્સીંગ', 'ટાયર અને પંક્ચર', 'કાર રીપેર અને સર્વિસ', 'કાર સંભાળ માર્ગદર્શિકા', 'ઓઈલ ચેન્જ અને ફિલ્ટર', 'મફત કાર ટૂલ્સ', 'કંપની પ્રમાણે ટીપ્સ']
      : ['3D wheel alignment', 'Wheel balancing', 'Tyres &amp; punctures', 'Car repair &amp; service', 'Car-care guides', 'Oil &amp; filter change', 'Free car tools', 'Tips by car brand'];
  const other = lang === 'gu' ? '<a href="/" hreflang="en" lang="en">English</a>' : '<a href="/gu/" hreflang="gu" lang="gu">ગુજરાતી</a>';
  return `<nav class="footer__nav" aria-label="${lang === 'gu' ? 'સેવાઓ અને માર્ગદર્શિકા' : 'Services and guides'}">
      <a href="${p}/services/wheel-alignment/">${t[0]}</a>
      <a href="${p}/services/wheel-balancing/">${t[1]}</a>
      <a href="${p}/services/tyres/">${t[2]}</a>
      <a href="${p}/services/car-repair/">${t[3]}</a>
      <a href="${p}/services/oil-change/">${t[5]}</a>
      <a href="${p}/car-care/">${t[4]}</a>
      <a href="${p}/tools/">${t[6]}</a>
      <a href="${p}/cars/">${t[7]}</a>
      ${other}
    </nav>`;
};

// `alternate`: the same page in the other language (null when there is none).
function header(path, lang, alternate) {
  const t = L(lang);
  const link = (href, label) => `<a href="${href}"${href === path ? ' aria-current="page"' : ''}>${label}</a>`;
  const toggleHref = alternate || (lang === 'gu' ? '/' : '/gu/');
  const toggleLabel = lang === 'gu' ? 'EN ગુજરાતી: switch to English' : `EN ગુજરાતી: ${alternate ? 'આ પેજ ગુજરાતીમાં જુઓ' : 'ગુજરાતી હોમ પેજ'} (switch to Gujarati)`;
  return `<a class="skip-link" href="#main">${t.skip}</a>
  <header class="nav is-scrolled" data-nav>
    ${brandLink.replace('href="/"', `href="${prefix(lang)}/"`)}
    <nav class="nav__links" aria-label="Main">
      ${navLinks(lang).map(([h, l]) => link(h, l)).join('\n      ')}
    </nav>
    <div class="nav__actions">
      <a class="lang-toggle" href="${toggleHref}" hreflang="${lang === 'gu' ? 'en' : 'gu'}" aria-label="${toggleLabel}" data-lang-link><span class="lang-toggle__opt lang-toggle__opt--en" lang="en">EN</span> <span class="lang-toggle__opt lang-toggle__opt--gu" lang="gu">ગુજરાતી</span></a>
      <a class="nav__call btn btn--small" href="tel:{{phone.tel}}">${phoneSvg}<span>{{phone.display}}</span></a>
    </div>
    <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="menu" data-menu-toggle><span class="sr-only">${t.menu}</span><i></i><i></i></button>
  </header>
  <div class="menu" id="menu" hidden data-menu>
    <nav aria-label="Mobile">
      <a href="${prefix(lang)}/"><small>01</small>${t.home}</a>
      ${navLinks(lang).map(([h, l], i) => `<a href="${h}"><small>${String(i + 2).padStart(2, '0')}</small>${l}</a>`).join('\n      ')}
    </nav>
    <div class="menu__contact">
      <a href="tel:{{phone.tel}}">{{phone.display}}</a>
      <a href="tel:{{phoneAlt.tel}}">{{phoneAlt.display}}</a>
      <p>${addr(lang).street}, ${addr(lang).city}</p>
    </div>
  </div>`;
}

const footer = (lang) => {
  const t = L(lang);
  const a = addr(lang);
  return `<footer class="footer footer--page">
    <div class="footer__brand">
      <div class="footer__mark">
        ${markSvg.replace('class="mark"', 'class="mark mark--large"')}
        <p class="footer__mark-read"><b>Bajrang Motors</b><span lang="gu">{{nameGujarati}}</span><span>${t.years('{{legacy.years}}')}</span></p>
      </div>
    </div>
    ${footerNav(lang)}
    <div class="footer__cols">
      <div><h2 class="footer__h">${t.workshop}</h2><address>${a.street}<br/>${a.landmark}<br/>${a.city} {{address.pin}}, ${a.state}</address></div>
      <div><h2 class="footer__h">${t.contact}</h2><p><a href="tel:{{phone.tel}}">{{phone.display}}</a><br/><a href="tel:{{phoneAlt.tel}}">{{phoneAlt.display}}</a><br/><a href="mailto:{{email}}">{{email}}</a></p></div>
      <div><h2 class="footer__h">${t.elsewhere}</h2><p><a href="{{links.maps}}" target="_blank" rel="noopener" aria-label="Bajrang Motors on Google Maps (opens in a new tab)">Google Maps</a><br/><a href="{{links.justdial}}" target="_blank" rel="noopener" aria-label="Bajrang Motors on Justdial (opens in a new tab)">Justdial</a><br/><a href="{{links.facebook}}" target="_blank" rel="noopener" aria-label="Bajrang Motors on Facebook (opens in a new tab)">Facebook</a></p></div>
      <div><h2 class="footer__h">${t.hours}</h2><p>${a.days}<br/>${a.time}<br/><small>${a.note}</small></p></div>
    </div>
    <div class="footer__base">
      <span>© {{year}} ${a.name}, ${a.city}</span>
      <span><a href="/credits.html">${t.credits}</a> · ${t.websiteBy} <a href="{{developer.url}}" target="_blank" rel="noopener" aria-label="{{developer.name}} on GitHub (opens in a new tab)">{{developer.name}}</a></span>
    </div>
  </footer>
  <div class="quickbar is-visible" data-quickbar>
    <a href="tel:{{phone.tel}}">${t.call}</a>
    <a href="{{links.directions}}" target="_blank" rel="noopener">${t.directions}</a>
    ${whatsappUrl ? '<a href="{{whatsappUrl}}" target="_blank" rel="noopener" aria-label="WhatsApp Bajrang Motors (opens in a new tab)">WhatsApp</a>' : ''}
  </div>`;
};

const ctaButtons = (topic, lang) => {
  const t = L(lang);
  return `<div class="btn-row">
          <a class="btn btn--primary" href="tel:{{phone.tel}}">${t.callNumber} {{phone.display}}</a>
          ${whatsappUrl ? `<a class="btn btn--ghost" href="{{whatsappUrl}}?text=${encodeURIComponent(t.whatsappAbout(topic))}" target="_blank" rel="noopener" aria-label="WhatsApp Bajrang Motors about ${esc(topic)} (opens in a new tab)">WhatsApp</a>` : ''}
          <a class="btn btn--ghost" href="{{links.directions}}" target="_blank" rel="noopener" aria-label="${lang === 'gu' ? 'Google Maps માં બજરંગ મોટર્સનો રસ્તો જુઓ (નવા ટેબમાં ખુલશે)' : 'Get directions to Bajrang Motors in Google Maps (opens in a new tab)'}">${t.getDirections}</a>
        </div>`;
};

const visitCard = (topic, lang) => {
  const t = L(lang);
  const a = addr(lang);
  return `<aside class="visit-card" aria-labelledby="visit-card-title">
        <h2 class="visit-card__title" id="visit-card-title">${a.name}, ${a.city}</h2>
        <address class="visit-card__address">${a.street}<br/>${a.landmark}<br/>${a.city} {{address.pin}}, ${a.state}</address>
        <dl class="visit-card__facts">
          <div><dt>${t.hours}</dt><dd>${a.days}, ${a.time}<br/><small>${a.note}</small><span class="open-status" data-open-status></span></dd></div>
          <div><dt>${t.phone}</dt><dd><a href="tel:{{phone.tel}}">{{phone.display}}</a><a href="tel:{{phoneAlt.tel}}">{{phoneAlt.display}}</a></dd></div>
        </dl>
        ${ctaButtons(topic, lang)}
      </aside>`;
};


// Corrections: an easy way to report a mistake (trust and update policy).
const correctionNote = (lang, title) =>
  `<p class="prose__note prose__note--fix">${lang === 'gu' ? 'આ પેજમાં કોઈ ભૂલ દેખાઈ? અમને જણાવો:' : 'Spotted a mistake on this page? Tell us:'} <a href="mailto:{{email}}?subject=${encodeURIComponent((lang === 'gu' ? 'ભૂલ: ' : 'Correction: ') + title)}">{{email}}</a> ${lang === 'gu' ? 'કે' : 'or'} <a href="tel:{{phone.tel}}">{{phone.display}}</a>. ${lang === 'gu' ? 'અમે તપાસીને સુધારીએ છીએ અને તારીખ અપડેટ કરીએ છીએ.' : 'We check it, fix it and update the date.'}</p>`;

function block(b) {
  if (b.note) return `<p class="prose__note">${esc(b.note)}</p>`;
  const h = `<h2>${esc(b.h2)}</h2>`;
  if (b.p) return h + b.p.map((t) => `<p>${esc(t)}</p>`).join('');
  if (b.list) return h + `<ul class="prose__list">${b.list.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;
  if (b.steps) return h + `<ol class="prose__steps">${b.steps.map((t) => `<li>${esc(t)}</li>`).join('')}</ol>`;
  if (b.table)
    return h + `<div class="table-wrap"><table class="compare"><thead><tr>${b.table.cols.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${b.table.rows
      .map((r) => `<tr>${r.map((c, i) => (i ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`)).join('')}</tr>`)
      .join('')}</tbody></table></div>`;
  if (b.checklist)
    return h + `<ul class="checklist">${b.checklist.map((t) => `<li><label><input type="checkbox" /> <span>${esc(t)}</span></label></li>`).join('')}</ul>`;
  return '';
}

const crumbs = (items) => `<nav class="crumbs" aria-label="Breadcrumb"><ol>${items
  .map(([name, url], i) => (i === items.length - 1 ? `<li aria-current="page">${esc(name)}</li>` : `<li><a href="${url}">${esc(name)}</a></li>`))
  .join('')}</ol></nav>`;

const heroPhoto = (img, caption, lang) => `<figure class="photo page-hero__photo">
        <div class="photo__frame"><img src="${img.src}" alt="${esc(img.alt)}" width="${img.w}" height="${img.h}" fetchpriority="high" decoding="async" /></div>
        ${caption ? `<figcaption><span>${L(lang).realPhoto}</span>${esc(caption)}</figcaption>` : ''}
      </figure>`;

function layout({ path, lang = 'en', alternates, title, description, ogImage, ogType = 'website', graph, body, noindex = false, preloadImage, script }) {
  const gu = lang === 'gu';
  const hreflang = alternates
    ? `\n  <link rel="alternate" hreflang="en" href="{{siteUrl}}${alternates.en}" />\n  <link rel="alternate" hreflang="gu" href="{{siteUrl}}${alternates.gu}" />\n  <link rel="alternate" hreflang="x-default" href="{{siteUrl}}${alternates.en}" />`
    : '';
  // Google shows the site name on its own line, so a long title drops the brand suffix
  // rather than get cut off (social cards keep the full title).
  const fullTitle = title;
  title = [...title].length > 60 ? title.replace(/ \| (Bajrang Motors|બજરંગ મોટર્સ)(, (Rajula|રાજુલા))?$/, '') : title;
  return `<!doctype html>
<html lang="${gu ? 'gu' : 'en'}"${gu ? ' class="is-gu" data-page-lang="gu"' : ''}>
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}" />
  ${noindex ? '<meta name="robots" content="noindex, follow" />' : `<link rel="canonical" href="{{siteUrl}}${path}" />\n  <meta name="robots" content="index, follow, max-image-preview:large" />`}${hreflang}
  <meta name="theme-color" content="#0b0d10" />
  <meta name="geo.region" content="IN-GJ" />
  <meta name="geo.placename" content="Rajula" />
  <meta name="geo.position" content="{{geo.lat}};{{geo.lng}}" />
  <meta name="ICBM" content="{{geo.lat}}, {{geo.lng}}" />
  <meta property="og:type" content="${ogType}" />
  <meta property="og:site_name" content="{{name}}" />
  <meta property="og:url" content="{{siteUrl}}${path}" />
  <meta property="og:locale" content="${gu ? 'gu_IN' : 'en_IN'}" />
  ${alternates ? `<meta property="og:locale:alternate" content="${gu ? 'en_IN' : 'gu_IN'}" />` : ''}
  <meta property="og:title" content="${esc(fullTitle)}" />
  <meta property="og:description" content="${esc(description)}" />
  <meta property="og:image" content="{{siteUrl}}${ogImage}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${esc(fullTitle)}" />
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
  <script type="module" src="/src/page.js"></script>${script ? `\n  <script type="module" src="${script}"></script>` : ''}
</head>
<body class="page">
  ${header(path, lang, alternates ? (gu ? alternates.en : alternates.gu) : null)}
  <main id="main" class="page-main">
${body}
  </main>
  ${footer(lang)}
</body>
</html>
`;
}

// ── Car problem? Solved. ────────────────────────────────────────────────────
// Dashboard warning-light symbols, drawn for this site (simplified, not any maker's artwork).
const lightIcons = {
  oil: '<path d="M2.5 9.5h4l2-2h4.5l1 2 6-2.5-5.5 7.5H4.5z"/><path d="M8.8 7.5V5.5M7 5.5h3.6"/><path d="M21 14.5c0 1-.7 1.8-1.5 1.8S18 15.5 18 14.5c0-.9 1.5-2.6 1.5-2.6s1.5 1.7 1.5 2.6z"/>',
  temp: '<path d="M12 3.5v10"/><circle cx="12" cy="16" r="2.6"/><path d="M12 6.5h3M12 9.5h3"/><path d="M3.5 20c1.4-1 2.8-1 4.2 0s2.8 1 4.3 0 2.8-1 4.3 0 2.8 1 4.2 0"/>',
  battery: '<rect x="3" y="7.5" width="18" height="11.5" rx="1.2"/><path d="M6.5 7.5V5.5h3v2M14.5 7.5V5.5h3v2"/><path d="M6.5 13h3.5M8.25 11.25v3.5M14 13h3.5"/>',
  brake: '<circle cx="12" cy="12" r="5.6"/><path d="M12 9v3.6"/><circle cx="12" cy="15" r=".5" fill="currentColor"/><path d="M5 6.5a8.5 8.5 0 000 11M19 6.5a8.5 8.5 0 010 11"/>',
  engine: '<path d="M4.5 9.5h2l1.5-2h5l1 1.5h3v2.5h1.5v-1.5h2v6h-2V14.5h-1.5v2.5h-3l-1.5 1.5H8L6.5 17h-2z"/><path d="M2.5 11v4.5M2.5 13.25h2"/><path d="M9.5 7.5V5.5M7.5 5.5h4"/>',
  abs: '<circle cx="12" cy="12" r="6.2"/><path d="M4.4 6.6a9 9 0 000 10.8M19.6 6.6a9 9 0 010 10.8"/><text x="12" y="14.3" text-anchor="middle" font-size="5.6" font-weight="700" fill="currentColor" stroke="none" font-family="Arial, sans-serif">ABS</text>',
  tyre: '<path d="M6.5 18.5c-2-1.8-3-4-3-6.6C3.5 7.4 7.3 4.5 12 4.5s8.5 2.9 8.5 7.4c0 2.6-1 4.8-3 6.6"/><path d="M5 20h14M6.5 18.5l-.8 1.5M17.5 18.5l.8 1.5"/><path d="M12 8.5v4.5"/><circle cx="12" cy="15.6" r=".55" fill="currentColor"/>',
  airbag: '<circle cx="8" cy="5" r="1.8"/><path d="M8 8v5.5h4.5l2 5"/><path d="M5.5 9.5 4 15.5h4"/><circle cx="16.5" cy="9" r="4"/>',
};

const prob = (x, lang) => ({ ...x, ...x[lang], image: x.image ? { ...x.image, alt: x[lang].alt } : null });
const shareButton = (lang, title, path) => {
  const t = problemLabels[lang];
  return `<a class="btn btn--ghost btn--small share-btn" href="https://wa.me/?text=${encodeURIComponent(`${title} `)}{{siteUrl}}${path}" target="_blank" rel="noopener" data-share>${t.share}</a>`;
};

// Symptom finder: one big tap target per problem.
export const problemFinder = (lang = 'en', { cls = '' } = {}) =>
  `<ul class="symptoms ${cls}">${problems
    .map((x) => `<li><a class="symptom" href="${prefix(lang)}/car-care/${x.slug}/"><span>${esc(x[lang].short)}</span><i aria-hidden="true">→</i></a></li>`)
    .join('')}</ul>`;

// Home-page block under the FAQ (switches language with the rest of the page).
export const homeProblems = (lang = 'en') => {
  const t = problemLabels[lang];
  return `<div class="faq__more" data-reveal>
        <p class="faq__more-title" data-i18n="problems.title">${esc(t.section)}</p>
        <ul class="symptoms symptoms--home">${problems
          .map((x) => `<li><a class="symptom" href="${prefix(lang)}/car-care/${x.slug}/"><span data-i18n="problems.${x.slug}">${esc(x[lang].short)}</span><i aria-hidden="true">→</i></a></li>`)
          .join('')}</ul>
      </div>`;
};

function lightsBlock(x, lang) {
  const t = problemLabels[lang];
  return `<p>${esc(x[lang].intro)}</p>
        <ul class="light-key">${t.colours.map(([c, name, means]) => `<li class="light-key__item light-key__item--${c}"><b>${name}</b> ${esc(means)}</li>`).join('')}</ul>
        <h2>${t.lights}</h2>
        <ul class="lights">${x.lights
          .map(
            (l) => `<li class="light light--${l.color}">
            <svg class="light__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${lightIcons[l.id]}</svg>
            <div><h3 class="light__name">${esc(l[lang].name)}</h3><p><b>${t.means}:</b> ${esc(l[lang].means)}</p><p><b>${t.todo}:</b> ${esc(l[lang].do)}</p></div>
          </li>`,
          )
          .join('')}</ul>`;
}

function problemPage(en, lang) {
  const x = prob(en, lang);
  const t = problemLabels[lang];
  const c = L(lang);
  const path = `${prefix(lang)}/car-care/${x.slug}/`;
  const trail = [[c.home, `${prefix(lang)}/`], [c.carCare, `${prefix(lang)}/car-care/`], [x.short, path]];
  const ogImage = x.image ? `/og/problem-${x.slug}.jpg` : '/og-image.jpg';
  const graph = [
    S.webPage({ path, name: x.title, description: x.description, lang: lang === 'gu' ? 'gu-IN' : 'en-IN', image: x.image?.src, breadcrumb: true }),
    S.breadcrumbList(path, trail),
    S.article({ ...en, og: ogImage, image: x.image || { src: ogImage } }, { path, lang: lang === 'gu' ? 'gu-IN' : 'en-IN', headline: x.h1, description: x.description }),
    S.businessEntity(),
    S.faqPage(path, x.faq),
  ];
  const list = (h, items, cls = 'prose__list') => (items?.length ? `<h2>${h}</h2><ul class="${cls}">${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>` : '');
  const body = `    ${crumbs(trail)}
    <header class="page-hero page-hero--guide page-hero--problem">
      <div class="page-hero__text">
        <p class="kicker">${t.kicker}</p>
        <h1 class="page-hero__title">${esc(x.h1)}</h1>
        <div class="answer"><p class="answer__label">${t.inShort}</p><p class="answer__text">${esc(x.answer)}</p></div>
        <p class="page-hero__meta">${c.byline} <time datetime="${en.updated}">${new Date(en.updated).toLocaleDateString(lang === 'gu' ? 'gu-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</time></p>
        <div class="btn-row">
          <a class="btn btn--primary" href="tel:{{phone.tel}}">${c.callNumber} {{phone.display}}</a>
          ${shareButton(lang, x.h1, path)}
        </div>
      </div>
      ${x.image ? `<figure class="photo page-hero__photo"><div class="photo__frame"><img src="${x.image.src}" alt="${esc(x.image.alt)}" width="${x.image.w}" height="${x.image.h}" fetchpriority="high" decoding="async" /></div><figcaption>${x.image.stock ? `<span>${t.stock}</span>${lang === 'gu' ? 'સ્ટોક ફોટો, Wikimedia Commons. ક્રેડિટ: ' : 'Stock photo, Wikimedia Commons. Credits: '}<a href="/credits.html">${lang === 'gu' ? 'અહીં' : 'here'}</a>` : `<span>${c.realPhoto}</span>${lang === 'gu' ? 'બજરંગ મોટર્સ, રાજુલાનું વર્કશોપ.' : 'The Bajrang Motors workshop, Rajula.'}`}</figcaption></figure>` : ''}
    </header>
    <div class="page-body">
      <article class="prose">
        ${x.lights ? lightsBlock(en, lang) : ''}
        ${list(t.causes, x.causes, 'prose__list prose__list--ranked')}
        ${list(t.check, x.check)}
        ${x.stop?.length ? `<div class="stop-box"><h2>${t.stop}</h2><ul>${x.stop.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></div>` : ''}
        ${list(t.fix, x.fix)}
        <p class="prose__note">${esc(t.reviewed)}</p>
        ${correctionNote(lang, x.h1)}
      </article>
      ${visitCard(x.short, lang)}
    </div>
    ${pageFaq(x.faq, lang)}
    ${relatedCards(x.services, lang)}
    <section class="related" aria-labelledby="more-problems-title">
        <h2 class="related__title" id="more-problems-title">${t.section}</h2>
        ${problemFinder(lang, { cls: 'symptoms--compact' }).replace(`<li><a class="symptom" href="${path}">`, `<li hidden><a class="symptom" href="${path}">`)}
      </section>`;
  const alternates = pair(path);
  return {
    path,
    file: `${path.slice(1)}index.html`,
    html: layout({ path, lang, alternates, title: x.title, description: x.description, ogImage, ogType: 'article', graph, body, preloadImage: x.image?.src }),
    lastmod: x.updated,
    alternates,
    images: x.image ? [x.image.src] : [],
  };
}

// ── Page builders ───────────────────────────────────────────────────────────
const relatedCards = (slugs, lang) => {
  const t = L(lang);
  const items = slugs.map((s) => servicePages.find((p) => p.slug === s)).filter(Boolean).map((p) => svc(p, lang));
  return items.length
    ? `<section class="related" aria-labelledby="related-title">
        <h2 class="related__title" id="related-title">${t.relatedServices}</h2>
        <div class="related__grid">${items
          .map((p) => `<a class="link-card related__card" href="${prefix(lang)}/services/${p.slug}/"><span class="link-card__k">${t.service}</span><span class="link-card__t">${esc(p.short)}</span><span class="link-card__arrow" aria-hidden="true">→</span></a>`)
          .join('')}</div>
      </section>`
    : '';
};
const guideCards = (slugs, lang, title = L(lang).guides) => {
  const t = L(lang);
  const items = slugs.map((s) => guides.find((g) => g.slug === s)).filter(Boolean).map((g) => gde(g, lang));
  return items.length
    ? `<section class="related" aria-labelledby="guides-title">
        <h2 class="related__title" id="guides-title">${title}</h2>
        <div class="related__grid">${items
          .map((g) => `<a class="link-card related__card" href="${prefix(lang)}/car-care/${g.slug}/"><span class="link-card__k">${t.guide}</span><span class="link-card__t">${esc(g.short)}</span><span class="link-card__arrow" aria-hidden="true">→</span></a>`)
          .join('')}</div>
      </section>`
    : '';
};

const toolCards = (lang, slugs = tools.map((x) => x.slug)) => {
  const gu = lang === 'gu';
  return `<section class="related" aria-labelledby="tools-title">
        <h2 class="related__title" id="tools-title">${gu ? 'મફત કાર ટૂલ્સ' : 'Free car tools'}</h2>
        <div class="related__grid">${tools
          .filter((x) => slugs.includes(x.slug))
          .map((x) => `<a class="link-card related__card" href="${prefix(lang)}/tools/${x.slug}/"><span class="link-card__k">${gu ? 'ટૂલ' : 'Tool'}</span><span class="link-card__t">${esc(x[lang].short)}</span><span class="link-card__arrow" aria-hidden="true">→</span></a>`)
          .join('')}</div>
      </section>`;
};
const pageFaq = (items, lang) => `<section class="faq faq--page" aria-labelledby="page-faq-title">
        <h2 class="related__title" id="page-faq-title">${L(lang).questions}</h2>
        <div class="faq__list">${items
          .map((f) => `<details class="faq__item"><summary><h3 class="faq__q">${esc(f.q)}</h3><i class="faq__icon" aria-hidden="true"></i></summary><p class="faq__a">${esc(f.a)}</p></details>`)
          .join('')}</div>
      </section>`;

function servicePage(en, lang) {
  const p = svc(en, lang);
  const t = L(lang);
  const path = `${prefix(lang)}/services/${p.slug}/`;
  const trail = [[t.home, `${prefix(lang)}/`], [p.short, path]];
  const topic = lang === 'gu' ? p.short : p.serviceType.toLowerCase();
  const graph = [
    S.webPage({ path, name: p.title, description: p.description, lang: lang === 'gu' ? 'gu-IN' : 'en-IN', image: p.image.src, breadcrumb: true, extra: { mainEntity: { '@id': S.abs(`/services/${p.slug}/#service`) } } }),
    S.breadcrumbList(path, trail),
    S.serviceEntity(en.id, { name: en.h1, description: en.description, serviceType: en.serviceType }),
    S.businessEntity(),
    S.faqPage(path, p.faq),
  ];
  const body = `    ${crumbs(trail)}
    <header class="page-hero">
      <div class="page-hero__text">
        <p class="kicker">${esc(p.kicker)}</p>
        <h1 class="page-hero__title">${esc(p.h1)}</h1>
        <p class="lead">${esc(p.lead)}</p>
        ${ctaButtons(topic, lang)}
      </div>
      ${heroPhoto(p.image, p.image.caption, lang)}
    </header>
    <div class="page-body">
      <article class="prose">
        ${p.body.map(block).join('\n        ')}
        <p class="prose__brands"><b>${t.carsWeWorkOn}</b> ${t.brands} ${t.carsTail}</p>
      </article>
      ${visitCard(topic, lang)}
    </div>
    ${brandStrip(lang)}
    ${pageFaq(p.faq, lang)}
    ${relatedCards(p.related, lang)}
    ${guideCards(p.guides, lang)}
    ${{ tyres: toolCards(lang, ['tyre-age-checker', 'tyre-size-calculator']), 'oil-change': toolCards(lang, ['service-reminder']) }[p.slug] || ''}`;
  const alternates = pair(path);
  return {
    path,
    file: `${path.slice(1)}index.html`,
    html: layout({ path, lang, alternates, title: p.title, description: p.description, ogImage: p.og, graph, body, preloadImage: p.image.src }),
    lastmod: p.updated,
    alternates,
    images: [p.image.src],
  };
}

function guidePage(en, lang) {
  const g = gde(en, lang);
  const t = L(lang);
  const path = `${prefix(lang)}/car-care/${g.slug}/`;
  const trail = [[t.home, `${prefix(lang)}/`], [t.carCare, `${prefix(lang)}/car-care/`], [g.short, path]];
  const graph = [
    S.webPage({ path, name: g.title, description: g.description, lang: lang === 'gu' ? 'gu-IN' : 'en-IN', image: g.image.src, breadcrumb: true }),
    S.breadcrumbList(path, trail),
    S.article(en, { path, lang: lang === 'gu' ? 'gu-IN' : 'en-IN', headline: g.h1, description: g.description }),
    S.businessEntity(),
  ];
  const date = new Date(g.updated).toLocaleDateString(lang === 'gu' ? 'gu-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  const body = `    ${crumbs(trail)}
    <header class="page-hero page-hero--guide">
      <div class="page-hero__text">
        <p class="kicker">${t.guideKicker}</p>
        <h1 class="page-hero__title">${esc(g.h1)}</h1>
        <p class="lead">${esc(g.lead)}</p>
        <p class="page-hero__meta">${t.byline} <time datetime="${g.updated}">${date}</time></p>
        <div class="btn-row">${g.printable ? `<button class="btn btn--ghost btn--small" type="button" data-print>${t.print}</button>` : ''}${shareButton(lang, g.h1, path)}</div>
      </div>
      ${heroPhoto(g.image, null, lang)}
    </header>
    <div class="page-body">
      <article class="prose">
        ${g.body.map(block).join('\n        ')}
        ${correctionNote(lang, g.h1)}
      </article>
      ${visitCard(t.myCar, lang)}
    </div>
    ${relatedCards(g.services, lang)}
    ${guideCards(guides.filter((x) => x.slug !== g.slug).map((x) => x.slug), lang, t.moreGuides)}`;
  const alternates = pair(path);
  return {
    path,
    file: `${path.slice(1)}index.html`,
    html: layout({ path, lang, alternates, title: g.title, description: g.description, ogImage: g.og, ogType: 'article', graph, body, preloadImage: g.image.src }),
    lastmod: g.updated,
    alternates,
    images: [g.image.src],
  };
}

function careHub(lang) {
  const gu = lang === 'gu';
  const t = L(lang);
  const path = `${prefix(lang)}/car-care/`;
  const title = gu ? hubGu.title : 'Car Problems Solved & Car-Care Guides | Bajrang Motors, Rajula';
  const description = gu ? hubGu.description : 'Car shaking, pulling, not starting, overheating or a warning light on? Short, straight answers and car-care guides from Bajrang Motors, Rajula.';
  const lead = gu
    ? hubGu.lead(business.legacy.years)
    : `Straight answers from a workshop that has looked after cars in Rajula for more than ${business.legacy.years} years: what the symptom means, what you can check yourself, and when a car needs a mechanic.`;
  const trail = [[t.home, `${prefix(lang)}/`], [t.carCare, path]];
  const items = guides.map((g) => gde(g, lang));
  const graph = [
    S.webPage({ path, name: title, description, lang: gu ? 'gu-IN' : 'en-IN', type: 'CollectionPage', breadcrumb: true, image: '/media/inspection-pit.webp',
      extra: { hasPart: [...problems, ...guides].map((g) => ({ '@id': S.abs(`${path}${g.slug}/#article`) })) } }),
    S.breadcrumbList(path, trail),
    S.businessEntity(),
  ];
  const body = `    ${crumbs(trail)}
    <header class="page-hero page-hero--hub">
      <div class="page-hero__text">
        <p class="kicker">${gu ? hubGu.kicker : 'Car care · Bajrang Motors, Rajula'}</p>
        <h1 class="page-hero__title">${gu ? hubGu.h1 : 'Car problems, solved simply'}</h1>
        <p class="lead">${esc(lead)}</p>
      </div>
    </header>
    <section class="finder" aria-labelledby="finder-title">
      <h2 class="related__title" id="finder-title">${problemLabels[lang].section}</h2>
      <p class="finder__lead">${esc(problemLabels[lang].sectionLead)}</p>
      ${problemFinder(lang)}
    </section>
    <h2 class="related__title guide-grid__title">${t.guides}</h2>
    <div class="guide-grid">
      ${items
        .map(
          (g) => `<article class="care-card guide-card">
        <img src="${g.image.src}" alt="${esc(g.image.alt)}" width="${g.image.w}" height="${g.image.h}" loading="lazy" decoding="async" />
        <h2 class="svc-card__title"><a class="svc-card__link" href="${path}${g.slug}/">${esc(g.h1)}</a></h2>
        <p class="care-card__body">${esc(g.description)}</p>
      </article>`,
        )
        .join('\n      ')}
    </div>
    ${toolCards(lang)}
    ${brandLinks(lang)}
    ${relatedCards(['wheel-alignment', 'wheel-balancing', 'tyres', 'car-repair', 'oil-change'], lang)}`;
  const alternates = pair(path);
  return { path, file: `${path.slice(1)}index.html`, html: layout({ path, lang, alternates, title, description, ogImage: '/og/car-repair.jpg', graph, body }), lastmod: newest(...guides.map((g) => g.updated), ...problems.map((x) => x.updated)), alternates, images: guides.map((g) => g.image.src) };
}


// ── Free car tools ──────────────────────────────────────────────────────────
const field = (name, label, attrs = '', hint = '') =>
  `<label class="tool__field"><span class="tool__label">${esc(label)}</span><input name="${name}" ${attrs} />${hint ? `<small class="tool__hint">${esc(hint)}</small>` : ''}</label>`;

function toolForm(slug, f) {
  const inner = {
    'tyre-age-checker': () => field('code', f.code, 'inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" required placeholder="2321"', f.hint),
    'tyre-size-calculator': () =>
      field('size', f.size, 'autocomplete="off" required placeholder="185/65 R15 88H" autocapitalize="characters"', f.hint) +
      field('compare', f.compare, 'autocomplete="off" placeholder="195/55 R16" autocapitalize="characters"', f.compareHint),
    'service-reminder': () =>
      `<div class="tool__grid">${field('lastDate', f.lastDate, 'type="date" required')}${field('lastKm', f.lastKm, 'type="number" inputmode="numeric" min="0" step="1" required placeholder="42000"')}${field('nowKm', f.nowKm, 'type="number" inputmode="numeric" min="0" step="1" placeholder="47500"')}${field('perMonth', f.perMonth, 'type="number" inputmode="numeric" min="0" step="50" value="1000"')}${field('intervalKm', f.intervalKm, 'type="number" inputmode="numeric" min="1000" step="500" value="10000" required')}${field('intervalMonths', f.intervalMonths, 'type="number" inputmode="numeric" min="1" max="36" value="12" required')}</div>
        <p class="tool__hint">${esc(f.hint)}</p>
        <label class="tool__check"><input type="checkbox" name="remember" /> <span>${esc(f.remember)}</span></label>`,
  }[slug]();
  return `<form class="tool" data-tool="${slug}" novalidate>
        ${inner}
        <button class="btn btn--primary" type="submit">${esc(f.submit)}</button>
        <div class="tool__result" data-tool-result aria-live="polite"></div>
        <noscript><p class="tool__hint">JavaScript is needed for this tool. The guide below explains how to work it out yourself.</p></noscript>
      </form>`;
}

function toolPage(x, lang) {
  const gu = lang === 'gu';
  const d = x[lang];
  const t = L(lang);
  const hub = toolsHub[lang];
  const path = `${prefix(lang)}/tools/${x.slug}/`;
  const trail = [[t.home, `${prefix(lang)}/`], [hub.short, `${prefix(lang)}/tools/`], [d.short, path]];
  const graph = [
    S.webPage({ path, name: d.title, description: d.description, lang: gu ? 'gu-IN' : 'en-IN', breadcrumb: true,
      extra: { mainEntity: { '@type': 'WebApplication', name: d.h1, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any (web browser)', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' }, provider: { '@id': S.BUSINESS_ID } } } }),
    S.breadcrumbList(path, trail),
    S.businessEntity(),
    S.faqPage(path, d.faq),
  ];
  const others = tools.filter((o) => o.slug !== x.slug);
  const body = `    ${crumbs(trail)}
    <header class="page-hero page-hero--hub">
      <div class="page-hero__text">
        <p class="kicker">${esc(hub.kicker)}</p>
        <h1 class="page-hero__title">${esc(d.h1)}</h1>
        <p class="lead">${esc(d.lead)}</p>
      </div>
    </header>
    <div class="page-body">
      <article class="prose">
        ${toolForm(x.slug, d.form)}
        ${d.body.map(block).join('\n        ')}
        <div class="btn-row">${shareButton(lang, d.h1, path)}</div>
      </article>
      ${visitCard(gu ? d.short : d.short.toLowerCase(), lang)}
    </div>
    ${pageFaq(d.faq, lang)}
    <section class="related" aria-labelledby="more-tools-title">
      <h2 class="related__title" id="more-tools-title">${gu ? 'બીજા મફત ટૂલ્સ' : 'More free tools'}</h2>
      <div class="related__grid">${others
        .map((o) => `<a class="link-card related__card" href="${prefix(lang)}/tools/${o.slug}/"><span class="link-card__k">${gu ? 'ટૂલ' : 'Tool'}</span><span class="link-card__t">${esc(o[lang].short)}</span><span class="link-card__arrow" aria-hidden="true">→</span></a>`)
        .join('')}</div>
    </section>
    ${relatedCards(x.related, lang)}`;
  const alternates = pair(path);
  return { path, file: `${path.slice(1)}index.html`, html: layout({ path, lang, alternates, title: d.title, description: d.description, ogImage: x.og, graph, body, script: '/src/tools.js' }), lastmod: toolsPublished, alternates };
}

function toolsHubPage(lang) {
  const gu = lang === 'gu';
  const h = toolsHub[lang];
  const t = L(lang);
  const path = `${prefix(lang)}/tools/`;
  const trail = [[t.home, `${prefix(lang)}/`], [h.short, path]];
  const graph = [
    S.webPage({ path, name: h.title, description: h.description, lang: gu ? 'gu-IN' : 'en-IN', type: 'CollectionPage', breadcrumb: true }),
    S.breadcrumbList(path, trail),
    S.businessEntity(),
  ];
  const body = `    ${crumbs(trail)}
    <header class="page-hero page-hero--hub">
      <div class="page-hero__text">
        <p class="kicker">${esc(h.kicker)}</p>
        <h1 class="page-hero__title">${esc(h.h1)}</h1>
        <p class="lead">${esc(h.lead)}</p>
      </div>
    </header>
    <div class="guide-grid tool-grid">
      ${tools
        .map((x) => `<article class="care-card guide-card tool-card">
        <h2 class="svc-card__title"><a class="svc-card__link" href="${path}${x.slug}/">${esc(x[lang].h1)}</a></h2>
        <p class="care-card__body">${esc(x[lang].card)}</p>
        <span class="tool-card__go" aria-hidden="true">${esc(h.open)} →</span>
      </article>`)
        .join('\n      ')}
    </div>
    ${guideCards(guides.map((g) => g.slug), lang)}`;
  const alternates = pair(path);
  return { path, file: `${path.slice(1)}index.html`, html: layout({ path, lang, alternates, title: h.title, description: h.description, ogImage: '/og/tool-tyre-age-checker.jpg', graph, body }), lastmod: toolsPublished, alternates };
}


// ── Care tips by car brand ──────────────────────────────────────────────────
const brandLinks = (lang, skip) => {
  const b = brandLabels[lang];
  return `<section class="related" aria-labelledby="brands-title">
        <h2 class="related__title" id="brands-title">${skip ? b.other : b.short}</h2>
        <div class="related__grid">${brands
          .filter((x) => x.slug !== skip)
          .map((x) => `<a class="link-card related__card" href="${prefix(lang)}/cars/${x.slug}/"><span class="link-card__k">${b.kicker}</span><span class="link-card__t">${esc(x[lang].short)}</span><span class="link-card__arrow" aria-hidden="true">→</span></a>`)
          .join('')}</div>
      </section>`;
};
const makeIcon = (name) => carMakes.find((m) => m.name === name || (name === 'Maruti Suzuki' && m.name.startsWith('Maruti')))?.path;

function brandPage(x, lang) {
  const gu = lang === 'gu';
  const d = x[lang];
  const b = brandLabels[lang];
  const t = L(lang);
  const path = `${prefix(lang)}/cars/${x.slug}/`;
  const trail = [[t.home, `${prefix(lang)}/`], [b.short, `${prefix(lang)}/cars/`], [d.short, path]];
  const art = { slug: x.slug, h1: d.h1, description: d.description, published: brandsPublished, updated: brandsPublished, og: '/og/car-repair.jpg', image: { src: '/media/inspection-pit.webp' } };
  const graph = [
    S.webPage({ path, name: d.title, description: d.description, lang: gu ? 'gu-IN' : 'en-IN', breadcrumb: true, image: '/media/inspection-pit.webp', extra: { about: { '@type': 'Brand', name: x.make } } }),
    S.breadcrumbList(path, trail),
    S.article(art, { path, lang: gu ? 'gu-IN' : 'en-IN', headline: d.h1, description: d.description }),
    S.businessEntity(),
    S.faqPage(path, d.faq),
  ];
  const icon = makeIcon(x.make);
  const date = new Date(brandsPublished).toLocaleDateString(gu ? 'gu-IN' : 'en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  const body = `    ${crumbs(trail)}
    <header class="page-hero page-hero--hub">
      <div class="page-hero__text">
        <p class="kicker">${esc(b.kicker)} · ${esc(x.make)}</p>
        <h1 class="page-hero__title">${icon ? `<svg class="brand-page__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${icon}"/></svg>` : ''}${esc(d.h1)}</h1>
        <div class="answer"><p class="answer__label">${esc(b.inShort)}</p><p class="answer__text">${esc(d.answer)}</p></div>
        <p class="page-hero__meta">${t.byline} <time datetime="${brandsPublished}">${date}</time></p>
        <div class="btn-row">${shareButton(lang, d.h1, path)}</div>
      </div>
    </header>
    <div class="page-body">
      <article class="prose">
        <p><b>${esc(b.models)}:</b> ${esc(x.models)}</p>
        <h2>${esc(b.checks)}</h2>
        <ul class="prose__list prose__list--ranked">${d.checks.map((c) => `<li><b>${esc(c.t)}.</b> ${esc(c.d)}</li>`).join('')}</ul>
        ${x.workshop ? `<div class="answer"><p class="answer__label">${esc(b.workshop)}</p><p class="answer__text">${esc(x.workshop[lang])}</p></div>` : ''}
        <h2>${esc(b.mileage)}</h2>
        <ul class="prose__list">${d.mileage.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>
        <h2>${esc(b.recallTitle)}</h2>
        <p>${esc(b.recall)}</p>
        <p class="prose__note">${esc(b.note)}</p>
        ${correctionNote(lang, d.h1)}
      </article>
      ${visitCard(gu ? d.short : `my ${x.make}`, lang)}
    </div>
    ${pageFaq(d.faq, lang)}
    ${relatedCards(x.related, lang)}
    ${brandLinks(lang, x.slug)}`;
  const alternates = pair(path);
  return { path, file: `${path.slice(1)}index.html`, html: layout({ path, lang, alternates, title: d.title, description: d.description, ogImage: '/og/car-repair.jpg', ogType: 'article', graph, body }), lastmod: brandsPublished, alternates };
}

function brandsHubPage(lang) {
  const gu = lang === 'gu';
  const b = brandLabels[lang];
  const t = L(lang);
  const path = `${prefix(lang)}/cars/`;
  const trail = [[t.home, `${prefix(lang)}/`], [b.short, path]];
  const graph = [
    S.webPage({ path, name: b.hubTitle, description: b.hubDescription, lang: gu ? 'gu-IN' : 'en-IN', type: 'CollectionPage', breadcrumb: true,
      extra: { hasPart: brands.map((x) => ({ '@id': S.abs(`${path}${x.slug}/#article`) })) } }),
    S.breadcrumbList(path, trail),
    S.businessEntity(),
  ];
  const body = `    ${crumbs(trail)}
    <header class="page-hero page-hero--hub">
      <div class="page-hero__text">
        <p class="kicker">${esc(b.hubKicker)}</p>
        <h1 class="page-hero__title">${esc(b.hubH1)}</h1>
        <p class="lead">${esc(b.hubLead)}</p>
      </div>
    </header>
    <div class="guide-grid tool-grid">
      ${brands
        .map((x) => {
          const icon = makeIcon(x.make);
          return `<article class="care-card guide-card tool-card">
        ${icon ? `<svg class="brand-card__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${icon}"/></svg>` : ''}
        <h2 class="svc-card__title"><a class="svc-card__link" href="${path}${x.slug}/">${esc(x[lang].short)}</a></h2>
        <p class="care-card__body">${esc(x.models)}</p>
      </article>`;
        })
        .join('\n      ')}
    </div>
    <p class="prose__note brands-note">${esc(b.note)}</p>
    ${toolCards(lang)}`;
  const alternates = pair(path);
  return { path, file: `${path.slice(1)}index.html`, html: layout({ path, lang, alternates, title: b.hubTitle, description: b.hubDescription, ogImage: '/og/car-repair.jpg', graph, body }), lastmod: brandsPublished, alternates };
}

function notFound() {
  const body = `    <header class="page-hero page-hero--hub">
      <div class="page-hero__text">
        <p class="kicker">404 · Page not found</p>
        <h1 class="page-hero__title">This road doesn’t go anywhere.</h1>
        <p class="lead">The page you were looking for isn’t here. Try one of these instead, or call the workshop on <a href="tel:{{phone.tel}}">{{phone.display}}</a>.</p>
        <p class="lead" lang="gu">આ પેજ મળ્યું નથી. <a href="/gu/">ગુજરાતી હોમ પેજ</a> પર જાઓ અથવા ફોન કરો.</p>
        <div class="btn-row"><a class="btn btn--primary" href="/">Bajrang Motors home</a><a class="btn btn--ghost" href="/car-care/">Car-care guides</a></div>
      </div>
    </header>
    ${relatedCards(['wheel-alignment', 'wheel-balancing', 'tyres', 'car-repair', 'oil-change'], 'en')}`;
  return { path: '/404.html', file: '404.html', html: layout({ path: '/404.html', title: 'Page not found | Bajrang Motors, Rajula', description: 'This page could not be found. Visit the Bajrang Motors home page or call the workshop in Rajula.', ogImage: '/og-image.jpg', graph: [S.businessEntity()], body, noindex: true }), noindex: true };
}

// ── Entry point ─────────────────────────────────────────────────────────────
export const GENERATED_DIRS = ['gu', 'services', 'car-care', 'tools', 'cars'];

export function generateSite(root) {
  const indexHtml = readFileSync(join(root, 'index.html'), 'utf8');
  brandLink = indexHtml.match(/<a class="nav__brand brand" href="#top">[\s\S]*?<\/a>/)[0].replace('href="#top"', 'href="/" aria-label="Bajrang Motors, Rajula: home"');
  markSvg = indexHtml.match(/<svg class="mark" [\s\S]*?<\/svg>/)[0];

  for (const dir of GENERATED_DIRS) rmSync(join(root, dir), { recursive: true, force: true });

  const homeDate = newest(gitDate(['index.html', 'src/data', 'src/i18n', 'src/styles']), servicePages[0].updated);
  const pages = [
    { path: '/', file: 'index.html', lastmod: homeDate, alternates: { en: '/', gu: '/gu/' }, images: ['/media/garage-front.webp', '/media/garage-forecourt.webp', '/media/alignment-rig.webp', '/media/tyre-bay.webp', '/media/machine-line.webp', '/media/engine-bay.webp', '/media/inspection-pit.webp', '/media/roadside-sign.webp'], video: true },
    { path: '/gu/', file: 'gu/index.html', html: gujaratiHome(indexHtml), lastmod: homeDate, alternates: { en: '/', gu: '/gu/' }, images: ['/media/garage-front.webp'] },
    ...['en', 'gu'].flatMap((lang) => [
      ...servicePages.map((p) => servicePage(p, lang)),
      careHub(lang),
      ...guides.map((g) => guidePage(g, lang)),
      ...problems.map((x) => problemPage(x, lang)),
      toolsHubPage(lang),
      ...tools.map((x) => toolPage(x, lang)),
      brandsHubPage(lang),
      ...brands.map((x) => brandPage(x, lang)),
    ]),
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
        `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${p.alternates.en}"/>`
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

// /llms.txt: a plain map of the site for AI tools that read it (optional; Google ignores it).
export function llmsTxt(pages) {
  const b = business;
  const pick = (h, re) => (h.match(re) || [])[1]?.replace(/&amp;/g, '&').replace(/&quot;/g, '"');
  const group = (prefix) =>
    pages
      .filter((p) => p.html && !p.noindex && p.path.startsWith(prefix) && p.path !== prefix)
      .map((p) => `- [${pick(p.html, /<meta property="og:title" content="([^"]*)"/)}](${SITE_URL}${p.path}): ${pick(p.html, /<meta name="description" content="([^"]*)"/)}`)
      .join('\n');
  return `# ${b.name} (${b.nameGujarati}), Rajula

> Independent multi-brand car repair workshop in Rajula, Amreli district, Gujarat, India, serving the area for ${b.legacy.years}+ years: computerised 3D wheel alignment, wheel balancing, tyre changing and puncture repair, oil and filter change, and general car repair and service. Not an authorised dealer of any brand.

- Address: ${b.address.street}, ${b.address.landmark}, ${b.address.city} ${b.address.pin}, ${b.address.state}, India
- Phone: ${b.phone.display} (also ${b.phoneAlt.display})
- Email: ${b.email}
- Hours: Monday to Saturday 08:00–20:00; Sunday half day (call first)
- Map: ${b.links.maps}
- Languages: Gujarati, Hindi, English. The site is in English and Gujarati (/gu/).

## Services
${group('/services/')}

## Car problems and car-care guides
${group('/car-care/')}

## Care tips by car brand
${group('/cars/')}

## Free car tools
${group('/tools/')}
`;
}
