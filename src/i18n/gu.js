import { business as b } from '../data/business.js';
import { problemIndex, problemSection } from '../content/problem-index.js';
import { faq } from '../data/faq.js';
import { coreServices } from '../data/services.js';

// ─────────────────────────────────────────────────────────────────────────────
// GUJARATI — every visible string on the page, for the EN / ગુજરાતી switch.
//
// `page` is keyed by the data-i18n="…" attributes in index.html. Each value is
// the element's Gujarati HTML; headings split over lines use <br/> in the same
// places as the English. Contact details come from src/data/business.js.
//
// `ui` translates short strings set from JavaScript (gauges, captions, the
// service explorer), keyed by their English text.
// ─────────────────────────────────────────────────────────────────────────────

const g = b.gu;
const years = b.legacy.years;
const tel = (p) => `<a href="tel:${p.tel}">${p.display}</a>`;

export const title = `${g.name}, રાજુલા | કાર રીપેર, 3D વ્હીલ અલાઈનમેન્ટ અને ટાયર`;

export const page = {
  // Navigation
  'skip': 'મુખ્ય ભાગ પર જાઓ',
  'nav.menu': 'મેનુ',
  'nav.garage': 'ગેરેજ',
  'nav.journey': 'સફર',
  'nav.services': 'સેવાઓ',
  'nav.workshop': 'વર્કશોપ',
  'nav.visit': 'મુલાકાત',
  'menu.garage': '<small>01</small>ગેરેજ',
  'menu.journey': '<small>02</small>સફર',
  'menu.services': '<small>03</small>સેવાઓ',
  'menu.workshop': '<small>04</small>વર્કશોપ',
  'menu.visit': '<small>05</small>મુલાકાત',
  'makes.label': 'અહીં બધી કંપનીની ગાડીઓનું કામ થાય છે',
  'makes.note': 'બ્રાન્ડના નામ અને લોગો તેમના માલિકોના છે. બજરંગ મોટર્સ સ્વતંત્ર વર્કશોપ છે, કોઈ કંપનીનું અધિકૃત સર્વિસ સેન્ટર નથી.',
  'makes.tips': 'કંપની પ્રમાણે ટીપ્સ:',
  'menu.oil': '<small>06</small>ઓઈલ અને ફિલ્ટર',
  'menu.guides': '<small>07</small>ગાડીની સંભાળ',
  'menu.address': `${g.street}, ${g.city}`,

  // Hero
  'hero.eyebrow': `<span class="dot" aria-hidden="true"></span>રાજુલામાં કાર રીપેર અને 3D વ્હીલ અલાઈનમેન્ટ`,
  'hero.l1': 'બગડેલી ગાડી,',
  'hero.l2': 'ફરી દોડે',
  'hero.l3': 'રસ્તા પર.',
  // Said twice so it wraps the ring at English size without stretching letters.
  'hero.seal': `રાજુલાનું સૌથી જૂનું ગેરેજ ✦ ${years}+ વર્ષનો ભરોસો ✦ `.repeat(2).trim(),
  'hero.sealUnit': 'વર્ષ',
  'hero.trusted': `ભરોસો <em>${years}+ વર્ષથી</em>`,
  'hero.tagline': g.tagline,
  'hero.p1': 'કોમ્પ્યુટરાઈઝડ 3D વ્હીલ એલાઈમેન્ટ',
  'hero.p2': 'વ્હીલ બેલેન્સીંગ',
  'hero.p3': 'ટાયર અને રોજિંદા રિપેર',
  'hero.p4': 'રાજુલામાં શ્રેષ્ઠ કાર સલાહકાર',
  'btn.directions': 'રસ્તો જુઓ',
  'hero.location': 'સ્થળ',
  'hero.area': g.area,
  'hero.landmark': 'નજીક',
  'hero.landmarkValue': g.landmark,
  'hero.scroll': 'નીચે સ્ક્રોલ કરો',
  'hero.inside': 'અંદર આવો',
  'hero.insideTitle': `આ છે અસલી<br/><span lang="gu">${g.name}</span>`,
  'hero.insideCaption': 'અસલી ફોટો · આગળના ભાગમાંથી દેખાતું 3D એલાઈમેન્ટ મશીન',

  // 01 Garage
  'garage.kicker': '01 / બજરંગ મોટર્સ · રાજુલા ગેરેજ',
  'garage.title': 'શોરૂમ નહીં.<br/><em>કામ કરતું ગેરેજ.</em>',
  'garage.lead': `${g.name}, ${g.street}, ${g.landmark}, ${g.city}માં આવેલું સ્વતંત્ર કાર રિપેર વર્કશોપ છે.`,
  'garage.body': 'વાદળી સ્ટીલનો શેડ. ખુલ્લા શટર. દીવાલ પાસે લાઈનમાં મશીનો, અને આગળ પોતાના વારાની રાહ જોતી ગાડીઓ. આ આખી વેબસાઈટ આ જગ્યાની આસપાસ બનેલી છે. વર્કશોપના ફોટા અસલી છે.',
  'garage.legacy': `<b>વર્ષોનો ભરોસો</b>${g.tagline}.`,
  'garage.forecourt': '<span>અસલી ફોટો</span>આગળનો ભાગ. શટર બહાર રાહ જોતી ગાડીઓ.',
  'garage.sign': '<span>અસલી ફોટો</span>રસ્તા પરનું બોર્ડ. તેમાં આ લખ્યું છે:',

  // 02 Car care (already Gujarati; only the bilingual bits change)
  'care.kicker': '02 / વ્હીલ અલાઈનમેન્ટ અને ટાયરની સંભાળ',
  'care.directions': 'રસ્તો જુઓ',

  // 03 Journey
  'journey.kicker': '03 / રાજુલામાં ગાડી કેવી રીતે રીપેર થાય છે',
  'journey.title': 'દરેક ગાડીની<br/>એક કહાની છે.',
  'journey.s1.t': 'સમસ્યા',
  'journey.s1.p': 'શરૂઆત નાની હોય છે. ગાડી ડાબે ખેંચાય. 80ની સ્પીડે ધ્રુજારી. ટાયરમાં હવા ન ટકે. ડેશબોર્ડ પરની લાઈટ બંધ જ ન થાય.',
  'journey.s1.s': `પાછળનો ફોટો: અસલી, ${g.name}નું એન્જિન કામ`,
  'journey.s2.t': 'તપાસ',
  'journey.s2.p': 'કંઈ પણ રિપેર કરતા પહેલા તપાસ થાય છે. વ્હીલના એંગલ, ટાયર, સસ્પેન્શન, બેટરી. ફક્ત લક્ષણ નહીં, તકલીફનું કારણ શોધીએ છીએ.',
  'journey.s2.s': 'પાછળનો ફોટો: અસલી, 3D એલાઈમેન્ટ મશીન',
  'journey.s3.t': 'રિપેર',
  'journey.s3.p': 'વાદળી દીવાલ પાસેના મશીનો પર: એલાઈમેન્ટ, વ્હીલ બેલેન્સર, ટાયર ચેન્જર. પછી શેડમાં હાથથી થતું કામ.',
  'journey.s3.s': 'પાછળનો ફોટો: અસલી, બેલેન્સર અને ટાયર ચેન્જર',
  'journey.s4.t': 'તૈયાર',
  'journey.s4.p': 'લેવલ. બેલેન્સ. એલાઈન. લંગડાતી આવેલી ગાડી સીધી ઊભી રહીને બહાર જાય છે.',
  'journey.s5.t': 'ફરી રસ્તા પર',
  'journey.s5.p': 'સીધું સ્ટીયરીંગ, કોઈ ધ્રુજારી નહીં, ડેશબોર્ડ પર કંઈ નહીં. બસ આગળનો રસ્તો.',
  'ov.wheelbase': 'વ્હીલબેઝ',
  'ov.camber': 'કેમ્બર / ટો',
  'ov.tread': 'ટાયરની ગ્રીપ',
  'ov.suspension': 'સસ્પેન્શન',
  'ov.battery': 'બેટરી',
  'ov.pressure': 'ટાયરમાં હવા',
  'ov.warning': 'વોર્નિંગ લાઈટ',
  'ov.vibration': 'ધ્રુજારી',

  // 04 Services
  'services.kicker': '04 / રાજુલામાં કાર સર્વિસ',
  'services.title': 'ગાડી પર પોઈન્ટ કરો.<br/><em>ઉપાય શોધો.</em>',
  'services.aside': '<span class="only-hover">ગાડી પર માઉસ ફેરવો અથવા લિસ્ટમાંથી પસંદ કરો.</span><span class="only-touch">ગાડી પરના પોઈન્ટ પર ટેપ કરો અથવા લિસ્ટમાંથી પસંદ કરો.</span> <b class="tag">બોર્ડ પર</b> લખેલી સેવાઓ અમારા રસ્તા પરના બોર્ડ પર પણ લખેલી છે.',
  'services.note': `કઈ સેવા જોઈએ તે ખબર નથી? <a href="tel:${b.phone.tel}">${b.phone.display} પર ફોન કરો</a> અને ગાડીમાં શું થાય છે તે જણાવો.`,

  // 05 Workshop
  'workshop.kicker': '05 / જાફરાબાદ રોડ પરનું અમારું વર્કશોપ',
  'workshop.title': 'મશીનો.<br/><em>અને હાથ.</em>',
  'workshop.intro': `ચમકતા સર્વિસ સેન્ટરના સ્ટોક ફોટા નહીં. આ ${g.name}નું અસલી વર્કશોપ અને મશીનો છે. <span class="only-hover">નજીકથી જોવા ફોટા પર માઉસ રાખો.</span>`,
  'workshop.c1': '<span>3D એલાઈમેન્ટ</span>કેમેરા બીમ, ચાર વ્હીલ ટાર્ગેટ અને તેને વાંચતી સ્ક્રીન.',
  'workshop.c2': '<span>વ્હીલ બેલેન્સીંગ</span>કોમ્પ્યુટરાઈઝડ બેલેન્સર. વજન ક્યાં લગાવવું તે બતાવે છે.',
  'workshop.c3': '<span>ઈન્સ્પેક્શન પીટ</span>કામ ગાડીની નીચેથી થાય છે.',
  'workshop.c4': '<span>એન્જિનનું કામ</span>બોનેટ ખુલ્લું, હાથ અંદર. એન્જિનના કામ માટે આવેલી ગ્રાહકની સેડાન.',
  'workshop.c5': '<span>રિપેર શેડ</span>એક ગાડી પર કામ ચાલુ, બીજી રાહ જુએ છે.',
  'line.caption': '<span>અસલી ફોટો</span>વાદળી દીવાલ પાસે, એક પછી એક મશીન.',
  'line.kicker': '3D વ્હીલ અલાઈનમેન્ટ અને ટાયર મશીનો',
  'line.title': 'એક મશીન નહીં.<br/><em>આખી લાઈન.</em>',
  'line.m1': '<b>ટાયર ચેન્જર</b><span>જૂનું ટાયર રીમ પરથી કાઢે અને નવું ફીટ કરે.</span>',
  'line.m2': '<b>બીજું ટાયર ચેન્જર</b><span>લાઈનમાં આગળ, એ જ કામ માટે બીજું મશીન.</span>',
  'line.m3': '<b>એલાઈમેન્ટ વ્હીલ ટાર્ગેટ</b><span>3D એલાઈમેન્ટ વખતે દરેક વ્હીલ પર લગાવાય, અને કેમેરા બીમ તેને વાંચે.</span>',
  'line.m4': '<b>એર કોમ્પ્રેસર</b><span>ટાયર મશીનો અને ટાયરમાં હવા ભરવા માટે.</span>',

  // 06 Trust
  'trust.kicker': '06 / બજરંગ મોટર્સ રિવ્યુ અને રેટિંગ',
  'trust.title': 'પહેલા અમને જાણો.<br/><em>પછી આવો.</em>',
  'trust.read': 'ગ્રાહકો શું કહે છે તે વાંચો',
  'trust.maps': 'રિવ્યુ અને ફોટા',
  'trust.justdial': 'લિસ્ટિંગ અને રેટિંગ',
  'trust.facebook': 'વર્કશોપનું પેજ',
  'trust.review': 'Google પર રિવ્યુ લખો',
  'trust.help': 'આટલું કરશો તો ઝડપથી મદદ થશે',
  'trust.t1': '<b>ક્યારે થાય છે તે નોંધો.</b> સ્પીડમાં, બ્રેક મારતી વખતે, વળતી વખતે, કે ઠંડી ગાડી ચાલુ કરતી વખતે?',
  'trust.t2': '<b>સાંભળો અને જુઓ.</b> અવાજ, વાસ, ડેશબોર્ડ પરની લાઈટ. બધું જ જણાવો.',
  'trust.t3': '<b>સર્વિસ બુક સાથે લાવો</b>, જો હોય તો, જેથી છેલ્લે શું કામ થયું તે ખબર પડે.',
  'trust.t4': `<b>આવતા પહેલા ફોન કરો</b> ${tel(b.phone)} પર, અને સમય પૂછી લો.`,

  // 07 Visit
  'visit.kicker': '09 / બજરંગ મોટર્સ, રાજુલાની મુલાકાત લો',
  'visit.title': 'વાદળી શેડ<br/><em>શોધો.</em>',
  'visit.address': `<strong>${g.name}</strong>\n          ${g.street}<br/>${g.landmark}<br/>${g.city}, ${g.state} ${b.address.pin}`,
  'visit.phone': 'ફોન',
  'visit.hours': 'સમય',
  'visit.hoursValue': `${g.days}<br/>${g.time}<small>${g.hoursNote}</small>`,
  'visit.email': 'ઈમેલ',
  'visit.call': 'ગેરેજને ફોન કરો',
  'visit.mapTag': `<span>${g.area}</span><span>${g.state}</span>`,

  // 08 Film
  'film.kicker': '10 / ફિલ્મમાં કાર રીપેર',
  'film.title': 'બગડેલી આવે.<br/><em>તૈયાર થઈને જાય.</em>',
  'film.aside': `${g.name}માં ચોવીસ સેકન્ડ: થાકેલી, ગોબાવાળી ગાડી અમારા અસલી વાદળી શેડ પર આવે છે, તેની તપાસ થાય છે, રિપેર થાય છે અને ફરી રસ્તા પર મોકલાય છે.`,
  'film.play': '<span aria-hidden="true">▶</span> ફિલ્મ ચલાવો',
  'film.cta': 'ચાલો, તમારી ગાડીને ફરી રસ્તા પર લાવીએ.',
  'btn.call': `${b.phone.display} પર ફોન કરો`,
  'film.note': 'ઉદાહરણ માટેની ફિલ્મ: વર્કશોપના અસલી ફોટા પર 3D ગાડી મૂકીને બનાવેલી.',

  // Closing
  'closing.kicker': 'રાજુલામાં કાર રીપેર અને ટાયર',
  'closing.title': 'ચાલો, તમારી ગાડીને<br/>ફરી રસ્તા પર લાવીએ.',

  // Footer
  'footer.serving': `રાજુલામાં ${years}+ વર્ષથી સેવા`,
  'rig.title': '<span class="rig__dot"></span>3D એલાઈમેન્ટ અને બેલેન્સીંગ ',
  'rig.camber': 'કેમ્બર',
  'rig.toe': 'ટો',
  'rig.caster': 'કેસ્ટર',
  'rig.balance': 'વ્હીલ બેલેન્સ',
  'footer.workshop': 'વર્કશોપ',
  'footer.address': `${g.street}<br/>${g.landmark}<br/>${g.city} ${b.address.pin}, ${g.state}`,
  'footer.contact': 'સંપર્ક',
  'footer.elsewhere': 'અન્ય જગ્યાએ',
  'footer.links': `<a href="${b.links.maps}" target="_blank" rel="noopener" aria-label="Google Maps પર બજરંગ મોટર્સ (નવા ટેબમાં ખૂલે છે)">Google Maps</a><br/><a href="${b.links.justdial}" target="_blank" rel="noopener" aria-label="Justdial પર બજરંગ મોટર્સ (નવા ટેબમાં ખૂલે છે)">Justdial</a><br/><a href="${b.links.facebook}" target="_blank" rel="noopener" aria-label="Facebook પર બજરંગ મોટર્સ (નવા ટેબમાં ખૂલે છે)">Facebook</a><br/><a href="${b.links.enquiryForm}" target="_blank" rel="noopener" aria-label="બજરંગ મોટર્સ ઓનલાઈન પૂછપરછ ફોર્મ (નવા ટેબમાં ખૂલે છે)">ઓનલાઈન પૂછપરછ ફોર્મ</a>`,
  'footer.hours': 'સમય',
  'footer.hoursValue': `${g.days}<br/>${g.time}<br/><small>${g.hoursNote}</small>`,
  'footer.copy': `© ${new Date().getFullYear()} ${g.name}, ${g.city}`,
  'footer.credits': `<a href="/credits.html">ક્રેડિટ</a> · વેબસાઈટ: <a href="${b.developer.url}" target="_blank" rel="noopener">${b.developer.name}</a>`,
  'quick.call': 'ફોન',
  'quick.directions': 'રસ્તો',

  // Core service cards (text from src/data/services.js) and car makes
  ...Object.fromEntries(coreServices.flatMap((s) => [[`svc.${s.id}.t`, s.gu.title], [`svc.${s.id}.p`, s.gu.body]])),
  'services.brandsLabel': 'કઈ ગાડીઓ',
  'services.brands': 'મારુતિ સુઝુકી, હ્યુન્ડાઈ, ટાટા, મહિન્દ્રા, ટોયોટા, હોન્ડા, કિયા: હેચબેક, સેડાન અને SUV, પેટ્રોલ અને ડીઝલ.',

  // FAQ (text from src/data/faq.js)
  'faq.kicker': '08 / બજરંગ મોટર્સ, રાજુલા વિશે પ્રશ્નો',
  'faq.title': 'વારંવાર<br/><em>પૂછાતા પ્રશ્નો.</em>',
  ...Object.fromEntries(faq.flatMap((f, i) => [[`faq.q${i + 1}`, f.gu.q], [`faq.a${i + 1}`, f.gu.a]])),
  'problems.title': problemSection.gu,
  ...Object.fromEntries(problemIndex.map((x) => [`problems.${x.slug}`, x.gu])),
};

export const ui = {
  // Footer alignment readout
  'In spec': 'માપમાં',
  'Adjusting': 'સેટ થાય છે',
  'Measuring': 'માપે છે',
  'Fitting weight': 'વજન લાગે છે',
  'Balanced': 'બેલેન્સ',
  // Closing drive camera shots
  'Front three-quarter': 'આગળથી',
  'Side profile': 'બાજુથી',
  'Rear three-quarter': 'પાછળથી, ત્રાંસું',
  'Rear': 'પાછળથી',
  'Opposite side': 'બીજી બાજુથી',
  'The road': 'રસ્તો',
  // Service explorer
  'On the board': 'બોર્ડ પર',
  'Worth mentioning when you call': 'ફોન પર આ જરૂર જણાવો',
  'Ask about this': 'આ વિશે પૂછો',
  'Illustration · not our workshop': 'ઉદાહરણ ફોટો · અમારું વર્કશોપ નથી',
  // Live opening status
  'Open now': 'હમણાં ખુલ્લું છે',
  'Closed now': 'હમણાં બંધ છે',
  'Sunday: half day, call first': 'રવિવાર: અડધો દિવસ, પહેલા ફોન કરો',
};
