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
