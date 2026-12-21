// ─────────────────────────────────────────────────────────────────────────────
// CAR PROBLEM? SOLVED. — short, straight answers to the car problems people
// search for most. Rendered to /car-care/<slug>/ and /gu/car-care/<slug>/.
//
// House style: short sentences, plain words, most likely cause first, safety
// first, no scare tactics, no prices, no promises we cannot keep online.
// Photos: the licensed Wikimedia Commons pictures already credited on
// credits.html ("Illustration"), or the workshop's own photos.
//
// Each entry: en + gu text with the same shape:
//   title, description, h1, short (symptom-finder label), answer (the short answer),
//   causes[], check[] (safe things to check yourself), stop[] (stop driving / urgent),
//   fix[] (how Bajrang Motors sorts it), faq[{q,a}]
// `lights` (warning-lights guide only): [{ id, color, en:{name,means,do}, gu:{…} }]
// ─────────────────────────────────────────────────────────────────────────────

import { problemIndex, problemSection } from './problem-index.js';

const withShort = (x) => {
  const i = problemIndex.find((p) => p.slug === x.slug);
  return { ...x, en: { ...x.en, short: i.en }, gu: { ...x.gu, short: i.gu } };
};

export const problems = [
  {
    slug: 'car-shaking-at-high-speed',
    published: '2026-12-21',
    updated: '2026-12-21',
    image: { src: '/media/svc-balancing.webp', w: 800, h: 500, stock: true },
    services: ['wheel-balancing', 'tyres'],
    en: {
      title: 'Car Shaking at High Speed? Causes & Fix | Bajrang Motors',
      description: 'Steering or car shaking at 60–100 km/h? It is usually an unbalanced wheel. Simple causes, what to check, and the fix, from Bajrang Motors, Rajula.',
      h1: 'Car shaking at high speed? Here’s why',
      alt: 'A wheel balancing machine with a tyre mounted beside its control panel',
      answer: 'Most of the time it is an unbalanced wheel. If the steering shakes between 60 and 100 km/h and calms down above or below that speed, get wheel balancing done. It is quick and cheap.',
      causes: [
        'Unbalanced wheel: the most common cause. A balance weight fell off, or a tyre was changed or repaired.',
        'Mud or stones stuck inside the rim.',
        'A bent rim after a pothole.',
        'A damaged tyre: a bulge on the side or uneven wear.',
        'Shakes only when you brake? Then it is usually the brake discs, not the wheels.',
      ],
      check: [
        'Look at each tyre for a bulge or cut on the side.',
        'Look on the rim for a missing balance weight (a clean mark where a weight used to be).',
        'Wash mud out of the inside of the rims.',
        'Check the tyre pressure on all four.',
      ],
      stop: [
        'The shaking is strong and getting worse quickly.',
        'You see a bulge on a tyre.',
        'You hear a knocking from a wheel.',
      ],
      fix: [
        'We take the wheel off and spin it on a computerised balancer.',
        'The machine shows where to fix small weights. We fix them and spin again to confirm.',
        'We check the rim and tyre while the wheel is off.',
      ],
      faq: [
        { q: 'Why does my car shake only at 80 km/h?', a: 'An unbalanced wheel shakes most at one speed range, usually 60–100 km/h, and feels smooth at other speeds. That is the classic sign that wheel balancing is needed.' },
        { q: 'Will wheel alignment stop the shaking?', a: 'Usually no. Alignment fixes pulling to one side and uneven tyre wear. Shaking at speed is fixed by wheel balancing.' },
      ],
    },
    gu: {
      title: 'સ્પીડમાં ગાડી ધ્રુજે છે? કારણ અને ઉકેલ | બજરંગ મોટર્સ',
      description: '60–100 કિમીની સ્પીડે સ્ટીયરીંગ કે ગાડી ધ્રુજે છે? મોટાભાગે વ્હીલ અનબેલેન્સ હોય છે. સરળ કારણ, શું ચેક કરવું અને ઉકેલ. બજરંગ મોટર્સ, રાજુલા.',
      h1: 'સ્પીડમાં ગાડી ધ્રુજે છે? આ રહ્યું કારણ',
      alt: 'કંટ્રોલ પેનલ પાસે ટાયર લગાવેલું વ્હીલ બેલેન્સીંગ મશીન',
      answer: 'મોટાભાગે વ્હીલ અનબેલેન્સ હોય છે. જો 60 થી 100 કિમીની સ્પીડે સ્ટીયરીંગ ધ્રુજે અને તેનાથી ઓછી કે વધુ સ્પીડે શાંત થઈ જાય, તો વ્હીલ બેલેન્સીંગ કરાવો. તે ઝડપી અને સસ્તું કામ છે.',
      causes: [
        'વ્હીલ અનબેલેન્સ: સૌથી સામાન્ય કારણ. બેલેન્સનું વજન પડી ગયું, કે ટાયર બદલાયું કે રીપેર થયું.',
        'રીમની અંદર ફસાયેલી માટી કે પથ્થર.',
        'ખાડામાં ઝટકો લાગવાથી વાંકું થયેલું રીમ.',
        'નુકસાનવાળું ટાયર: સાઈડ પર ફુલાવો કે અસમાન ઘસારો.',
        'ફક્ત બ્રેક મારો ત્યારે જ ધ્રુજે છે? તો મોટાભાગે બ્રેક ડિસ્કની તકલીફ છે, વ્હીલની નહીં.',
      ],
      check: [
        'દરેક ટાયરની સાઈડ પર ફુલાવો કે કાપો છે કે નહીં તે જુઓ.',
        'રીમ પર બેલેન્સનું વજન ગાયબ છે કે નહીં તે જુઓ (જ્યાં વજન હતું ત્યાં સાફ નિશાન).',
        'રીમની અંદરની માટી ધોઈ નાખો.',
        'ચારેય ટાયરની હવા ચેક કરો.',
      ],
      stop: [
        'ધ્રુજારી જોરદાર છે અને ઝડપથી વધે છે.',
        'ટાયર પર ફુલાવો દેખાય છે.',
        'વ્હીલમાંથી ખટખટ અવાજ આવે છે.',
      ],
      fix: [
        'વ્હીલ ઉતારીને કોમ્પ્યુટરાઈઝડ બેલેન્સર પર ફેરવીએ છીએ.',
        'મશીન બતાવે છે કે નાના વજન ક્યાં લગાવવા. વજન લગાવીને ખાતરી માટે ફરી ફેરવીએ છીએ.',
        'વ્હીલ ઉતરેલું હોય ત્યારે રીમ અને ટાયર પણ ચેક કરીએ છીએ.',
      ],
      faq: [
        { q: 'મારી ગાડી ફક્ત 80 કિમીની સ્પીડે જ કેમ ધ્રુજે છે?', a: 'અનબેલેન્સ વ્હીલ એક ચોક્કસ સ્પીડમાં, મોટાભાગે 60–100 કિમીએ, સૌથી વધુ ધ્રુજે છે અને બીજી સ્પીડે શાંત લાગે છે. આ વ્હીલ બેલેન્સીંગની જરૂરનો સ્પષ્ટ સંકેત છે.' },
        { q: 'શું વ્હીલ અલાઈનમેન્ટથી ધ્રુજારી બંધ થશે?', a: 'સામાન્ય રીતે નહીં. અલાઈનમેન્ટ ગાડીનું એક બાજુ ખેંચાવું અને ટાયરનો અસમાન ઘસારો ઠીક કરે છે. સ્પીડમાં ધ્રુજારી વ્હીલ બેલેન્સીંગથી ઠીક થાય છે.' },
      ],
    },
  },

  {
    slug: 'car-pulling-to-one-side',
    published: '2026-12-21',
    updated: '2026-12-21',
    image: { src: '/media/svc-alignment.webp', w: 800, h: 500, stock: true },
    services: ['wheel-alignment', 'tyres'],
    en: {
      title: 'Car Pulling to One Side? Causes & Fix | Bajrang Motors',
      description: 'Car pulling left or right on a straight road? Check tyre pressure first, then wheel alignment. Simple causes and fixes from Bajrang Motors, Rajula.',
      h1: 'Car pulling to one side? Here’s why',
      alt: 'A wheel alignment clamp and dotted target fixed to a car wheel on an alignment ramp',
      answer: 'First check the tyre pressure: one soft tyre is enough to make a car pull. If the pressure is right, the wheel alignment is probably out. A 3D alignment sets it right.',
      causes: [
        'Low pressure in one tyre: the easiest thing to rule out.',
        'Wheel alignment out of range, after potholes, speed breakers or a kerb hit.',
        'Different or unevenly worn tyres on the left and right.',
        'Pulls only when braking? A brake may be sticking on one side.',
        'Worn steering or suspension parts.',
      ],
      check: [
        'Check all four tyre pressures when the tyres are cold.',
        'Test on a flat, empty road. Most Indian roads slope towards the edge, so a slight drift to the left can be normal.',
        'Look at the front tyres: is one edge more worn than the other?',
        'Is the steering wheel crooked when you drive straight?',
      ],
      stop: [
        'The car pulls hard when you brake.',
        'You smell burning from one wheel after a drive.',
        'The steering feels loose or knocks.',
      ],
      fix: [
        'We check tyre pressure and tyre wear first.',
        'Our 3D alignment machine measures all four wheels against your car maker’s figures.',
        'We set the angles back, centre the steering wheel, and measure again to confirm.',
      ],
      faq: [
        { q: 'Is it safe to drive a car that pulls to one side?', a: 'A slight pull is not an emergency, but it wears tyres fast and makes long drives tiring. A strong pull, or a pull when braking, should be checked straight away.' },
        { q: 'How often should I get wheel alignment?', a: 'Every 5,000–10,000 km, when you fit new tyres, and after a hard hit on a pothole or kerb.' },
      ],
    },
    gu: {
      title: 'ગાડી એક બાજુ ખેંચાય છે? કારણ અને ઉકેલ | બજરંગ મોટર્સ',
      description: 'સીધા રસ્તે ગાડી ડાબે કે જમણે ખેંચાય છે? પહેલા ટાયરની હવા, પછી વ્હીલ અલાઈનમેન્ટ ચેક કરો. સરળ કારણ અને ઉકેલ. બજરંગ મોટર્સ, રાજુલા.',
      h1: 'ગાડી એક બાજુ ખેંચાય છે? આ રહ્યું કારણ',
      alt: 'અલાઈનમેન્ટ રેમ્પ પર ગાડીના વ્હીલ પર લગાવેલું અલાઈનમેન્ટ ક્લેમ્પ અને ટપકાંવાળું ટાર્ગેટ',
      answer: 'પહેલા ટાયરની હવા ચેક કરો: એક ટાયરમાં હવા ઓછી હોય તો પણ ગાડી ખેંચાય છે. હવા બરાબર હોય, તો વ્હીલ અલાઈનમેન્ટ બગડેલું હોવાની શક્યતા છે. 3D અલાઈનમેન્ટથી તે સીધું થઈ જાય છે.',
      causes: [
        'એક ટાયરમાં ઓછી હવા: સૌથી પહેલા આ ચેક કરો.',
        'ખાડા, બમ્પ કે ફૂટપાથના ઝટકાથી બગડેલું વ્હીલ અલાઈનમેન્ટ.',
        'ડાબી અને જમણી બાજુ અલગ કે અસમાન ઘસાયેલા ટાયર.',
        'ફક્ત બ્રેક મારો ત્યારે ખેંચાય છે? તો એક બાજુની બ્રેક ચોંટતી હોઈ શકે.',
        'ઘસાયેલા સ્ટીયરીંગ કે સસ્પેન્શન પાર્ટ્સ.',
      ],
      check: [
        'ટાયર ઠંડા હોય ત્યારે ચારેયની હવા ચેક કરો.',
        'સપાટ, ખાલી રસ્તા પર ચલાવીને જુઓ. ભારતના મોટાભાગના રસ્તા કિનારી તરફ ઢળતા હોય છે, એટલે ડાબી તરફ થોડું ખેંચાવું સામાન્ય હોઈ શકે.',
        'આગળના ટાયર જુઓ: એક કિનારી બીજી કરતાં વધુ ઘસાઈ છે?',
        'સીધું ચલાવતી વખતે સ્ટીયરીંગ વાંકું રહે છે?',
      ],
      stop: [
        'બ્રેક મારો ત્યારે ગાડી જોરથી ખેંચાય છે.',
        'ગાડી ચલાવ્યા પછી એક વ્હીલમાંથી બળવાની વાસ આવે છે.',
        'સ્ટીયરીંગ ઢીલું લાગે છે કે ખટખટ કરે છે.',
      ],
      fix: [
        'સૌથી પહેલા ટાયરની હવા અને ઘસારો ચેક કરીએ છીએ.',
        'અમારું 3D અલાઈનમેન્ટ મશીન ચારેય વ્હીલને ગાડીની કંપનીના માપ સામે માપે છે.',
        'એંગલ ફરી સેટ કરીએ છીએ, સ્ટીયરીંગ વચ્ચે કરીએ છીએ અને ખાતરી માટે ફરી માપીએ છીએ.',
      ],
      faq: [
        { q: 'એક બાજુ ખેંચાતી ગાડી ચલાવવી સુરક્ષિત છે?', a: 'થોડું ખેંચાવું ઈમરજન્સી નથી, પણ ટાયર ઝડપથી ઘસાય છે અને લાંબી મુસાફરી થકવે છે. જોરથી ખેંચાવું કે બ્રેક વખતે ખેંચાવું તરત ચેક કરાવો.' },
        { q: 'વ્હીલ અલાઈનમેન્ટ કેટલા સમયે કરાવવું?', a: 'દર 5,000–10,000 કિમીએ, નવા ટાયર નખાવો ત્યારે, અને ખાડા કે ફૂટપાથ પર જોરદાર ઝટકો લાગ્યા પછી.' },
      ],
    },
  },

  {
    slug: 'car-not-starting',
    published: '2026-12-21',
    updated: '2026-12-21',
    image: { src: '/media/svc-battery.webp', w: 800, h: 500, stock: true },
    services: ['car-repair'],
    en: {
      title: 'Car Not Starting? Simple Checks & Causes | Bajrang Motors',
      description: 'Car not starting, only clicking, or nothing at all? It is usually the battery. Simple checks you can do and when to call a mechanic. Bajrang Motors, Rajula.',
      h1: 'Car not starting? Start with these checks',
      alt: 'A mechanic in overalls working at the battery under an open car bonnet',
      answer: 'Listen to what the car does. Clicking or a slow, weak crank usually means a weak battery or loose battery terminals. If the engine turns over normally but does not start, it is a fuel or ignition problem, and that needs a mechanic.',
      causes: [
        'Weak or old battery: the most common cause. Batteries often last only about 3–5 years, less in hot weather.',
        'Dirty or loose battery terminals (white or green powder on them).',
        'Lights left on overnight.',
        'Key battery dead, so the car does not recognise the key (on cars with an immobiliser).',
        'Engine turns but will not start: fuel supply, spark plugs or a sensor.',
      ],
      check: [
        'Turn on the headlights. Dim or no lights means the battery is weak.',
        'Look at the battery terminals for powder or a loose clamp.',
        'Try the spare key.',
        'Check you have enough fuel (the gauge can be wrong when very low).',
        'Jump-starting? Follow the order in your owner’s manual and keep sparks away from the battery.',
      ],
      stop: [
        'A burning smell or smoke under the bonnet.',
        'The battery looks swollen or is leaking.',
        'The car needs a jump-start again and again.',
      ],
      fix: [
        'We test the battery and the charging system, so you only replace what is actually faulty.',
        'We clean and tighten the terminals and replace the battery if it is finished.',
        'If the engine turns but will not start, we trace the fuel or ignition fault.',
      ],
      faq: [
        { q: 'Why does my car only make a clicking sound?', a: 'A fast clicking sound usually means the battery has too little power to turn the starter. Charge or replace the battery, and check the terminals are clean and tight.' },
        { q: 'If the car starts after a jump-start, is the problem solved?', a: 'Not always. The battery may be old, or the alternator may not be charging it. Get both tested so you are not stuck again.' },
      ],
    },
    gu: {
      title: 'ગાડી ચાલુ નથી થતી? સરળ ચેક અને કારણ | બજરંગ મોટર્સ',
      description: 'ગાડી ચાલુ નથી થતી, ફક્ત ટક-ટક થાય છે કે કંઈ જ નથી થતું? મોટાભાગે બેટરી હોય છે. તમે જાતે કરી શકો તે ચેક અને મિકેનિક ક્યારે. બજરંગ મોટર્સ.',
      h1: 'ગાડી ચાલુ નથી થતી? પહેલા આ ચેક કરો',
      alt: 'ખુલ્લા બોનેટ નીચે બેટરી પર કામ કરતા મિકેનિક',
      answer: 'ગાડી શું કરે છે તે સાંભળો. ટક-ટક અવાજ કે ધીમું, નબળું સેલ્ફ મોટાભાગે નબળી બેટરી કે ઢીલા ટર્મિનલ બતાવે છે. જો એન્જિન બરાબર ફરે પણ ચાલુ ન થાય, તો ફ્યુઅલ કે ઈગ્નિશનની તકલીફ છે, અને તે મિકેનિકનું કામ છે.',
      causes: [
        'નબળી કે જૂની બેટરી: સૌથી સામાન્ય કારણ. બેટરી ઘણીવાર ફક્ત 3–5 વર્ષ ચાલે છે, ગરમીમાં તેનાથી પણ ઓછી.',
        'ગંદા કે ઢીલા બેટરી ટર્મિનલ (તેના પર સફેદ કે લીલો પાવડર).',
        'રાતભર લાઈટ ચાલુ રહી ગઈ.',
        'ચાવીની બેટરી ખતમ, એટલે ગાડી ચાવી ઓળખતી નથી (ઈમોબિલાઈઝરવાળી ગાડીમાં).',
        'એન્જિન ફરે છે પણ ચાલુ નથી થતું: ફ્યુઅલ સપ્લાય, સ્પાર્ક પ્લગ કે સેન્સર.',
      ],
      check: [
        'હેડલાઈટ ચાલુ કરો. ઝાંખી કે બંધ લાઈટ એટલે બેટરી નબળી છે.',
        'બેટરીના ટર્મિનલ પર પાવડર કે ઢીલો ક્લેમ્પ છે કે નહીં તે જુઓ.',
        'બીજી (સ્પેર) ચાવીથી ટ્રાય કરો.',
        'પૂરતું ફ્યુઅલ છે તે ચેક કરો (બહુ ઓછું હોય ત્યારે ગેજ ખોટું બતાવી શકે).',
        'ધક્કો કે જમ્પ-સ્ટાર્ટ કરો છો? ઓનર્સ મેન્યુઅલમાં લખેલા ક્રમ પ્રમાણે કરો અને બેટરી પાસે તણખા ન થવા દો.',
      ],
      stop: [
        'બોનેટ નીચેથી બળવાની વાસ કે ધુમાડો.',
        'બેટરી ફૂલેલી દેખાય કે લીક થાય.',
        'ગાડીને વારંવાર જમ્પ-સ્ટાર્ટની જરૂર પડે.',
      ],
      fix: [
        'બેટરી અને ચાર્જિંગ સિસ્ટમ બંને ટેસ્ટ કરીએ છીએ, જેથી ફક્ત ખરાબ વસ્તુ જ બદલવી પડે.',
        'ટર્મિનલ સાફ અને ટાઈટ કરીએ છીએ, અને બેટરી ખતમ હોય તો બદલીએ છીએ.',
        'એન્જિન ફરે પણ ચાલુ ન થાય, તો ફ્યુઅલ કે ઈગ્નિશનની ખામી શોધીએ છીએ.',
      ],
      faq: [
        { q: 'મારી ગાડી ફક્ત ટક-ટક અવાજ કેમ કરે છે?', a: 'ઝડપી ટક-ટક અવાજ મોટાભાગે બતાવે છે કે બેટરીમાં સેલ્ફ મોટર ફેરવવા જેટલો પાવર નથી. બેટરી ચાર્જ કરો કે બદલો, અને ટર્મિનલ સાફ અને ટાઈટ છે તે ચેક કરો.' },
        { q: 'જમ્પ-સ્ટાર્ટ પછી ગાડી ચાલુ થઈ ગઈ, તો તકલીફ ઉકેલાઈ ગઈ?', a: 'હંમેશા નહીં. બેટરી જૂની હોઈ શકે, કે અલ્ટરનેટર તેને ચાર્જ ન કરતું હોય. ફરી અટવાઈ ન જાઓ તે માટે બંને ટેસ્ટ કરાવો.' },
      ],
    },
  },

  {
    slug: 'engine-overheating',
    published: '2026-12-21',
    updated: '2026-12-21',
    image: { src: '/media/svc-engine.webp', w: 800, h: 500, stock: true },
    services: ['car-repair', 'oil-change'],
    en: {
      title: 'Car Engine Overheating? What to Do Now | Bajrang Motors',
      description: 'Temperature gauge in the red or steam from the bonnet? Pull over and switch off. What to do next, common causes and prevention. Bajrang Motors, Rajula.',
      h1: 'Engine overheating? What to do right now',
      alt: 'Hands of a mechanic working on parts under a car bonnet',
      answer: 'Pull over safely and switch the engine off. Do not open the radiator cap while it is hot. Wait until the engine is cool, check the coolant, and get the car checked before driving far. Driving on while overheating can ruin the engine.',
      causes: [
        'Low coolant because of a leak (hose, radiator or water pump).',
        'Radiator fan not working, so the car heats up most in slow traffic.',
        'Radiator blocked with dirt or old coolant.',
        'Faulty thermostat or water pump.',
        'Only plain water used instead of coolant.',
      ],
      check: [
        'Once the engine is cold: is the coolant between MIN and MAX in the reservoir?',
        'Look under the car for green, pink or orange drips.',
        'Watch the temperature gauge: does it rise only in traffic? That points to the fan.',
        'On many cars the radiator fan runs when the AC is on. Check if it spins.',
      ],
      stop: [
        'The gauge is in the red, or a red temperature light is on.',
        'Steam from under the bonnet.',
        'A sweet smell (coolant) and the heater blowing cold.',
      ],
      fix: [
        'We find the leak or the faulty part (fan, thermostat, hose or pump) before replacing anything.',
        'We fill the correct coolant, not plain water, and check for leaks.',
        'We check the engine oil, because overheating can damage it.',
      ],
      faq: [
        { q: 'Can I just add water if the car overheats?', a: 'In an emergency, once the engine is cool, water can get you to a workshop. Afterwards, have the leak found and refill with the proper coolant, which protects the engine from rust and boiling over.' },
        { q: 'Why does my car overheat only in traffic?', a: 'At speed, air flows through the radiator. In slow traffic the radiator fan does that job, so overheating only in traffic often means the fan is not working.' },
      ],
    },
    gu: {
      title: 'એન્જિન ગરમ થાય છે? હમણાં શું કરવું | બજરંગ મોટર્સ',
      description: 'ટેમ્પરેચર ગેજ લાલમાં છે કે બોનેટમાંથી વરાળ નીકળે છે? સુરક્ષિત જગ્યાએ ઊભી રાખો અને બંધ કરો. આગળ શું કરવું, કારણ અને બચાવ. બજરંગ મોટર્સ.',
      h1: 'એન્જિન ગરમ થાય છે? હમણાં આ કરો',
      alt: 'ગાડીના બોનેટ નીચે પાર્ટ્સ પર કામ કરતા મિકેનિકના હાથ',
      answer: 'સુરક્ષિત જગ્યાએ ગાડી ઊભી રાખો અને એન્જિન બંધ કરો. ગરમ હોય ત્યારે રેડિએટરનું ઢાંકણ ન ખોલો. એન્જિન ઠંડું થાય ત્યાં સુધી રાહ જુઓ, કૂલન્ટ ચેક કરો, અને દૂર જતા પહેલા ગાડી ચેક કરાવો. ગરમ એન્જિને ચલાવવાથી એન્જિન ખરાબ થઈ શકે છે.',
      causes: [
        'લીકેજને કારણે ઓછું કૂલન્ટ (પાઈપ, રેડિએટર કે વોટર પંપ).',
        'રેડિએટરનો પંખો ચાલતો નથી, એટલે ધીમા ટ્રાફિકમાં ગાડી સૌથી વધુ ગરમ થાય છે.',
        'કચરા કે જૂના કૂલન્ટથી ભરાયેલું રેડિએટર.',
        'ખરાબ થર્મોસ્ટેટ કે વોટર પંપ.',
        'કૂલન્ટને બદલે ફક્ત સાદું પાણી.',
      ],
      check: [
        'એન્જિન ઠંડું થયા પછી: ટાંકીમાં કૂલન્ટ MIN અને MAX વચ્ચે છે?',
        'ગાડી નીચે લીલા, ગુલાબી કે નારંગી ટીપાં છે કે નહીં તે જુઓ.',
        'ટેમ્પરેચર ગેજ જુઓ: ફક્ત ટ્રાફિકમાં જ વધે છે? તો પંખાની તકલીફ હોઈ શકે.',
        'ઘણી ગાડીઓમાં AC ચાલુ કરો ત્યારે રેડિએટરનો પંખો ફરે છે. ફરે છે કે નહીં તે જુઓ.',
      ],
      stop: [
        'ગેજ લાલમાં છે, કે લાલ ટેમ્પરેચર લાઈટ ચાલુ છે.',
        'બોનેટ નીચેથી વરાળ નીકળે છે.',
        'મીઠી વાસ (કૂલન્ટ) આવે છે અને હીટર ઠંડી હવા ફેંકે છે.',
      ],
      fix: [
        'કંઈ બદલતા પહેલા લીકેજ કે ખરાબ પાર્ટ (પંખો, થર્મોસ્ટેટ, પાઈપ કે પંપ) શોધીએ છીએ.',
        'સાદું પાણી નહીં, સાચું કૂલન્ટ ભરીએ છીએ અને લીકેજ ચેક કરીએ છીએ.',
        'એન્જિન ઓઈલ પણ ચેક કરીએ છીએ, કારણ કે ગરમીથી તેને નુકસાન થઈ શકે.',
      ],
      faq: [
        { q: 'ગાડી ગરમ થાય તો ફક્ત પાણી નાખી શકું?', a: 'ઈમરજન્સીમાં, એન્જિન ઠંડું થયા પછી, પાણીથી વર્કશોપ સુધી પહોંચી શકાય. પછી લીકેજ શોધાવો અને સાચું કૂલન્ટ ભરાવો, જે એન્જિનને કાટ અને ઉકળવાથી બચાવે છે.' },
        { q: 'મારી ગાડી ફક્ત ટ્રાફિકમાં જ કેમ ગરમ થાય છે?', a: 'સ્પીડમાં રેડિએટરમાંથી હવા પસાર થાય છે. ધીમા ટ્રાફિકમાં આ કામ રેડિએટરનો પંખો કરે છે, એટલે ફક્ત ટ્રાફિકમાં ગરમ થવું મોટાભાગે પંખો ન ચાલતો હોવાનો સંકેત છે.' },
      ],
    },
  },

  {
    slug: 'dashboard-warning-lights',
    published: '2026-12-21',
    updated: '2026-12-21',
    image: null,
    services: ['car-repair', 'tyres'],
    en: {
      title: 'Car Dashboard Warning Lights: Meaning & What to Do | Bajrang Motors',
      description: 'What do car dashboard warning lights mean? Red means stop, amber means get it checked. The common lights explained simply, from Bajrang Motors, Rajula.',
      h1: 'Dashboard warning lights: what they mean',
      answer: 'Look at the colour first. Red means stop safely as soon as you can. Amber or yellow means get it checked soon. Green or blue only tells you something is switched on.',
      intro: 'Symbols differ a little between car makers. When in doubt, check the owner’s manual or call us.',
      stop: [
        'Any red light that stays on while driving, especially oil pressure, temperature or brake.',
        'The check-engine light is flashing.',
      ],
      fix: [
        'We read the fault codes and check the system the light points to.',
        'We explain what is wrong and what can wait, before any work starts.',
      ],
      faq: [
        { q: 'Can I drive with the check-engine light on?', a: 'If it is steady and the car drives normally, you can usually drive gently to a workshop soon. If it is flashing, or the car feels weak or shaky, slow down and get it checked straight away.' },
        { q: 'What does a red warning light mean?', a: 'Red means a serious problem or a safety issue, such as low oil pressure, overheating or a brake fault. Stop safely as soon as you can and switch off the engine.' },
      ],
    },
    gu: {
      title: 'ડેશબોર્ડ વોર્નિંગ લાઈટ: અર્થ અને શું કરવું | બજરંગ મોટર્સ',
      description: 'ગાડીના ડેશબોર્ડની વોર્નિંગ લાઈટનો અર્થ શું? લાલ એટલે ઊભી રાખો, પીળી એટલે ચેક કરાવો. સામાન્ય લાઈટ સરળ ભાષામાં. બજરંગ મોટર્સ, રાજુલા.',
      h1: 'ડેશબોર્ડ વોર્નિંગ લાઈટ: તેનો અર્થ શું',
      answer: 'પહેલા રંગ જુઓ. લાલ એટલે જલદીથી સુરક્ષિત જગ્યાએ ગાડી ઊભી રાખો. પીળી કે નારંગી એટલે જલદી ચેક કરાવો. લીલી કે વાદળી ફક્ત બતાવે છે કે કંઈક ચાલુ છે.',
      intro: 'દરેક કંપનીમાં નિશાન થોડા અલગ હોય છે. શંકા હોય તો ઓનર્સ મેન્યુઅલ જુઓ કે અમને ફોન કરો.',
      stop: [
        'ચલાવતી વખતે ચાલુ રહેતી કોઈપણ લાલ લાઈટ, ખાસ કરીને ઓઈલ પ્રેશર, ટેમ્પરેચર કે બ્રેક.',
        'ચેક-એન્જિન લાઈટ ઝબકે છે.',
      ],
      fix: [
        'ફોલ્ટ કોડ વાંચીએ છીએ અને લાઈટ જે સિસ્ટમ બતાવે છે તે ચેક કરીએ છીએ.',
        'કામ શરૂ કરતા પહેલા શું ખરાબ છે અને શું રાહ જોઈ શકે તે સમજાવીએ છીએ.',
      ],
      faq: [
        { q: 'ચેક-એન્જિન લાઈટ ચાલુ હોય તો ગાડી ચલાવી શકાય?', a: 'જો લાઈટ સ્થિર હોય અને ગાડી બરાબર ચાલે, તો સામાન્ય રીતે ધીમે ધીમે વર્કશોપ સુધી જઈ શકાય. જો લાઈટ ઝબકે, કે ગાડી નબળી કે ધ્રુજતી લાગે, તો સ્પીડ ઓછી કરો અને તરત ચેક કરાવો.' },
        { q: 'લાલ વોર્નિંગ લાઈટનો અર્થ શું?', a: 'લાલ એટલે ગંભીર તકલીફ કે સુરક્ષાનો પ્રશ્ન, જેમ કે ઓછું ઓઈલ પ્રેશર, એન્જિન ગરમ થવું કે બ્રેકની ખામી. જલદીથી સુરક્ષિત જગ્યાએ ઊભી રાખો અને એન્જિન બંધ કરો.' },
      ],
    },
    lights: [
      { id: 'oil', color: 'red', en: { name: 'Oil pressure', means: 'The engine is not getting enough oil pressure.', do: 'Stop and switch off now. Check the oil level when the engine has cooled. Do not drive until it is fixed.' }, gu: { name: 'ઓઈલ પ્રેશર', means: 'એન્જિનને પૂરતું ઓઈલ પ્રેશર મળતું નથી.', do: 'હમણાં જ ઊભી રાખીને બંધ કરો. ઠંડું થયા પછી ઓઈલ લેવલ ચેક કરો. ઠીક ન થાય ત્યાં સુધી ન ચલાવો.' } },
      { id: 'temp', color: 'red', en: { name: 'Engine temperature', means: 'The engine is overheating.', do: 'Pull over and switch off. Do not open the radiator cap while hot.' }, gu: { name: 'એન્જિન ટેમ્પરેચર', means: 'એન્જિન વધુ ગરમ થઈ ગયું છે.', do: 'ઊભી રાખીને બંધ કરો. ગરમ હોય ત્યારે રેડિએટરનું ઢાંકણ ન ખોલો.' } },
      { id: 'battery', color: 'red', en: { name: 'Battery / charging', means: 'The battery is not being charged.', do: 'Switch off the AC and extras and drive straight to a workshop. The car may stop when the battery runs down.' }, gu: { name: 'બેટરી / ચાર્જિંગ', means: 'બેટરી ચાર્જ નથી થતી.', do: 'AC અને બીજી વસ્તુઓ બંધ કરીને સીધા વર્કશોપ જાઓ. બેટરી ખતમ થાય તો ગાડી બંધ થઈ શકે.' } },
      { id: 'brake', color: 'red', en: { name: 'Brake warning', means: 'Handbrake on, or brake fluid low.', do: 'Release the handbrake. If it stays on, do not drive: get the brakes checked.' }, gu: { name: 'બ્રેક વોર્નિંગ', means: 'હેન્ડબ્રેક ચાલુ છે, કે બ્રેક ઓઈલ ઓછું છે.', do: 'હેન્ડબ્રેક છોડો. છતાં લાઈટ ચાલુ રહે તો ન ચલાવો: બ્રેક ચેક કરાવો.' } },
      { id: 'engine', color: 'amber', en: { name: 'Check engine', means: 'The engine computer found a fault.', do: 'Steady: get it checked soon. Flashing: slow down and get it checked straight away.' }, gu: { name: 'ચેક એન્જિન', means: 'એન્જિનના કોમ્પ્યુટરને ખામી મળી છે.', do: 'સ્થિર હોય તો: જલદી ચેક કરાવો. ઝબકે તો: સ્પીડ ઓછી કરો અને તરત ચેક કરાવો.' } },
      { id: 'abs', color: 'amber', en: { name: 'ABS', means: 'The anti-lock brake system is off. Normal brakes still work.', do: 'Drive gently, leave more distance, and get it checked soon.' }, gu: { name: 'ABS', means: 'એન્ટી-લોક બ્રેક સિસ્ટમ બંધ છે. સામાન્ય બ્રેક હજુ કામ કરે છે.', do: 'ધીમે ચલાવો, આગળની ગાડીથી વધુ અંતર રાખો, અને જલદી ચેક કરાવો.' } },
      { id: 'tyre', color: 'amber', en: { name: 'Tyre pressure', means: 'One or more tyres are low on air.', do: 'Check all four tyres and fill to the pressure on the door sticker. Look for a puncture.' }, gu: { name: 'ટાયર પ્રેશર', means: 'એક કે વધુ ટાયરમાં હવા ઓછી છે.', do: 'ચારેય ટાયર ચેક કરો અને દરવાજાના સ્ટીકર પર લખેલી હવા ભરો. પંક્ચર છે કે નહીં તે જુઓ.' } },
      { id: 'airbag', color: 'red', en: { name: 'Airbag', means: 'The airbag system has a fault and may not work in a crash.', do: 'The car drives normally, but get it checked soon.' }, gu: { name: 'એરબેગ', means: 'એરબેગ સિસ્ટમમાં ખામી છે અને અકસ્માતમાં કદાચ ન ખૂલે.', do: 'ગાડી બરાબર ચાલે છે, પણ જલદી ચેક કરાવો.' } },
    ],
  },

  {
    slug: 'electric-car-tyre-care',
    published: '2026-12-21',
    updated: '2026-12-21',
    image: { src: '/media/svc-tyres.webp', w: 800, h: 500, stock: true },
    services: ['tyres', 'wheel-alignment'],
    en: {
      title: 'Electric Car Tyres Wearing Fast? EV Tyre Care | Bajrang Motors',
      description: 'Why electric car tyres wear faster and how to make them last: pressure, rotation, alignment and balancing. Simple EV tyre care from Bajrang Motors, Rajula.',
      h1: 'Electric car tyres wearing fast? Here’s why',
      alt: 'A red tyre changer machine in a tyre shop, with racks of new tyres behind it',
      answer: 'Electric cars are heavier because of the battery, and they pull away with strong, instant power. Both wear tyres faster. Keep the pressure right, rotate the tyres, and check alignment, and they will last much longer.',
      causes: [
        'Extra weight from the battery pack puts more load on every tyre.',
        'Instant power from the motor scrubs the tread on quick starts.',
        'Low tyre pressure, which also cuts your driving range.',
        'Wheel alignment out of range, which wears one edge.',
      ],
      check: [
        'Check pressure every month, cold, at the figure on the door sticker.',
        'Look at the tread: is one edge wearing faster than the rest?',
        'Accelerate smoothly from signals and speed breakers.',
        'When replacing, use tyres of the size and load rating your car maker lists.',
      ],
      stop: [
        'A bulge or cut on a tyre sidewall.',
        'The tyre-pressure warning light stays on after filling air.',
      ],
      fix: [
        'Tyre fitting, puncture repair and pressure checks.',
        'Wheel balancing and computerised 3D wheel alignment, which work the same on electric cars.',
        'Rotation to even out wear. (We do not repair the high-voltage battery or motor; that is a job for the maker’s service centre.)',
      ],
      faq: [
        { q: 'Do electric cars need wheel alignment?', a: 'Yes. Alignment works the same way on an electric car, and because EVs are heavy, wrong angles wear the tyres even faster. Check it every 5,000–10,000 km and with new tyres.' },
        { q: 'Does tyre pressure affect an electric car’s range?', a: 'Yes. Under-inflated tyres roll with more resistance, so the car uses more energy per kilometre. Keeping the right pressure helps both range and tyre life.' },
      ],
    },
    gu: {
      title: 'ઈલેક્ટ્રિક કારના ટાયર ઝડપથી ઘસાય છે? EV ટાયર સંભાળ | બજરંગ મોટર્સ',
      description: 'ઈલેક્ટ્રિક કારના ટાયર કેમ ઝડપથી ઘસાય છે અને વધુ કેવી રીતે ચલાવવા: હવા, રોટેશન, અલાઈનમેન્ટ અને બેલેન્સીંગ. બજરંગ મોટર્સ, રાજુલા.',
      h1: 'ઈલેક્ટ્રિક કારના ટાયર ઝડપથી ઘસાય છે? આ રહ્યું કારણ',
      alt: 'ટાયરની દુકાનમાં લાલ ટાયર ચેન્જર મશીન, પાછળ નવા ટાયરની રેક',
      answer: 'બેટરીને કારણે ઈલેક્ટ્રિક કાર ભારે હોય છે, અને તે જોરદાર, તરત મળતા પાવરથી ઉપડે છે. બંનેથી ટાયર ઝડપથી ઘસાય છે. હવા બરાબર રાખો, ટાયર ફેરવો અને અલાઈનમેન્ટ ચેક કરાવો, તો ટાયર ઘણા વધુ ચાલશે.',
      causes: [
        'બેટરી પેકનું વધારાનું વજન દરેક ટાયર પર વધુ ભાર નાખે છે.',
        'મોટરનો તરત મળતો પાવર ઝડપથી ઉપાડતી વખતે ગ્રીપ ઘસે છે.',
        'ટાયરમાં ઓછી હવા, જે ગાડીની રેન્જ પણ ઘટાડે છે.',
        'બગડેલું વ્હીલ અલાઈનમેન્ટ, જે એક કિનારી ઘસે છે.',
      ],
      check: [
        'દર મહિને ઠંડા ટાયરે, દરવાજાના સ્ટીકર પર લખેલી હવા ચેક કરો.',
        'ગ્રીપ જુઓ: એક કિનારી બાકી કરતાં વધુ ઝડપથી ઘસાય છે?',
        'સિગ્નલ અને બમ્પ પછી ધીમેથી સ્પીડ વધારો.',
        'ટાયર બદલો ત્યારે ગાડીની કંપનીએ કહેલી સાઈઝ અને લોડ રેટીંગના જ ટાયર નાખો.',
      ],
      stop: [
        'ટાયરની સાઈડ પર ફુલાવો કે કાપો.',
        'હવા ભર્યા પછી પણ ટાયર-પ્રેશરની લાઈટ ચાલુ રહે.',
      ],
      fix: [
        'ટાયર ફીટીંગ, પંક્ચર રીપેર અને હવાની તપાસ.',
        'વ્હીલ બેલેન્સીંગ અને કોમ્પ્યુટરાઈઝડ 3D વ્હીલ અલાઈનમેન્ટ, જે ઈલેક્ટ્રિક કારમાં પણ એ જ રીતે થાય છે.',
        'ઘસારો એકસરખો કરવા ટાયર રોટેશન. (હાઈ-વોલ્ટેજ બેટરી કે મોટરનું રીપેર અમે નથી કરતા; તે કંપનીના સર્વિસ સેન્ટરનું કામ છે.)',
      ],
      faq: [
        { q: 'ઈલેક્ટ્રિક કારને વ્હીલ અલાઈનમેન્ટની જરૂર પડે?', a: 'હા. ઈલેક્ટ્રિક કારમાં અલાઈનમેન્ટ એ જ રીતે થાય છે, અને EV ભારે હોવાથી ખોટા એંગલ ટાયરને વધુ ઝડપથી ઘસે છે. દર 5,000–10,000 કિમીએ અને નવા ટાયર વખતે ચેક કરાવો.' },
        { q: 'ટાયરની હવાથી ઈલેક્ટ્રિક કારની રેન્જ પર અસર થાય?', a: 'હા. ઓછી હવાવાળા ટાયર વધુ ઘર્ષણથી ફરે છે, એટલે ગાડી દર કિલોમીટરે વધુ એનર્જી વાપરે છે. સાચી હવા રાખવાથી રેન્જ અને ટાયરની આવરદા બંને વધે છે.' },
      ],
    },
  },

  {
    slug: 'car-noise-over-bumps',
    published: '2026-12-21',
    updated: '2026-12-21',
    image: { src: '/media/svc-suspension.webp', w: 800, h: 500, stock: true },
    services: ['car-repair', 'wheel-alignment'],
    en: {
      title: 'Car Making Noise Over Bumps? Causes & Fix | Bajrang Motors',
      description: 'Clunk or knock from the car over speed breakers? It is usually a worn suspension part. Simple causes, checks and the fix, from Bajrang Motors, Rajula.',
      h1: 'Car making noise over bumps? Here’s why',
      alt: 'The underside of a car raised on a workshop lift, showing a wheel and the suspension',
      answer: 'A clunk or knock over speed breakers usually means a worn suspension part, most often a stabiliser link, a rubber bush or a shock absorber. It is rarely an emergency, but get it checked soon: worn parts wear out the parts around them.',
      causes: [
        'Worn stabiliser (anti-roll bar) links: a common light knock over small bumps.',
        'Worn rubber bushes in the suspension arms.',
        'Weak or leaking shock absorbers: the car bounces and thuds.',
        'Worn ball joints or tie-rod ends, often with loose steering.',
        'Something loose: a heat shield, the spare wheel or items in the boot.',
      ],
      check: [
        'Empty the boot and check the spare wheel is tight, to rule out the easy things.',
        'Note when it happens: small bumps, big speed breakers, or while turning.',
        'Push down hard on each corner of the car. It should settle after one bounce.',
        'Look for oil on the shock absorbers behind the wheels.',
      ],
      stop: [
        'The steering feels loose or the car wanders.',
        'A loud bang, followed by the car leaning or pulling.',
      ],
      fix: [
        'We check the car from underneath on our inspection pit.',
        'We find the worn part and show it to you before replacing it.',
        'After steering or suspension parts are replaced, we check the wheel alignment.',
      ],
      faq: [
        { q: 'Is it safe to drive with a knocking noise over bumps?', a: 'A light knock is usually not an emergency, but it should be checked within days, not months. Loose steering or a loud bang means stop and get it inspected first.' },
        { q: 'Do I need alignment after suspension repair?', a: 'Often yes. Replacing steering or suspension parts can change the wheel angles, so an alignment check afterwards protects your tyres.' },
      ],
    },
    gu: {
      title: 'બમ્પ પર ગાડીમાંથી અવાજ આવે છે? કારણ અને ઉકેલ | બજરંગ મોટર્સ',
      description: 'બમ્પ પર ગાડીમાંથી ખટખટ કે ધડાકાનો અવાજ? મોટાભાગે ઘસાયેલો સસ્પેન્શન પાર્ટ હોય છે. સરળ કારણ, ચેક અને ઉકેલ. બજરંગ મોટર્સ, રાજુલા.',
      h1: 'બમ્પ પર ગાડીમાંથી અવાજ આવે છે? આ રહ્યું કારણ',
      alt: 'વર્કશોપની લિફ્ટ પર ઊંચી કરેલી ગાડીની નીચેનો ભાગ, વ્હીલ અને સસ્પેન્શન દેખાય છે',
      answer: 'બમ્પ પર ખટખટ કે ધડાકો મોટાભાગે ઘસાયેલો સસ્પેન્શન પાર્ટ બતાવે છે, ઘણીવાર સ્ટેબિલાઈઝર લિંક, રબર બુશ કે શોક એબ્ઝોર્બર. આ ભાગ્યે જ ઈમરજન્સી હોય છે, પણ જલદી ચેક કરાવો: ઘસાયેલા પાર્ટ આસપાસના પાર્ટ્સને પણ ઘસે છે.',
      causes: [
        'ઘસાયેલી સ્ટેબિલાઈઝર લિંક: નાના બમ્પ પર હળવો ખટખટ અવાજ, બહુ સામાન્ય.',
        'સસ્પેન્શન આર્મના ઘસાયેલા રબર બુશ.',
        'નબળા કે લીક થતા શોક એબ્ઝોર્બર: ગાડી ઉછળે છે અને ધબ-ધબ થાય છે.',
        'ઘસાયેલા બોલ જોઈન્ટ કે ટાઈ-રોડ એન્ડ, ઘણીવાર ઢીલા સ્ટીયરીંગ સાથે.',
        'કંઈક ઢીલું: હીટ શીલ્ડ, સ્પેર વ્હીલ કે ડીકીમાં પડેલો સામાન.',
      ],
      check: [
        'ડીકી ખાલી કરો અને સ્પેર વ્હીલ ટાઈટ છે તે ચેક કરો, જેથી સરળ કારણ દૂર થાય.',
        'અવાજ ક્યારે આવે છે તે નોંધો: નાના બમ્પ, મોટા સ્પીડ બ્રેકર, કે વળાંકમાં.',
        'ગાડીના દરેક ખૂણાને જોરથી નીચે દબાવો. એક ઉછાળા પછી સ્થિર થવી જોઈએ.',
        'વ્હીલ પાછળના શોક એબ્ઝોર્બર પર ઓઈલ છે કે નહીં તે જુઓ.',
      ],
      stop: [
        'સ્ટીયરીંગ ઢીલું લાગે કે ગાડી આમતેમ ભટકે.',
        'જોરદાર ધડાકો, અને પછી ગાડી એક બાજુ નમે કે ખેંચાય.',
      ],
      fix: [
        'અમારા ઈન્સ્પેક્શન પીટમાંથી ગાડીની નીચેથી તપાસ કરીએ છીએ.',
        'ઘસાયેલો પાર્ટ શોધીએ છીએ અને બદલતા પહેલા તમને બતાવીએ છીએ.',
        'સ્ટીયરીંગ કે સસ્પેન્શન પાર્ટ બદલ્યા પછી વ્હીલ અલાઈનમેન્ટ ચેક કરીએ છીએ.',
      ],
      faq: [
        { q: 'બમ્પ પર ખટખટ અવાજ સાથે ગાડી ચલાવવી સુરક્ષિત છે?', a: 'હળવો ખટખટ અવાજ સામાન્ય રીતે ઈમરજન્સી નથી, પણ મહિનાઓ નહીં, દિવસોમાં ચેક કરાવવો જોઈએ. ઢીલું સ્ટીયરીંગ કે જોરદાર ધડાકો હોય તો પહેલા ઊભી રાખીને તપાસ કરાવો.' },
        { q: 'સસ્પેન્શન રીપેર પછી અલાઈનમેન્ટ કરાવવું પડે?', a: 'ઘણીવાર હા. સ્ટીયરીંગ કે સસ્પેન્શનના પાર્ટ બદલવાથી વ્હીલના એંગલ બદલાઈ શકે છે, એટલે પછી અલાઈનમેન્ટ ચેક કરાવવાથી ટાયર બચે છે.' },
      ],
    },
  },
  {
    slug: 'car-brakes-making-noise',
    published: '2026-12-21',
    updated: '2026-12-21',
    image: { src: '/media/repair-bay.webp', w: 1000, h: 1333 },
    services: ['car-repair', 'wheel-alignment'],
    en: {
      title: 'Car Brakes Making Noise? Squeal, Grinding & Fix | Bajrang Motors',
      description: 'Brakes squealing, grinding or the car shaking when you brake? What each noise means, what to check and when to stop. Bajrang Motors, Rajula.',
      h1: 'Brakes making noise? What each sound means',
      alt: 'A white sedan with its bonnet open in the repair shed at Bajrang Motors, Rajula',
      answer: 'A high squeal usually means the brake pads are getting thin. A metal grinding sound means they are worn out and metal is touching metal: get it checked straight away. Brakes are a safety part, so never ignore a new noise.',
      causes: [
        'Squeal when braking: brake pads worn thin. Many pads have a small metal tab that squeals on purpose to warn you.',
        'Grinding or scraping: pads completely worn, metal on metal. This damages the discs quickly.',
        'Squeak in the morning or after rain that goes away: light rust on the discs. Usually normal.',
        'Car or steering shakes when braking: uneven (warped) brake discs.',
        'Dust, sand or a small stone caught near the brakes.',
      ],
      check: [
        'Note the sound: squeal, grind or click, and whether it happens only when braking.',
        'Does it go away after a few gentle stops in the morning? That is usually just surface rust.',
        'Check the brake fluid level in the reservoir under the bonnet.',
        'Feel the pedal: it should be firm, not soft or sinking.',
      ],
      stop: [
        'A grinding, metal-on-metal sound.',
        'The brake pedal feels soft, sinks, or goes almost to the floor.',
        'The car pulls hard to one side when braking, or the brake warning light stays on.',
      ],
      fix: [
        'We inspect the pads, discs and brake fluid, with the car on our inspection pit.',
        'We replace pads, and discs if they are worn or uneven.',
        'We test the brakes before handing the car back.',
      ],
      faq: [
        { q: 'Why do my brakes squeal?', a: 'Most often the pads are getting thin and a small wear indicator is touching the disc. Have the pads checked soon. A short squeak on a damp morning that goes away after a few stops is usually light rust and is normal.' },
        { q: 'Is it safe to drive with grinding brakes?', a: 'No. Grinding usually means the pads are worn through and metal is rubbing on the disc. Braking gets weaker and the discs get damaged. Drive slowly to a workshop and get it fixed straight away.' },
      ],
    },
    gu: {
      title: 'બ્રેક મારતા અવાજ આવે છે? કારણ અને ઉકેલ | બજરંગ મોટર્સ',
      description: 'બ્રેક મારતા ચીચીયારી, ઘસાવાનો અવાજ કે ગાડી ધ્રુજે છે? દરેક અવાજનો અર્થ, શું ચેક કરવું અને ક્યારે ઊભી રાખવી. બજરંગ મોટર્સ, રાજુલા.',
      h1: 'બ્રેકમાંથી અવાજ આવે છે? દરેક અવાજનો અર્થ',
      alt: 'બજરંગ મોટર્સ, રાજુલાના રીપેર શેડમાં ખુલ્લા બોનેટવાળી સફેદ સેડાન',
      answer: 'તીણી ચીચીયારી મોટાભાગે બતાવે છે કે બ્રેક પેડ પાતળા થઈ રહ્યા છે. ધાતુ ઘસાવાનો અવાજ એટલે પેડ ખતમ થઈ ગયા છે અને ધાતુ ધાતુને ઘસે છે: તરત ચેક કરાવો. બ્રેક સુરક્ષાનો પાર્ટ છે, નવો અવાજ ક્યારેય અવગણશો નહીં.',
      causes: [
        'બ્રેક મારતા ચીચીયારી: બ્રેક પેડ પાતળા થયા છે. ઘણા પેડમાં ચેતવણી માટે જાણીજોઈને અવાજ કરતી નાની ધાતુની પટ્ટી હોય છે.',
        'ઘસાવાનો કે ખરડાવાનો અવાજ: પેડ પૂરા ઘસાઈ ગયા, ધાતુ પર ધાતુ. આથી ડિસ્ક ઝડપથી ખરાબ થાય છે.',
        'સવારે કે વરસાદ પછી ચીં-ચીં અવાજ જે પછી બંધ થઈ જાય: ડિસ્ક પર હળવો કાટ. સામાન્ય રીતે નોર્મલ.',
        'બ્રેક મારતા ગાડી કે સ્ટીયરીંગ ધ્રુજે: અસમાન (વાંકી) બ્રેક ડિસ્ક.',
        'બ્રેક પાસે ફસાયેલી ધૂળ, રેતી કે નાનો પથ્થર.',
      ],
      check: [
        'અવાજ નોંધો: ચીચીયારી, ઘસારો કે ખટખટ, અને ફક્ત બ્રેક મારો ત્યારે જ આવે છે કે નહીં.',
        'સવારે થોડી વાર ધીમે બ્રેક માર્યા પછી બંધ થઈ જાય છે? તો મોટાભાગે ફક્ત ઉપરનો કાટ છે.',
        'બોનેટ નીચે ટાંકીમાં બ્રેક ઓઈલનું લેવલ ચેક કરો.',
        'પેડલ દબાવી જુઓ: મજબૂત લાગવું જોઈએ, નરમ કે નીચે ઉતરતું નહીં.',
      ],
      stop: [
        'ધાતુ પર ધાતુ ઘસાવાનો અવાજ.',
        'બ્રેક પેડલ નરમ લાગે, નીચે ઉતરે કે લગભગ ફ્લોર સુધી જાય.',
        'બ્રેક મારતા ગાડી જોરથી એક બાજુ ખેંચાય, કે બ્રેકની વોર્નિંગ લાઈટ ચાલુ રહે.',
      ],
      fix: [
        'ઈન્સ્પેક્શન પીટ પર ગાડી રાખીને પેડ, ડિસ્ક અને બ્રેક ઓઈલ તપાસીએ છીએ.',
        'પેડ બદલીએ છીએ, અને ડિસ્ક ઘસાયેલી કે અસમાન હોય તો તે પણ.',
        'ગાડી પાછી આપતા પહેલા બ્રેક ટેસ્ટ કરીએ છીએ.',
      ],
      faq: [
        { q: 'મારી બ્રેક ચીચીયારી કેમ કરે છે?', a: 'મોટાભાગે પેડ પાતળા થઈ રહ્યા છે અને નાની ચેતવણી પટ્ટી ડિસ્કને અડે છે. પેડ જલદી ચેક કરાવો. ભેજવાળી સવારે થોડી વાર ચીં-ચીં થાય અને થોડા બ્રેક પછી બંધ થાય, તો તે હળવો કાટ છે અને નોર્મલ છે.' },
        { q: 'ઘસાતી બ્રેક સાથે ગાડી ચલાવવી સુરક્ષિત છે?', a: 'ના. ઘસારાનો અવાજ મોટાભાગે બતાવે છે કે પેડ ખતમ થઈ ગયા છે અને ધાતુ ડિસ્કને ઘસે છે. બ્રેક નબળી પડે છે અને ડિસ્ક ખરાબ થાય છે. ધીમે ધીમે વર્કશોપ જાઓ અને તરત ઠીક કરાવો.' },
      ],
    },
  },

  {
    slug: 'car-mileage-dropping',
    published: '2026-12-21',
    updated: '2026-12-21',
    image: { src: '/media/svc-oil.webp', w: 800, h: 500, stock: true },
    services: ['oil-change', 'tyres'],
    en: {
      title: 'Car Mileage Dropping? 7 Simple Reasons & Fixes | Bajrang Motors',
      description: 'Car giving less mileage than before? Low tyre pressure, a dirty air filter or an overdue service are the usual reasons. Simple checks from Bajrang Motors, Rajula.',
      h1: 'Car mileage dropping? Check these first',
      alt: 'Checking the engine oil level with the dipstick under an open bonnet',
      answer: 'Start with the cheap things: tyre pressure, the air filter and whether the service is overdue. These three explain most mileage drops. Driving style, AC use and extra weight matter too.',
      causes: [
        'Low tyre pressure: the tyres drag, and the engine works harder.',
        'Dirty air filter, very common on dusty roads.',
        'Service overdue: old engine oil, worn spark plugs (petrol and CNG cars).',
        'Wheel alignment out, or a brake that drags slightly.',
        'Lots of short trips, idling, heavy traffic and full AC.',
        'Extra weight in the boot or on a roof carrier.',
        'Fast starts and high speed on the highway.',
      ],
      check: [
        'Measure mileage properly: fill the tank full, reset the trip meter, drive normally, fill full again and divide kilometres by litres.',
        'Check tyre pressure, cold, at the figure on the door sticker.',
        'Look in the service book: is a service or air filter change due?',
        'Empty the boot of things you do not need.',
        'Drive smoothly: gentle starts and a steady speed save fuel.',
      ],
      stop: [
        'A smell of fuel, or fuel dripping under the car.',
        'The check-engine light is on along with the mileage drop.',
      ],
      fix: [
        'A service: engine oil, oil filter, air filter, and spark plugs if due.',
        'Tyre pressure, wheel alignment and a check for dragging brakes.',
        'If the check-engine light is on, we read the fault before replacing parts.',
      ],
      faq: [
        { q: 'Does low tyre pressure really affect mileage?', a: 'Yes. Under-inflated tyres roll with more resistance, so the engine burns more fuel for the same distance. They also wear faster. Check pressure every month.' },
        { q: 'Does AC reduce mileage?', a: 'Yes, the AC takes power from the engine, so mileage drops, most in city traffic. At highway speeds, AC with the windows closed is usually better than windows open.' },
      ],
    },
    gu: {
      title: 'ગાડીની એવરેજ ઘટી ગઈ? 7 સરળ કારણ અને ઉકેલ | બજરંગ મોટર્સ',
      description: 'ગાડી પહેલા કરતાં ઓછી એવરેજ આપે છે? ઓછી હવા, ગંદું એર ફિલ્ટર કે બાકી સર્વિસ મુખ્ય કારણ હોય છે. સરળ ચેક. બજરંગ મોટર્સ, રાજુલા.',
      h1: 'ગાડીની એવરેજ ઘટી ગઈ? પહેલા આ ચેક કરો',
      alt: 'ખુલ્લા બોનેટ નીચે ડીપસ્ટીકથી એન્જિન ઓઈલનું લેવલ ચેક કરતા',
      answer: 'સસ્તી વસ્તુથી શરૂ કરો: ટાયરની હવા, એર ફિલ્ટર અને સર્વિસ બાકી છે કે નહીં. મોટાભાગે એવરેજ ઘટવાનું કારણ આ ત્રણમાંથી જ હોય છે. ચલાવવાની રીત, AC અને વધારાનું વજન પણ અસર કરે છે.',
      causes: [
        'ટાયરમાં ઓછી હવા: ટાયર ઘસડાય છે અને એન્જિનને વધુ મહેનત કરવી પડે છે.',
        'ગંદું એર ફિલ્ટર, ધૂળવાળા રસ્તા પર બહુ સામાન્ય.',
        'સર્વિસ બાકી: જૂનું એન્જિન ઓઈલ, ઘસાયેલા સ્પાર્ક પ્લગ (પેટ્રોલ અને CNG ગાડીમાં).',
        'બગડેલું વ્હીલ અલાઈનમેન્ટ, કે સહેજ ચોંટતી બ્રેક.',
        'ઘણી ટૂંકી મુસાફરી, ચાલુ ગાડીએ ઊભા રહેવું, ભારે ટ્રાફિક અને ફુલ AC.',
        'ડીકીમાં કે છત પર વધારાનું વજન.',
        'ઝડપથી ઉપાડવું અને હાઈવે પર વધુ સ્પીડ.',
      ],
      check: [
        'એવરેજ બરાબર માપો: ટાંકી ફુલ કરો, ટ્રીપ મીટર ઝીરો કરો, રોજની જેમ ચલાવો, ફરી ફુલ કરો અને કિલોમીટરને લિટરથી ભાગો.',
        'ટાયર ઠંડા હોય ત્યારે દરવાજાના સ્ટીકર પર લખેલી હવા ચેક કરો.',
        'સર્વિસ બુક જુઓ: સર્વિસ કે એર ફિલ્ટર બદલવાનો સમય થયો છે?',
        'ડીકીમાંથી બિનજરૂરી સામાન કાઢી નાખો.',
        'સરળતાથી ચલાવો: ધીમે ઉપાડવું અને એકસરખી સ્પીડ ઈંધણ બચાવે છે.',
      ],
      stop: [
        'પેટ્રોલ-ડીઝલની વાસ, કે ગાડી નીચે ઈંધણ ટપકે.',
        'એવરેજ ઘટવા સાથે ચેક-એન્જિન લાઈટ પણ ચાલુ છે.',
      ],
      fix: [
        'સર્વિસ: એન્જિન ઓઈલ, ઓઈલ ફિલ્ટર, એર ફિલ્ટર, અને સમય થયો હોય તો સ્પાર્ક પ્લગ.',
        'ટાયરની હવા, વ્હીલ અલાઈનમેન્ટ અને ચોંટતી બ્રેકની તપાસ.',
        'ચેક-એન્જિન લાઈટ ચાલુ હોય તો પાર્ટ બદલતા પહેલા ફોલ્ટ વાંચીએ છીએ.',
      ],
      faq: [
        { q: 'શું ટાયરની ઓછી હવાથી ખરેખર એવરેજ ઘટે?', a: 'હા. ઓછી હવાવાળા ટાયર વધુ ઘર્ષણથી ફરે છે, એટલે એટલા જ અંતર માટે એન્જિન વધુ ઈંધણ બાળે છે. ટાયર પણ ઝડપથી ઘસાય છે. દર મહિને હવા ચેક કરો.' },
        { q: 'શું AC થી એવરેજ ઘટે?', a: 'હા, AC એન્જિનમાંથી પાવર લે છે, એટલે એવરેજ ઘટે છે, સૌથી વધુ શહેરના ટ્રાફિકમાં. હાઈવે સ્પીડે બારીઓ બંધ રાખીને AC વાપરવું સામાન્ય રીતે બારી ખુલ્લી રાખવા કરતાં સારું છે.' },
      ],
    },
  },

  {
    slug: 'flat-tyre-what-to-do',
    published: '2026-12-21',
    updated: '2026-12-21',
    image: { src: '/media/machine-line.webp', w: 1800, h: 1421 },
    services: ['tyres', 'wheel-balancing'],
    en: {
      title: 'Flat Tyre or Puncture? What to Do (Tubeless Tips) | Bajrang Motors',
      description: 'Got a puncture or flat tyre? Stop safely, change to the spare or reach a tyre shop slowly. Tubeless tyre tips and when a tyre cannot be repaired. Bajrang Motors.',
      h1: 'Flat tyre or puncture? Do this',
      alt: 'Two tyre changer machines and an air compressor along the blue wall of Bajrang Motors, Rajula',
      answer: 'Slow down gently and stop somewhere safe, away from traffic. Put on the hazard lights. Fit the spare, or, if the tyre still holds some air, drive slowly to the nearest tyre shop. Do not drive far on a flat tyre: it destroys the tyre and can damage the rim.',
      causes: [
        'A nail, screw or sharp stone in the tread: the most common cause.',
        'A leaking valve.',
        'A bent rim that leaks air at the edge.',
        'A cut or bulge in the sidewall: this tyre cannot be repaired.',
      ],
      check: [
        'Tubeless tyre with a nail in it? Leave the nail in: it slows the leak. Drive slowly to a tyre shop.',
        'Changing the wheel: park on firm, flat ground, apply the handbrake, loosen the nuts slightly before jacking, and never put any part of your body under the car.',
        'After fitting the spare, check its pressure as soon as you can.',
        'Keep the spare filled, and keep the jack and wheel spanner in the car.',
      ],
      stop: [
        'The tyre is completely flat: do not keep driving on it.',
        'You see a cut or bulge on the side of the tyre.',
        'You are on a busy highway with no safe place to stop: move fully off the road first.',
      ],
      fix: [
        'We find the leak and repair it if it is in the tread area and safe to repair.',
        'If the sidewall is damaged, we show you why the tyre has to be replaced.',
        'After a repair or new tyre, we balance the wheel and set the right pressure.',
      ],
      faq: [
        { q: 'Can a tubeless tyre puncture be repaired?', a: 'Yes, a small hole in the tread area can usually be repaired. Damage on the sidewall or near the shoulder cannot be repaired safely, and the tyre must be replaced.' },
        { q: 'How far can I drive with a puncture?', a: 'If a tubeless tyre is losing air slowly, drive slowly, only as far as the nearest tyre shop, and check the pressure on the way. Never drive on a completely flat tyre.' },
      ],
    },
    gu: {
      title: 'ટાયર પંક્ચર થયું? શું કરવું (ટ્યુબલેસ ટીપ્સ) | બજરંગ મોટર્સ',
      description: 'ટાયર પંક્ચર કે ફ્લેટ થયું? સુરક્ષિત જગ્યાએ ઊભી રાખો, સ્પેર લગાવો કે ધીમે ટાયરની દુકાને જાઓ. ટ્યુબલેસ ટીપ્સ અને ક્યારે રીપેર ન થાય. બજરંગ મોટર્સ.',
      h1: 'ટાયર પંક્ચર થયું? આ કરો',
      alt: 'બજરંગ મોટર્સ, રાજુલાની વાદળી દીવાલ પાસે બે ટાયર ચેન્જર મશીન અને એર કોમ્પ્રેસર',
      answer: 'ધીમેથી સ્પીડ ઘટાડો અને ટ્રાફિકથી દૂર સુરક્ષિત જગ્યાએ ઊભી રાખો. હેઝાર્ડ લાઈટ ચાલુ કરો. સ્પેર લગાવો, અથવા ટાયરમાં થોડી હવા હોય તો ધીમે ધીમે નજીકની ટાયરની દુકાને જાઓ. ફ્લેટ ટાયર પર દૂર ન ચલાવો: ટાયર ખરાબ થાય છે અને રીમને નુકસાન થઈ શકે.',
      causes: [
        'ગ્રીપમાં ખીલી, સ્ક્રૂ કે ધારદાર પથ્થર: સૌથી સામાન્ય કારણ.',
        'લીક થતો વાલ્વ.',
        'વાંકું રીમ, જેની કિનારીથી હવા નીકળે.',
        'સાઈડવોલમાં કાપો કે ફુલાવો: આ ટાયર રીપેર થઈ શકતું નથી.',
      ],
      check: [
        'ટ્યુબલેસ ટાયરમાં ખીલી છે? ખીલી ન કાઢો: તેનાથી હવા ધીમે નીકળે છે. ધીમે ધીમે ટાયરની દુકાને જાઓ.',
        'વ્હીલ બદલો ત્યારે: મજબૂત, સપાટ જમીન પર ઊભી રાખો, હેન્ડબ્રેક લગાવો, જેક લગાવતા પહેલા નટ સહેજ ઢીલા કરો, અને ગાડી નીચે શરીરનો કોઈ ભાગ ન નાખો.',
        'સ્પેર લગાવ્યા પછી જલદીથી તેની હવા ચેક કરો.',
        'સ્પેરમાં હવા ભરેલી રાખો, અને જેક અને વ્હીલ પાનું ગાડીમાં રાખો.',
      ],
      stop: [
        'ટાયર પૂરું ફ્લેટ છે: તેના પર ચલાવવાનું ચાલુ ન રાખો.',
        'ટાયરની સાઈડ પર કાપો કે ફુલાવો દેખાય.',
        'ભીડવાળા હાઈવે પર ઊભા રહેવાની સુરક્ષિત જગ્યા નથી: પહેલા રસ્તાથી પૂરી બહાર નીકળો.',
      ],
      fix: [
        'લીકેજ શોધીએ છીએ, અને ગ્રીપવાળા ભાગમાં હોય અને સુરક્ષિત હોય તો રીપેર કરીએ છીએ.',
        'સાઈડવોલને નુકસાન હોય તો ટાયર કેમ બદલવું પડે તે બતાવીએ છીએ.',
        'રીપેર કે નવા ટાયર પછી વ્હીલ બેલેન્સ કરીએ છીએ અને સાચી હવા ભરીએ છીએ.',
      ],
      faq: [
        { q: 'શું ટ્યુબલેસ ટાયરનું પંક્ચર રીપેર થાય?', a: 'હા, ગ્રીપવાળા ભાગમાં નાનું કાણું સામાન્ય રીતે રીપેર થઈ જાય છે. સાઈડવોલ કે ખભા પાસેનું નુકસાન સુરક્ષિત રીતે રીપેર થતું નથી, અને ટાયર બદલવું પડે છે.' },
        { q: 'પંક્ચર સાથે કેટલું દૂર ચલાવી શકાય?', a: 'ટ્યુબલેસ ટાયરમાંથી હવા ધીમે નીકળતી હોય, તો ધીમે, ફક્ત નજીકની ટાયરની દુકાન સુધી ચલાવો અને રસ્તામાં હવા ચેક કરો. પૂરા ફ્લેટ ટાયર પર ક્યારેય ન ચલાવો.' },
      ],
    },
  },

  {
    slug: 'cng-car-problems',
    published: '2026-12-21',
    updated: '2026-12-21',
    image: { src: '/media/svc-engine.webp', w: 800, h: 500, stock: true },
    services: ['oil-change', 'car-repair'],
    en: {
      title: 'CNG Car Problems: Low Pickup, Starting & Safety | Bajrang Motors',
      description: 'CNG car with low pickup, hard starting or a gas smell? Simple causes, safety steps and maintenance tips for CNG cars, from Bajrang Motors, Rajula.',
      h1: 'CNG car problems: pickup, starting and safety',
      alt: 'Hands of a mechanic working on parts under a car bonnet',
      answer: 'A CNG car has a little less pickup on CNG than on petrol: that is normal. If pickup or starting gets worse than usual, worn spark plugs and a dirty air filter are the usual reasons. If you ever smell gas, stop, switch off and get away from the car.',
      causes: [
        'Worn spark plugs: CNG is harder on plugs than petrol, so they need changing more often.',
        'Dirty air filter.',
        'Service overdue.',
        'Low gas pressure or a fault in the CNG kit (reducer, injectors or sensors).',
      ],
      check: [
        'Is the cylinder hydro-test date on the cylinder or certificate still valid? In India CNG cylinders must be re-tested every 3 years.',
        'Does the car run fine on petrol? Then the problem is on the CNG side.',
        'Check when the spark plugs and air filter were last changed.',
        'Keep some petrol in the tank: many CNG cars start or warm up on petrol.',
      ],
      stop: [
        'Any smell of gas: switch off, no flames or smoking, open the doors and move away. Call the CNG kit fitter.',
        'A hissing sound near the cylinder or pipes.',
      ],
      fix: [
        'We service the car: spark plugs, air filter, oil and a general check.',
        'Work on the CNG kit itself, and cylinder testing, must be done by an authorised CNG kit workshop and test centre. We will tell you if that is where the fault is.',
      ],
      faq: [
        { q: 'Is low pickup normal in a CNG car?', a: 'A small drop in power on CNG compared with petrol is normal. A big drop, misfiring or jerking is not: get the spark plugs, air filter and CNG kit checked.' },
        { q: 'How often should a CNG cylinder be tested?', a: 'In India, CNG cylinders in cars must be hydro-tested every 3 years at an approved test centre. Keep the certificate in the car.' },
      ],
    },
    gu: {
      title: 'CNG ગાડીની તકલીફ: પિકઅપ, સ્ટાર્ટિંગ અને સુરક્ષા | બજરંગ મોટર્સ',
      description: 'CNG ગાડીમાં પિકઅપ ઓછું, ચાલુ થવામાં તકલીફ કે ગેસની વાસ? સરળ કારણ, સુરક્ષાના પગલાં અને CNG ગાડીની સંભાળ. બજરંગ મોટર્સ, રાજુલા.',
      h1: 'CNG ગાડીની તકલીફ: પિકઅપ, સ્ટાર્ટિંગ અને સુરક્ષા',
      alt: 'ગાડીના બોનેટ નીચે પાર્ટ્સ પર કામ કરતા મિકેનિકના હાથ',
      answer: 'CNG પર ગાડીનું પિકઅપ પેટ્રોલ કરતાં થોડું ઓછું હોય છે: તે નોર્મલ છે. જો પિકઅપ કે સ્ટાર્ટિંગ રોજ કરતાં વધુ ખરાબ થાય, તો મોટાભાગે ઘસાયેલા સ્પાર્ક પ્લગ અને ગંદું એર ફિલ્ટર કારણ હોય છે. ક્યારેય ગેસની વાસ આવે, તો ઊભી રાખો, બંધ કરો અને ગાડીથી દૂર જાઓ.',
      causes: [
        'ઘસાયેલા સ્પાર્ક પ્લગ: CNG પ્લગને પેટ્રોલ કરતાં વધુ ઘસે છે, એટલે વધુ વાર બદલવા પડે.',
        'ગંદું એર ફિલ્ટર.',
        'સર્વિસ બાકી.',
        'ગેસનું ઓછું પ્રેશર કે CNG કીટમાં ખામી (રીડ્યુસર, ઈન્જેક્ટર કે સેન્સર).',
      ],
      check: [
        'સિલિન્ડર કે સર્ટિફિકેટ પર હાઈડ્રો-ટેસ્ટની તારીખ હજુ માન્ય છે? ભારતમાં CNG સિલિન્ડર દર 3 વર્ષે ફરી ટેસ્ટ કરાવવો ફરજિયાત છે.',
        'પેટ્રોલ પર ગાડી બરાબર ચાલે છે? તો તકલીફ CNG બાજુ છે.',
        'સ્પાર્ક પ્લગ અને એર ફિલ્ટર છેલ્લે ક્યારે બદલ્યા તે ચેક કરો.',
        'ટાંકીમાં થોડું પેટ્રોલ રાખો: ઘણી CNG ગાડીઓ પેટ્રોલ પર ચાલુ થાય કે ગરમ થાય છે.',
      ],
      stop: [
        'ગેસની કોઈપણ વાસ: બંધ કરો, આગ કે બીડી-સિગારેટ નહીં, દરવાજા ખોલો અને દૂર જાઓ. CNG કીટ ફીટરને ફોન કરો.',
        'સિલિન્ડર કે પાઈપ પાસે સિસકારાનો અવાજ.',
      ],
      fix: [
        'ગાડીની સર્વિસ કરીએ છીએ: સ્પાર્ક પ્લગ, એર ફિલ્ટર, ઓઈલ અને સામાન્ય તપાસ.',
        'CNG કીટનું કામ અને સિલિન્ડર ટેસ્ટિંગ અધિકૃત CNG કીટ વર્કશોપ અને ટેસ્ટ સેન્ટરમાં જ થવું જોઈએ. ખામી ત્યાં હોય તો અમે તમને જણાવીશું.',
      ],
      faq: [
        { q: 'શું CNG ગાડીમાં ઓછું પિકઅપ નોર્મલ છે?', a: 'પેટ્રોલની સરખામણીએ CNG પર થોડો ઓછો પાવર નોર્મલ છે. પણ પાવર ઘણો ઘટે, મિસફાયર થાય કે ઝટકા લાગે તો નોર્મલ નથી: સ્પાર્ક પ્લગ, એર ફિલ્ટર અને CNG કીટ ચેક કરાવો.' },
        { q: 'CNG સિલિન્ડર કેટલા સમયે ટેસ્ટ કરાવવો?', a: 'ભારતમાં ગાડીના CNG સિલિન્ડરનો દર 3 વર્ષે માન્ય ટેસ્ટ સેન્ટરમાં હાઈડ્રો-ટેસ્ટ કરાવવો ફરજિયાત છે. સર્ટિફિકેટ ગાડીમાં રાખો.' },
      ],
    },
  },
].map(withShort);

// Section labels in both languages.
export const problemLabels = {
  en: {
    section: problemSection.en,
    sectionLead: 'Tap the problem your car has. Short, straight answers: the likely cause, what you can check yourself, and when to see a mechanic.',
    kicker: 'Car problem? Solved. · Bajrang Motors, Rajula',
    inShort: 'In short',
    causes: 'Most likely causes',
    check: 'What you can check yourself',
    stop: 'Stop driving and call a mechanic if',
    fix: 'How we fix it at Bajrang Motors',
    lights: 'The common lights',
    colours: [['red', 'Red', 'Stop safely as soon as you can.'], ['amber', 'Amber / yellow', 'Get it checked soon.'], ['green', 'Green / blue', 'Information only: something is switched on.']],
    means: 'What it means',
    todo: 'What to do',
    share: 'Share on WhatsApp',
    stock: 'Illustration',
    reviewed: 'Written by the Bajrang Motors workshop, Rajula. General advice: a mechanic should inspect the car before any repair.',
  },
  gu: {
    section: problemSection.gu,
    sectionLead: 'તમારી ગાડીની તકલીફ પસંદ કરો. ટૂંકા, સીધા જવાબ: સંભવિત કારણ, તમે જાતે શું ચેક કરી શકો, અને મિકેનિક પાસે ક્યારે જવું.',
    kicker: 'ગાડીમાં તકલીફ? અહીં ઉકેલ. · બજરંગ મોટર્સ, રાજુલા',
    inShort: 'ટૂંકમાં',
    causes: 'સૌથી સંભવિત કારણ',
    check: 'તમે જાતે શું ચેક કરી શકો',
    stop: 'આવું થાય તો ગાડી ઊભી રાખો અને મિકેનિકને ફોન કરો',
    fix: 'બજરંગ મોટર્સમાં અમે કેવી રીતે ઠીક કરીએ છીએ',
    lights: 'સામાન્ય લાઈટ',
    colours: [['red', 'લાલ', 'જલદીથી સુરક્ષિત જગ્યાએ ઊભી રાખો.'], ['amber', 'પીળી / નારંગી', 'જલદી ચેક કરાવો.'], ['green', 'લીલી / વાદળી', 'ફક્ત માહિતી: કંઈક ચાલુ છે.']],
    means: 'અર્થ',
    todo: 'શું કરવું',
    share: 'WhatsApp પર શેર કરો',
    stock: 'ઉદાહરણ ફોટો',
    reviewed: 'બજરંગ મોટર્સ વર્કશોપ, રાજુલા દ્વારા લખાયેલું. સામાન્ય સલાહ: કોઈપણ રીપેર પહેલા મિકેનિકે ગાડી તપાસવી જોઈએ.',
  },
};
