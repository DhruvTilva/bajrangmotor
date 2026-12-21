// Free car tools (tyre age, tyre size, service reminder). Everything runs here in
// the browser: nothing typed is sent anywhere. Labels follow <html lang>.
const gu = document.documentElement.lang === 'gu';
const T = gu
  ? {
      badCode: 'કોડ બરાબર નથી. 4 આંકડા લખો: પહેલા બે અઠવાડિયું (01–53), છેલ્લા બે વર્ષ. જેમ કે 2321.',
      future: 'આ તારીખ ભવિષ્યની છે. ટાયર પરનો કોડ ફરી ચેક કરો.',
      made: 'બન્યું', age: 'ઉંમર', years: 'વર્ષ', months: 'મહિના', yearsShort: (y, m) => `${y} વર્ષ ${m} મહિના`,
      ok: 'ઉંમર બરાબર છે. ગ્રીપ અને રબર સારા હોય તો ચલાવી શકાય.',
      check: 'દર વર્ષે ટાયર ચેક કરાવો: રબરમાં તિરાડ, ફૂલેલો ભાગ અને ગ્રીપ.',
      replace: 'ટાયર જૂનું છે. ગ્રીપ સારી દેખાય તો પણ ચેક કરાવો અને બદલવાનું વિચારો.',
      badSize: 'સાઈઝ સમજાઈ નહીં. આ રીતે લખો: 185/65 R15 અથવા 185/65 R15 88H.',
      width: 'પહોળાઈ', sidewall: 'સાઈડવોલની ઊંચાઈ', rim: 'રીમ', diameter: 'કુલ વ્યાસ', circ: 'એક ચક્કરનું અંતર', revs: 'દર કિમી ચક્કર',
      load: 'લોડ ઈન્ડેક્સ', loadKg: (n, kg) => `${n} = એક ટાયર પર ${kg} કિલો સુધી`, speed: 'સ્પીડ રેટીંગ', speedKm: (c, k) => `${c} = ${k} કિમી/કલાક સુધી`,
      compareTitle: 'સરખામણી', bigger: 'મોટી', smaller: 'નાની', diff: (p, w) => `નવી સાઈઝ ${p}% ${w} છે.`,
      speedo: (v) => `મીટર 100 બતાવે ત્યારે સાચી સ્પીડ લગભગ ${v} કિમી/કલાક.`,
      within: 'ફરક 3%ની અંદર છે: સામાન્ય રીતે ચાલે, પણ ગાડીની કંપનીની સાઈઝ ચેક કરો.',
      over: 'ફરક 3%થી વધુ છે: સ્પીડોમીટર અને ABS પર અસર થઈ શકે. ફીટ કરાવતા પહેલા અમને પૂછો.',
      needDate: 'છેલ્લી સર્વિસની તારીખ અને કિમી લખો.',
      next: 'આગલી સર્વિસ', atKm: (km) => `${km} કિમી પર`, byDate: (d) => `અથવા ${d} સુધીમાં`, first: 'જે પહેલું આવે.',
      dueLabel: 'અંદાજિત તારીખ', leftLabel: 'બાકી સમય', kmLabel: 'બાકી કિમી', left: (n) => `${n} દિવસ બાકી`, kmLeft: (n) => `${n} કિમી બાકી`,
      overdue: 'સર્વિસ બાકી છે. જલ્દી કરાવો.', soon: 'સર્વિસ જલ્દી આવે છે.',
      ics: 'કેલેન્ડરમાં ઉમેરો', book: 'WhatsApp પર સમય નક્કી કરો',
      icsTitle: 'કાર સર્વિસ: બજરંગ મોટર્સ, રાજુલા', waText: (d, km) => `નમસ્તે, મારે કાર સર્વિસ કરાવવી છે (આગલી સર્વિસ ${km} કિમી / ${d}).`,
    }
  : {
      badCode: 'That code doesn’t look right. Type 4 digits: the first two are the week (01–53), the last two the year. For example 2321.',
      future: 'That date is in the future. Check the code on the tyre again.',
      made: 'Made', age: 'Age', years: 'years', months: 'months', yearsShort: (y, m) => `${y} years ${m} months`,
      ok: 'Age is fine. Keep using it while the tread and rubber are good.',
      check: 'Have the tyre checked every year: cracks, bulges and tread depth.',
      replace: 'This tyre is old. Even if the tread looks fine, have it checked and plan to replace it.',
      badSize: 'Couldn’t read that size. Type it like 185/65 R15 or 185/65 R15 88H.',
      width: 'Width', sidewall: 'Sidewall height', rim: 'Rim', diameter: 'Overall diameter', circ: 'Distance per turn', revs: 'Turns per km',
      load: 'Load index', loadKg: (n, kg) => `${n} = up to ${kg} kg per tyre`, speed: 'Speed rating', speedKm: (c, k) => `${c} = up to ${k} km/h`,
      compareTitle: 'Comparison', bigger: 'bigger', smaller: 'smaller', diff: (p, w) => `The new size is ${p}% ${w} in diameter.`,
      speedo: (v) => `When the speedometer shows 100, you are really doing about ${v} km/h.`,
      within: 'Within 3%: usually fine, but check your car maker’s approved sizes.',
      over: 'More than 3%: it can affect the speedometer and ABS. Ask us before fitting.',
      needDate: 'Enter the last service date and km.',
      next: 'Next service', atKm: (km) => `at ${km} km`, byDate: (d) => `or by ${d}`, first: 'whichever comes first.',
      dueLabel: 'Expected date', leftLabel: 'Time left', kmLabel: 'Km left', left: (n) => `${n} days left`, kmLeft: (n) => `${n} km left`,
      overdue: 'Your service is overdue. Book it soon.', soon: 'Your service is coming up soon.',
      ics: 'Add to calendar', book: 'Book on WhatsApp',
      icsTitle: 'Car service: Bajrang Motors, Rajula', waText: (d, km) => `Hello, I would like to book a car service (next service ${km} km / ${d}).`,
    };

const locale = gu ? 'gu-IN' : 'en-IN';
const num = (n) => Math.round(n).toLocaleString('en-IN');
const fmtDate = (d) => d.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const row = (k, v) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`;
const DAY = 86400000;

// ── Tyre age (DOT week/year code) ────────────────────────────────────────────
function isoWeekMonday(year, week) {
  const jan4 = new Date(Date.UTC(year, 0, 4));
  const monday = new Date(jan4.getTime() - ((jan4.getUTCDay() + 6) % 7) * DAY);
  return new Date(monday.getTime() + (week - 1) * 7 * DAY);
}
export function tyreAge(code, now = new Date()) {
  const m = String(code).trim().match(/^(\d{2})(\d{2})$/);
  if (!m) return { error: 'badCode' };
  const week = +m[1];
  const year = 2000 + +m[2];
  if (week < 1 || week > 53) return { error: 'badCode' };
  const made = isoWeekMonday(year, week);
  if (made > now) return { error: 'future' };
  let months = (now.getFullYear() - made.getUTCFullYear()) * 12 + (now.getMonth() - made.getUTCMonth());
  if (now.getDate() < made.getUTCDate()) months -= 1;
  months = Math.max(0, months);
  return { made, years: Math.floor(months / 12), months: months % 12, total: months / 12 };
}

// ── Tyre size ────────────────────────────────────────────────────────────────
const LOAD = [250, 257, 265, 272, 280, 290, 300, 307, 315, 325, 335, 345, 355, 365, 375, 387, 400, 412, 425, 437, 450, 462, 475, 487, 500, 515, 530, 545, 560, 580, 600, 615, 630, 650, 670, 690, 710, 730, 750, 775, 800, 825, 850, 875, 900, 925, 950, 975, 1000, 1030, 1060, 1090, 1120, 1150, 1180, 1215, 1250, 1285, 1320, 1360, 1400, 1450, 1500, 1550, 1600, 1650, 1700]; // index 60…126
const SPEED = { L: 120, M: 130, N: 140, P: 150, Q: 160, R: 170, S: 180, T: 190, U: 200, H: 210, V: 240, W: 270, Y: 300 };
export function parseSize(text) {
  const m = String(text).toUpperCase().replace(/\s+/g, ' ').trim()
    .match(/^(?:P|LT)?\s?(\d{3})\s?[/\s-]\s?(\d{2})\s?(?:Z?R|D|B|-)?\s?(\d{2}(?:\.\d)?)(?:\s?(\d{2,3})(?:\/\d{2,3})?\s?([A-Z])?)?/);
  if (!m) return null;
  const [, w, a, r, li, sr] = m;
  const width = +w, aspect = +a, rim = +r;
  if (width < 125 || width > 355 || aspect < 25 || aspect > 85 || rim < 10 || rim > 24) return null;
  const side = (width * aspect) / 100;
  const dia = rim * 25.4 + 2 * side;
  const circ = Math.PI * dia;
  return {
    width, aspect, rim, side, dia, circ, revs: 1e6 / circ,
    load: li && +li >= 60 && +li <= 126 ? { n: +li, kg: LOAD[+li - 60] } : null,
    speed: sr && SPEED[sr] ? { c: sr, kmh: SPEED[sr] } : null,
  };
}

// ── Service reminder ─────────────────────────────────────────────────────────
export function nextService({ lastDate, lastKm, nowKm, perMonth, intervalKm, intervalMonths }, today = new Date()) {
  const last = new Date(`${lastDate}T00:00:00`);
  if (!lastDate || isNaN(last) || !(lastKm >= 0)) return null;
  const dueKm = lastKm + intervalKm;
  const byTime = new Date(last);
  byTime.setMonth(byTime.getMonth() + intervalMonths);
  let byKm = null;
  if (perMonth > 0) {
    const fromKm = nowKm > 0 ? nowKm : lastKm;
    const fromDate = nowKm > 0 ? today : last;
    byKm = new Date(fromDate.getTime() + ((dueKm - fromKm) / perMonth) * 30.44 * DAY);
  }
  const due = byKm && byKm < byTime ? byKm : byTime;
  const days = Math.ceil((due - today) / DAY);
  const kmLeft = nowKm > 0 ? dueKm - nowKm : null;
  return { dueKm, byTime, due, days, kmLeft, overdue: days < 0 || (kmLeft !== null && kmLeft <= 0) };
}

// ── UI ───────────────────────────────────────────────────────────────────────
const out = (form, html) => {
  const box = form.querySelector('[data-tool-result]');
  box.innerHTML = html;
  box.classList.add('is-shown');
};
const waBase = () => document.querySelector('[data-quickbar] a[href*="wa.me"]')?.href.split('?')[0];

function ageUI(form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const r = tyreAge(form.code.value);
    if (r.error) return out(form, `<p class="tool__error">${esc(T[r.error])}</p>`);
    const level = r.total >= 6 ? 'replace' : r.total >= 5 ? 'check' : 'ok';
    out(form, `<p class="tool__big">${esc(T.yearsShort(r.years, r.months))}</p>
      <dl class="tool__facts">${row(T.made, r.made.toLocaleDateString(locale, { month: 'long', year: 'numeric', timeZone: 'UTC' }))}</dl>
      <p class="tool__verdict tool__verdict--${level}">${esc(T[level])}</p>`);
  });
}

function sizeUI(form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const a = parseSize(form.size.value);
    if (!a) return out(form, `<p class="tool__error">${esc(T.badSize)}</p>`);
    const facts = [
      row(T.width, `${a.width} mm`),
      row(T.sidewall, `${num(a.side)} mm (${a.aspect}%)`),
      row(T.rim, `${a.rim}″`),
      row(T.diameter, `${num(a.dia)} mm`),
      row(T.circ, `${(a.circ / 1000).toFixed(2)} m`),
      row(T.revs, num(a.revs)),
      a.load && row(T.load, T.loadKg(a.load.n, a.load.kg)),
      a.speed && row(T.speed, T.speedKm(a.speed.c, a.speed.kmh)),
    ].filter(Boolean).join('');
    let cmp = '';
    if (form.compare.value.trim()) {
      const b = parseSize(form.compare.value);
      if (!b) cmp = `<p class="tool__error">${esc(T.badSize)}</p>`;
      else {
        const pct = ((b.dia - a.dia) / a.dia) * 100;
        const level = Math.abs(pct) <= 3 ? 'ok' : 'replace';
        cmp = `<h3 class="tool__sub">${esc(T.compareTitle)}</h3>
          <dl class="tool__facts">${row(T.diameter, `${num(a.dia)} → ${num(b.dia)} mm`)}${row(T.sidewall, `${num(a.side)} → ${num(b.side)} mm`)}</dl>
          <p>${esc(T.diff(Math.abs(pct).toFixed(1), pct >= 0 ? T.bigger : T.smaller))} ${esc(T.speedo(((100 * b.dia) / a.dia).toFixed(1)))}</p>
          <p class="tool__verdict tool__verdict--${level}">${esc(Math.abs(pct) <= 3 ? T.within : T.over)}</p>`;
      }
    }
    out(form, `<dl class="tool__facts">${facts}</dl>${cmp}`);
  });
}

function ics(date) {
  const d = date.toISOString().slice(0, 10).replace(/-/g, '');
  const end = new Date(date.getTime() + DAY).toISOString().slice(0, 10).replace(/-/g, '');
  const stamp = new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z';
  const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Bajrang Motors//Service reminder//EN', 'BEGIN:VEVENT', `UID:${stamp}-service@bajrangmotors`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${d}`, `DTEND;VALUE=DATE:${end}`, `SUMMARY:${T.icsTitle}`, 'BEGIN:VALARM', 'TRIGGER:-P3D', 'ACTION:DISPLAY', `DESCRIPTION:${T.icsTitle}`, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  return URL.createObjectURL(new Blob([body], { type: 'text/calendar' }));
}

function serviceUI(form) {
  const KEY = 'bm-service-reminder';
  const names = ['lastDate', 'lastKm', 'nowKm', 'perMonth', 'intervalKm', 'intervalMonths'];
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved) {
      names.forEach((n) => saved[n] != null && (form[n].value = saved[n]));
      form.remember.checked = true;
    }
  } catch {}
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = Object.fromEntries(names.map((n) => [n, n === 'lastDate' ? form[n].value : parseFloat(form[n].value)]));
    v.intervalKm ||= 10000;
    v.intervalMonths ||= 12;
    const r = nextService(v);
    if (!r) return out(form, `<p class="tool__error">${esc(T.needDate)}</p>`);
    try {
      if (form.remember.checked) localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(names.map((n) => [n, form[n].value]))));
      else localStorage.removeItem(KEY);
    } catch {}
    const date = fmtDate(r.byTime);
    const status = r.overdue ? `<p class="tool__verdict tool__verdict--replace">${esc(T.overdue)}</p>` : r.days <= 30 ? `<p class="tool__verdict tool__verdict--check">${esc(T.soon)}</p>` : '';
    const wa = waBase();
    out(form, `<p class="tool__label">${esc(T.next)}</p>
      <p class="tool__big">${esc(T.atKm(num(r.dueKm)))} <span>${esc(T.byDate(date))}</span></p>
      <p>${esc(T.first)}</p>
      <dl class="tool__facts">${row(T.dueLabel, fmtDate(r.due))}${r.days >= 0 ? row(T.leftLabel, T.left(r.days)) : ''}${r.kmLeft !== null && r.kmLeft > 0 ? row(T.kmLabel, T.kmLeft(num(r.kmLeft))) : ''}</dl>
      ${status}
      <div class="btn-row"><a class="btn btn--ghost btn--small" href="${ics(r.due)}" download="car-service-reminder.ics">${esc(T.ics)}</a>${wa ? `<a class="btn btn--ghost btn--small" href="${wa}?text=${encodeURIComponent(T.waText(fmtDate(r.due), num(r.dueKm)))}" target="_blank" rel="noopener">${esc(T.book)}</a>` : ''}</div>`);
  });
}

const init = { 'tyre-age-checker': ageUI, 'tyre-size-calculator': sizeUI, 'service-reminder': serviceUI };
document.querySelectorAll('form[data-tool]').forEach((f) => init[f.dataset.tool]?.(f));
