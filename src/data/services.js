// ─────────────────────────────────────────────────────────────────────────────
// SERVICES — rendered into the interactive "Service Explorer".
//
// source:  'signboard'      → painted on the garage's roadside board (verified)
//          'previous-site'  → listed on the owner's previous website (confirm)
// gu:      Gujarati title, short chip label, zone, body and signs (language switch).
// image:   illustration for the panel. Licensed stock photo (Wikimedia Commons), NOT taken at
//          the garage, so the panel labels it "Illustration". Credits: credits.html.
// hotspot: position on the car photo, in its pixel coordinates
//          (2284 × 1219, see src/components/car.js).
// ─────────────────────────────────────────────────────────────────────────────

export const services = [
  {
    id: 'alignment',
    gu: {"title": "કોમ્પ્યુટરાઈઝડ 3D વ્હીલ એલાઈમેન્ટ", "chip": "3D વ્હીલ એલાઈમેન્ટ", "zone": "આગળનું વ્હીલ", "body": "એલાઈમેન્ટ મશીનના કેમેરા દરેક વ્હીલ પર લગાવેલા ટાર્ગેટ વાંચે છે અને વ્હીલ કયા એંગલ પર છે તે માપે છે. વ્હીલ લાઈનમાં ન હોય તો ગાડી એક બાજુ ખેંચાય છે અથવા ટાયર એક કિનારીથી ઘસાય છે.", "signs": ["ગાડી ડાબે કે જમણે ખેંચાય", "સ્ટીયરીંગ વાંકું રહે", "ટાયર એક બાજુથી ઘસાય"]},
    image: '/media/svc-alignment.webp', // stock illustration, see credits.html
    imageAlt: 'A wheel alignment clamp and dotted target fixed to a car wheel on an alignment ramp.',
    title: 'Computerised 3D Wheel Alignment',
    zone: 'Front wheel',
    source: 'signboard',
    hotspot: { x: 1106, y: 978 },
    body: 'Cameras on the alignment rig read targets clamped to each wheel and measure the angles the wheels sit at. Out-of-line wheels are a common reason a car pulls to one side or wears a tyre on one edge.',
    signs: ['Car pulls left or right', 'Steering wheel off-centre', 'Tyre worn on one edge'],
  },
  {
    id: 'balancing',
    gu: {"title": "કોમ્પ્યુટરાઈઝડ વ્હીલ બેલેન્સીંગ", "chip": "વ્હીલ બેલેન્સીંગ", "zone": "પાછળનું વ્હીલ", "body": "દરેક વ્હીલને બેલેન્સીંગ મશીન પર ફેરવવામાં આવે છે, જે બરાબર બતાવે છે કે નાના વજન ક્યાં લગાવવા. અનબેલેન્સ વ્હીલ સામાન્ય રીતે સ્પીડમાં ધ્રુજારી રૂપે દેખાય છે.", "signs": ["સ્પીડમાં સ્ટીયરીંગ ધ્રુજે", "સીટ કે ફ્લોરમાં ધ્રુજારી", "નવા ટાયર નખાવ્યા પછી"]},
    image: '/media/svc-balancing.webp', // stock illustration, see credits.html
    imageAlt: 'A wheel balancing machine with a tyre mounted beside its control panel.',
    title: 'Computerised Wheel Balancing',
    zone: 'Rear wheel',
    source: 'signboard',
    hotspot: { x: 172, y: 738 },
    body: 'Each wheel is spun on a balancing machine, which shows exactly where small correction weights need to go. An unbalanced wheel usually shows up as vibration at speed.',
    signs: ['Steering shakes at speed', 'Seat or floor vibration', 'After fitting new tyres'],
  },
  {
    id: 'tyres',
    gu: {"title": "ટાયર બદલવા", "chip": "ટાયર બદલવા", "zone": "ટાયર", "body": "વર્કશોપમાં ટાયર ચેન્જર મશીન પર ટાયર કાઢવામાં અને ફીટ કરવામાં આવે છે. નવું ટાયર, પંક્ચરની તપાસ કે વ્હીલની અદલાબદલી માટે ગાડી લઈ આવો.", "signs": ["ઘસાયેલી કે તિરાડવાળી ગ્રીપ", "ધીમું પંક્ચર", "ટાયરની સાઈડમાં ફુલાવો"]},
    image: '/media/svc-tyres.webp', // stock illustration, see credits.html
    imageAlt: 'A red tyre changer machine in a tyre shop, with racks of new tyres behind it.',
    title: 'Tyre Changing',
    zone: 'Tyres',
    source: 'signboard',
    hotspot: { x: 1010, y: 1140 },
    body: 'Tyres are removed and fitted on a tyre-changer machine in the workshop. Bring the car in for a replacement, a puncture check or a swap between wheels.',
    signs: ['Worn or cracked tread', 'Slow puncture', 'Bulge on the sidewall'],
  },
  {
    id: 'suspension',
    gu: {"title": "સસ્પેન્શન અને સ્ટીયરીંગ પાર્ટ્સ", "chip": "સસ્પેન્શન અને સ્ટીયરીંગ", "zone": "વ્હીલની આસપાસ", "body": "સસ્પેન્શન અને સ્ટીયરીંગના પાર્ટ્સની તપાસ, રિપેર અને બદલી: આ પાર્ટ્સ સવારીને સ્થિર રાખે છે અને તમે જ્યાં વાળો ત્યાં જ વ્હીલ વળે છે.", "signs": ["બમ્પ પર ખટખટ અવાજ", "ગાડી ઉછળતી કે તરતી લાગે", "ગાડીની ઊંચાઈ એકસરખી ન હોય"]},
    image: '/media/svc-suspension.webp', // stock illustration, see credits.html
    imageAlt: 'The underside of a car raised on a workshop lift, showing a wheel and the suspension.',
    title: 'Suspension & Steering Parts',
    zone: 'Wheel arch',
    source: 'previous-site',
    hotspot: { x: 1050, y: 760 },
    body: 'Inspection, repair and replacement of suspension and steering components: the parts that keep the ride settled and the wheels pointing where you steer.',
    signs: ['Knocking over bumps', 'Car feels floaty or bouncy', 'Uneven ride height'],
  },
  {
    id: 'engine',
    gu: {"title": "એન્જિન અને પાર્ટ્સ રિપેર", "chip": "એન્જિન રિપેર", "zone": "બોનેટ", "body": "એન્જિન સંબંધિત પાર્ટ્સની તપાસ અને રિપેર. તમને શું સંભળાય છે, શેની વાસ આવે છે કે ડેશબોર્ડ પર શું દેખાય છે તે જણાવો. તેનાથી તકલીફ ઝડપથી પકડાય છે.", "signs": ["વોર્નિંગ લાઈટ ચાલુ", "નવો અવાજ કે વાસ", "પાવર ઓછો લાગે"]},
    image: '/media/svc-engine.webp', // stock illustration, see credits.html
    imageAlt: 'Hands of a mechanic working on parts under a car bonnet.',
    title: 'Engine & Component Repair',
    zone: 'Bonnet',
    source: 'previous-site',
    hotspot: { x: 1650, y: 500 },
    body: 'Diagnosis and repair of engine-related components. Tell us what you hear, smell or see on the dashboard. It helps us find the problem faster.',
    signs: ['Warning light on', 'New noise or smell', 'Loss of power'],
  },
  {
    id: 'battery',
    gu: {"title": "બેટરી બદલવી", "chip": "બેટરી", "zone": "ઈલેક્ટ્રિકલ", "body": "જૂની કે નબળી બેટરીની તપાસ અને બદલી, સાથે લીક થતા કે કાટ લાગેલા ટર્મિનલ જેવી તકલીફો પણ.", "signs": ["ગાડી ધીમે ચાલુ થાય કે ન થાય", "હેડલાઈટ ઝાંખી", "ટર્મિનલ પર સફેદ પાવડર"]},
    image: '/media/svc-battery.webp', // stock illustration, see credits.html
    imageAlt: 'A mechanic in overalls working at the battery under an open car bonnet.',
    title: 'Battery Replacement',
    zone: 'Electrical',
    source: 'previous-site',
    hotspot: { x: 1470, y: 700 },
    body: 'Old or weak batteries checked and replaced, along with related issues such as leaking or corroded terminals.',
    signs: ['Slow or no start', 'Dim headlamps', 'White deposits on terminals'],
  },
  {
    id: 'oil',
    gu: {"title": "ઓઈલ, ફિલ્ટર અને કૂલન્ટ", "chip": "ઓઈલ અને ફિલ્ટર", "zone": "સર્વિસ", "body": "એન્જિન ઓઈલ બદલવું, સાથે ઓઈલ ફિલ્ટર, ડીઝલ ફિલ્ટર અને કૂલન્ટ બદલવા: એન્જિનને સ્વસ્થ રાખતું નિયમિત કામ.", "signs": ["સર્વિસ બુક મુજબ સમય થયો", "ઓઈલની વોર્નિંગ લાઈટ", "એન્જિન ગરમ થાય"]},
    image: '/media/svc-oil.webp', // stock illustration, see credits.html
    imageAlt: 'Checking the engine oil level with the dipstick under an open bonnet.',
    title: 'Oil, Filters & Coolant',
    zone: 'Service',
    source: 'previous-site',
    hotspot: { x: 1960, y: 860 },
    body: 'Engine oil changes along with oil filter, diesel filter and coolant replacement, the routine work that keeps an engine healthy.',
    signs: ['Due as per service book', 'Oil warning light', 'Engine running hot'],
  },
  {
    id: 'accident',
    gu: {"title": "અકસ્માત પછી સલાહ", "chip": "અકસ્માત પછી", "zone": "બોડી", "body": "ટક્કર લાગી? અમે ગાડી જોઈને સલાહ આપીશું કે હવે શું કરવું અને ક્યાં રિપેર કરાવવું સૌથી સારું રહેશે.", "signs": ["પેનલ કે બમ્પરમાં નુકસાન", "ટક્કર પછી ગાડી ખેંચાય", "ક્યાંથી શરૂ કરવું તે ખબર નથી"]},
    image: '/media/svc-accident.webp', // stock illustration, see credits.html
    imageAlt: 'Damaged cars inside a repair shop, one with its front end crushed.',
    title: 'Advice After an Accident',
    zone: 'Body',
    source: 'previous-site',
    hotspot: { x: 700, y: 640 },
    body: 'Had a knock? We can take a look and advise you on what needs doing next and where it is best repaired.',
    signs: ['Panel or bumper damage', 'Car pulls after impact', 'Not sure where to start'],
  },
];
