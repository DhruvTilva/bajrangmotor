// ─────────────────────────────────────────────────────────────────────────────
// CAR-CARE GUIDES — practical, general advice tied to the workshop's real services.
// Rendered to /car-care/<slug>/ at build time (scripts/site/pages.js).
// Keep advice general and safe; never promise a diagnosis online.
// body blocks: { h2, p: [...] } | { h2, list: [...] } | { h2, checklist: [...] } | { h2, table: { cols, rows } } | { note }
// ─────────────────────────────────────────────────────────────────────────────

export const guides = [
  {
    slug: 'wheel-alignment-vs-balancing',
    published: '2026-12-21',
    updated: '2026-12-21',
    title: 'Wheel Alignment vs Balancing: What’s the Difference? | Bajrang Motors',
    description:
      'Alignment fixes pulling and uneven tyre wear; balancing fixes vibration at speed. A simple guide from Bajrang Motors, Rajula, on which one your car needs.',
    h1: 'Wheel Alignment vs Wheel Balancing: What’s the Difference?',
    lead:
      'They are often said in one breath, “alignment-balancing”, but they fix two different problems. Knowing which is which helps you describe the problem and get the right job done.',
    image: { src: '/media/alignment-rig.webp', w: 1600, h: 1200, alt: 'The 3D wheel alignment rig at Bajrang Motors, Rajula' },
    og: '/og/wheel-alignment.jpg',
    body: [
      {
        h2: 'The short answer',
        list: [
          'Wheel alignment sets the angles of the wheels relative to the car and to each other. It fixes pulling to one side, an off-centre steering wheel and tyres wearing on one edge.',
          'Wheel balancing evens out the weight around each wheel and tyre. It fixes shaking in the steering wheel, seat or floor at speed.',
        ],
      },
      {
        h2: 'Alignment vs balancing at a glance',
        table: {
          cols: ['', 'Wheel alignment', 'Wheel balancing'],
          rows: [
            ['Fixes', 'Car pulling to one side, crooked steering wheel, tyres wearing on one edge', 'Shaking in the steering, seat or floor at speed'],
            ['When you feel it', 'At any speed, on a straight road', 'Mostly between 60 and 100 km/h'],
            ['What is adjusted', 'Wheel angles: toe, camber and caster', 'Weight around each wheel and tyre'],
            ['Machine used', '3D camera alignment machine, car stays on the ramp', 'Balancing machine, each wheel comes off'],
            ['Time at our workshop', 'About 30 to 45 minutes', 'About 30 minutes for four wheels'],
            ['When to do it', 'After pothole hits, new tyres, suspension work, or every 5,000 to 10,000 km', 'With every new tyre or puncture repair, or when vibration starts'],
          ],
        },
      },
      {
        h2: 'Which one does my car need?',
        p: [
          'Use the symptom as your guide. If the car drifts on a straight road or the steering sits crooked, think alignment. If the steering wheel shimmies at 60–100 km/h and smooths out above or below that speed, think balancing. Patchy, cupped wear around the tyre is usually balance; smooth wear on just the inner or outer edge is usually alignment.',
          'Some situations call for both. New tyres should always be balanced, and new front tyres are the right time to check alignment so the fresh tread is not worn away. After a hard pothole hit it is sensible to check both.',
        ],
      },
      {
        h2: 'How each job is done',
        p: [
          'For alignment, targets are clamped to all four wheels and a camera-based 3D machine measures toe, camber and caster against the car maker’s figures. The adjustable angles are then set back into range and the steering wheel is centred.',
          'For balancing, each wheel comes off the car and is spun on a balancing machine. The machine shows where small weights must be fixed on the rim, and a second spin confirms the wheel is balanced.',
        ],
      },
      {
        h2: 'How often?',
        p: [
          'A practical rule of thumb is to check alignment and balancing every 5,000 to 10,000 km, whenever tyres are changed or repaired, and after any hard knock. On rough roads, check more often. Your owner’s manual may give a specific interval for your car.',
        ],
      },
      { note: 'This is general guidance. Pulling and vibration can also come from worn suspension, steering or brake parts, which a mechanic should inspect.' },
    ],
    services: ['wheel-alignment', 'wheel-balancing'],
  },
  {
    slug: 'tyre-care-guide',
    published: '2026-12-21',
    updated: '2026-12-21',
    title: 'Tyre Care Guide: Pressure, Rotation & When to Replace | Bajrang Motors',
    description:
      'How to check tyre pressure, spot damage, rotate tyres and know when to replace them, including in hot Gujarat summers. From Bajrang Motors, Rajula.',
    h1: 'Tyre Care: Pressure, Rotation and When to Replace',
    lead:
      'Tyres carry the whole car, steer it and stop it, through four patches of rubber each about the size of your palm. A few minutes of care each month makes them safer and makes them last longer.',
    image: { src: '/media/machine-line.webp', w: 1800, h: 1421, alt: 'Tyre changer machines at Bajrang Motors, Rajula, with tyres stacked in front' },
    og: '/og/tyres.jpg',
    body: [
      {
        h2: 'Check the pressure every month',
        p: [
          'Check pressure when the tyres are cold, before driving or after the car has stood for a few hours. Use the figure on the sticker in the driver’s door frame, fuel flap or owner’s manual, not the maximum printed on the tyre sidewall. Many cars need a higher pressure when fully loaded.',
          'Under-inflated tyres flex more, run hotter, wear on both edges and use more fuel. In the heat of a Gujarat summer, that extra heat matters. Over-inflated tyres wear in the centre and grip less. Do not let air out of hot tyres to “correct” a high reading; pressure rises naturally as they warm up.',
        ],
      },
      {
        h2: 'Look for damage',
        list: [
          'Bulges or cuts on the sidewall: replace the tyre, do not drive far on it.',
          'Nails, screws or stones stuck in the tread.',
          'Cracks in the rubber, common on older tyres and cars parked in strong sun.',
          'A tyre that keeps needing air: a slow puncture or a leaking valve.',
        ],
      },
      {
        h2: 'Read the tread',
        p: [
          'Tyres have small raised bars, the tread-wear indicators, moulded into the main grooves. When the tread is worn down level with these bars, the tyre needs replacing; grip on wet roads drops sharply well before that point. Uneven wear tells a story too: one worn edge points to alignment, patchy wear points to balance or worn suspension, and wear on both edges points to low pressure.',
        ],
      },
      {
        h2: 'Rotate and balance',
        p: [
          'Front tyres usually wear faster than rear ones. Swapping positions at regular intervals, as your owner’s manual recommends, evens out the wear so all four last longer. Have the wheels balanced when tyres are changed or repaired, and check alignment when you fit new tyres.',
        ],
      },
      {
        h2: 'Do not forget the spare',
        p: [
          'Check the spare tyre’s pressure too, and make sure the jack and wheel spanner are in the car. A flat spare is no help on the road.',
        ],
      },
      { note: 'Tyres age even when they are not used. If a tyre shows cracks or you are unsure whether it is safe, have it inspected.' },
    ],
    services: ['tyres', 'wheel-balancing'],
  },
  {
    slug: 'long-drive-checklist',
    published: '2026-12-21',
    updated: '2026-12-21',
    title: 'Long Drive Car Checklist (Printable) | Bajrang Motors',
    description:
      'Printable checklist to get your car ready for a long drive: tyres, fluids, lights, battery, documents and an emergency kit. From Bajrang Motors, Rajula.',
    h1: 'Long Drive Checklist: Get Your Car Ready for the Highway',
    lead:
      'Planning a trip to the family village, a wedding or a pilgrimage? Most breakdowns on long drives start with something that could have been spotted at home. Run through this list a few days before you leave, so there is time to fix anything you find. You can print it.',
    image: { src: '/media/inspection-pit.webp', w: 1000, h: 1333, alt: 'The inspection pit at Bajrang Motors, Rajula, where cars are checked from underneath' },
    og: '/og/car-repair.jpg',
    printable: true,
    body: [
      {
        h2: 'Tyres and wheels',
        checklist: [
          'Pressure checked cold on all four tyres, at the loaded-car figure if the car will be full.',
          'Spare tyre pressure checked; jack and wheel spanner in the car.',
          'No bulges, cuts or embedded nails; tread above the wear-indicator bars.',
          'No pulling to one side or steering shake on the last drive (if there is, get alignment and balancing checked).',
        ],
      },
      {
        h2: 'Under the bonnet',
        checklist: [
          'Engine oil level between the marks on the dipstick, checked on level ground with the engine off.',
          'Coolant between MIN and MAX in the reservoir. Never open the radiator cap on a hot engine.',
          'Brake fluid at the correct level.',
          'Windscreen washer bottle filled.',
          'No fresh leaks on the ground where the car is parked.',
        ],
      },
      {
        h2: 'Battery, lights and wipers',
        checklist: [
          'The car starts easily; battery terminals clean and tight.',
          'Headlamps (low and high beam), indicators, brake lights and hazard lights working.',
          'Wiper blades clean the glass without streaking.',
          'Horn working.',
        ],
      },
      {
        h2: 'Brakes and steering',
        checklist: [
          'Brake pedal feels firm, with no grinding or squealing.',
          'The car stops straight without pulling.',
          'No new knocks or clunks over bumps.',
        ],
      },
      {
        h2: 'Documents and emergency kit',
        checklist: [
          'Driving licence, RC, insurance and PUC certificate (paper or digital).',
          'Warning triangle, torch and a basic first-aid kit.',
          'Drinking water, a charged phone and a charging cable.',
          'Your mechanic’s phone number saved.',
        ],
      },
      { note: 'If anything on this list looks wrong, have it checked before the trip rather than on the highway. Warning lights, leaks, brake problems and overheating need a mechanic.' },
    ],
    services: ['car-repair', 'tyres'],
  },
  {
    slug: 'summer-car-care',
    published: '2026-12-21',
    updated: '2026-12-21',
    title: 'Summer Car Care for Gujarat Heat: 8 Simple Tips | Bajrang Motors',
    description:
      'Keep your car safe in Gujarat’s summer heat: coolant, tyres, battery, AC and parking tips. Short, simple checks from Bajrang Motors, Rajula.',
    h1: 'Summer car care: beat the Gujarat heat',
    lead:
      'Summer in Saurashtra is hard on cars. Heat pushes up tyre pressure, drains batteries, and makes engines and AC work harder. These short checks prevent most summer breakdowns.',
    image: { src: '/media/garage-forecourt.webp', w: 1920, h: 1568, alt: 'Cars on the sunny forecourt of Bajrang Motors, Rajula, in front of its two repair bays' },
    og: '/og/summer-car-care.jpg',
    body: [
      {
        h2: 'Before the heat starts',
        list: [
          'Coolant: check the level when the engine is cold, and use proper coolant, not only water.',
          'Battery: heat is the biggest enemy of batteries. If yours is 3 years or older, get it tested.',
          'AC: if it cools less than last year, get it checked before peak summer.',
          'Wiper blades and washer fluid: dust storms need clean glass.',
        ],
      },
      {
        h2: 'Tyres in the heat',
        p: [
          'Check pressure in the morning, before driving, when the tyres are cold. Hot tyres read higher, and that is normal: do not let air out of a hot tyre. Look for cracks in the rubber, which heat and sun make worse.',
        ],
      },
      {
        h2: 'Every day',
        list: [
          'Park in shade, or use a sunshade on the windscreen.',
          'Keep an eye on the temperature gauge, especially in slow traffic.',
          'Do not leave lighters, aerosol cans, power banks or medicines in a parked car.',
          'Carry drinking water on long drives.',
        ],
      },
      { note: 'If the temperature gauge goes into the red, pull over and switch off. Do not open the radiator cap while the engine is hot.' },
    ],
    services: ['car-repair', 'tyres'],
  },
  {
    slug: 'monsoon-car-care',
    published: '2026-12-21',
    updated: '2026-12-21',
    title: 'Monsoon Car Care: Tyres, Brakes & Waterlogging Tips | Bajrang Motors',
    description:
      'Get your car ready for the monsoon: tyres, wipers, brakes, lights and what to do in waterlogged roads. Simple tips from Bajrang Motors, Rajula.',
    h1: 'Monsoon car care: drive safe in the rain',
    lead:
      'Rain cuts grip, hides potholes and can flood an engine. A few checks before June, and a few habits in the rain, keep you safe and save costly repairs.',
    image: { src: '/media/garage-front.webp', w: 1600, h: 1626, alt: 'The front of Bajrang Motors on Jafrabad Road, Rajula, with its blue shed and signboard' },
    og: '/og/monsoon-car-care.jpg',
    body: [
      {
        h2: 'Before the rains',
        list: [
          'Tyres: enough tread to clear water. Worn tyres skid easily on wet roads.',
          'Wiper blades: replace them if they streak or squeak.',
          'Brakes: get them checked if they feel weak or make noise.',
          'Lights and indicators: all working, so others can see you in heavy rain.',
          'Door and boot rubber seals: no leaks into the cabin.',
        ],
      },
      {
        h2: 'Driving in the rain',
        list: [
          'Slow down and keep double the usual distance from the car ahead.',
          'Brake gently and early. Avoid sudden steering.',
          'Turn on headlights in heavy rain; do not use hazard lights while moving.',
          'Drive slowly through puddles: they can hide deep potholes.',
        ],
      },
      {
        h2: 'Waterlogged roads',
        p: [
          'Do not drive through water you cannot see the bottom of, or water above the middle of the wheel. If you must cross, go slowly in first gear without stopping. If the engine stops in deep water, do not try to restart it: water sucked into the engine can cause serious damage. Push the car out or call for help.',
        ],
      },
      {
        h2: 'After the monsoon',
        p: [
          'Potholes knock wheels out of alignment and balance. If the car pulls or the steering shakes after the rains, get an alignment and balancing check.',
        ],
      },
      { note: 'If your car was standing in flood water, do not start it. Have it checked first.' },
    ],
    services: ['wheel-alignment', 'tyres'],
  },
];
