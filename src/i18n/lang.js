import { page, ui, title as guTitle } from './gu.js';

// ─────────────────────────────────────────────────────────────────────────────
// LANGUAGE SWITCH — English (default) / ગુજરાતી, entirely in the browser.
//
//   data-i18n="key"   element whose HTML is swapped with page[key]. Headings
//                     already split into lines by the reveal animation keep
//                     their line spans; each line is swapped in place.
//   setText(el, en)   for text set from JavaScript: remembers the English and
//                     shows the translation from `ui` while Gujarati is on.
//
// Nothing is stored: every visit starts in English. Listeners can react to the
// 'langchange' event on document (detail.lang is 'en' or 'gu').
// ─────────────────────────────────────────────────────────────────────────────

// The Gujarati home page (/gu/) is prerendered in Gujarati; everything else starts in English.
const prerendered = document.documentElement.dataset.pageLang === 'gu';
let lang = prerendered ? 'gu' : 'en';
const english = new Map(); // element → its English HTML, captured on first switch
const enTitle = document.title;

export const getLang = () => lang;
export const tr = (en) => (lang === 'gu' && ui[en]) || en;

export function setText(el, en) {
  el.dataset.i18nText = en;
  el.textContent = tr(en);
}

const lineSpans = (el) => el.querySelectorAll(':scope > .split-line > span');

function read(el) {
  const lines = lineSpans(el);
  return lines.length ? [...lines].map((s) => s.innerHTML).join('<br/>') : el.innerHTML;
}

function write(el, html) {
  const lines = lineSpans(el);
  if (!lines.length) {
    el.innerHTML = html;
    return;
  }
  const parts = html.split(/<br\s*\/?>/i);
  lines.forEach((span, i) => { span.innerHTML = (parts[i] ?? '').trim(); });
}

// SVG text on a circle: English is stretched to the circle with textLength,
// but that spaces out every character and tears Gujarati vowel signs off
// their letters. In Gujarati, drop textLength and size the font to fit.
function fitRingText() {
  document.querySelectorAll('textPath[data-i18n]').forEach((tp) => {
    const text = tp.closest('text');
    if (!tp.dataset.len) tp.dataset.len = tp.getAttribute('textLength') || '';
    text.style.fontSize = '';
    if (lang !== 'gu' || !tp.dataset.len) {
      if (tp.dataset.len) tp.setAttribute('textLength', tp.dataset.len);
      return;
    }
    tp.removeAttribute('textLength');
    const want = Number(tp.dataset.len);
    const have = tp.getComputedTextLength();
    const size = parseFloat(getComputedStyle(text).fontSize);
    if (have > 0) text.style.fontSize = `${(size * want / have * 0.97).toFixed(2)}px`;
  });
}

export function setLang(next) {
  if (next === lang) return;
  // The prerendered Gujarati page has no English text in it: load the English page instead.
  if (prerendered) {
    location.assign(`/${location.hash}`);
    return;
  }
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    if (!english.has(el)) english.set(el, read(el));
    const html = next === 'gu' ? page[el.dataset.i18n] : english.get(el);
    if (html === undefined) return console.warn(`No Gujarati text for "${el.dataset.i18n}"`);
    write(el, html);
  });
  lang = next;
  fitRingText();
  // The Gujarati font loads on first switch; measure again once it is in.
  if (lang === 'gu' && document.fonts) document.fonts.load("800 14px 'Anek Gujarati'", 'ગુ').then(fitRingText, () => {});
  document.querySelectorAll('[data-i18n-text]').forEach((el) => { el.textContent = tr(el.dataset.i18nText); });

  const root = document.documentElement;
  root.lang = lang === 'gu' ? 'gu' : 'en';
  root.classList.toggle('is-gu', lang === 'gu');
  document.title = lang === 'gu' ? guTitle : enTitle;
  // Keep the address bar on the matching language URL, so a shared or reloaded link opens the same language.
  if (location.pathname === '/' || location.pathname === '/gu/') history.replaceState(history.state, '', `${lang === 'gu' ? '/gu/' : '/'}${location.search}${location.hash}`);
  // Links to the service pages and guides follow the language (/services/… ↔ /gu/services/…).
  document.querySelectorAll(['services', 'car-care', 'cars', 'tools'].flatMap((d) => [`a[href^="/${d}/"]`, `a[href^="/gu/${d}/"]`]).join(', ')).forEach((a) => {
    const href = a.getAttribute('href').replace(/^\/gu(?=\/)/, '');
    a.setAttribute('href', lang === 'gu' ? `/gu${href}` : href);
  });
  document.querySelectorAll('[data-lang-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(lang === 'gu'));
    btn.setAttribute('aria-label', lang === 'gu' ? 'EN ગુજરાતી: switch to English' : 'EN ગુજરાતી: ગુજરાતીમાં જુઓ (switch to Gujarati)');
  });
  document.dispatchEvent(new CustomEvent('langchange', { detail: { lang } }));
}

export function initLang() {
  if (prerendered) fitRingText();
  const toggles = [...document.querySelectorAll('[data-lang-toggle]')];
  // Point the switch out to first-time visitors: a pulse and shine on the
  // pill, and a short-lived bubble under it. Clicking ends it for this visit.
  const hintOff = () => toggles.forEach((b) => b.classList.remove('is-hint', 'is-hint-bubble'));
  toggles.forEach((btn) => {
    btn.classList.add('is-hint');
    btn.addEventListener('click', () => { hintOff(); setLang(lang === 'en' ? 'gu' : 'en'); });
  });
  setTimeout(() => toggles.forEach((b) => b.classList.contains('is-hint') && b.classList.add('is-hint-bubble')), 2400);
  setTimeout(() => toggles.forEach((b) => b.classList.remove('is-hint-bubble')), 11000);
}
