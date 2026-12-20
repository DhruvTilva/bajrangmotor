// ─────────────────────────────────────────────────────────────────────────────
// CAR-CARE GUIDES — practical, general advice tied to the workshop's real services.
// Rendered to /car-care/<slug>/ at build time (scripts/site/pages.js).
// Keep advice general and safe; never promise a diagnosis online.
// body blocks: { h2, p: [...] } | { h2, list: [...] } | { h2, checklist: [...] } | { note }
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
      'How to check tyre pressure, spot damage, rotate tyres and know when to replace them, for everyday driving and hot Gujarat summers. From Bajrang Motors, Rajula.',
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
];
