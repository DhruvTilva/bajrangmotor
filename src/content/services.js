// ─────────────────────────────────────────────────────────────────────────────
// SERVICE PAGES — one page per service the workshop really offers.
// Rendered to /services/<slug>/ at build time (scripts/site/pages.js).
//
// Facts used here come from the roadside signboard, the workshop photographs and
// the owner's previous website. Do not add services, prices or brand
// authorisations that the owner has not confirmed.
//
// body blocks: { h2, p: [...] } | { h2, list: [...] } | { h2, steps: [...] }
// `updated`: change it when the page text changes (used in the sitemap).
// ─────────────────────────────────────────────────────────────────────────────

export const servicePages = [
  {
    slug: 'wheel-alignment',
    id: 'alignment',
    updated: '2026-12-21',
    title: '3D Wheel Alignment in Rajula | Bajrang Motors',
    description:
      'Computerised 3D wheel alignment at Bajrang Motors, Jafrabad Road, Rajula. Stop the car pulling, straighten the steering and save your tyres. Call +91 98259 52459.',
    kicker: 'Service · 3D wheel alignment',
    h1: 'Computerised 3D Wheel Alignment in Rajula',
    lead:
      'If your car pulls to one side, the steering wheel sits crooked or a tyre is wearing on one edge, the wheels are probably out of alignment. At Bajrang Motors on Jafrabad Road, Rajula, alignment is measured by a camera-based 3D machine and set back to your car maker’s figures.',
    image: { src: '/media/alignment-rig.webp', w: 1600, h: 1200, alt: '3D wheel alignment machine at Bajrang Motors, Rajula: camera beam, four wheel targets and the measuring screen on a red stand', caption: 'The 3D alignment rig in our workshop. Real photo.' },
    og: '/og/wheel-alignment.jpg',
    serviceType: 'Wheel alignment',
    body: [
      {
        h2: 'What wheel alignment actually adjusts',
        p: [
          'Alignment is not about the wheels themselves; it is about the angles they sit at. Three angles matter most. Toe is whether the front of each wheel points slightly in or out. Camber is how much the wheel leans in or out at the top. Caster is the tilt of the steering axis, which helps the steering return to centre after a turn.',
          'Each car maker publishes a range for these angles. Potholes, speed breakers, kerbs and worn suspension parts slowly push the wheels outside that range. The car still drives, but it fights itself: the tyres scrub sideways a little with every kilometre.',
        ],
      },
      {
        h2: 'Signs your car needs an alignment check',
        list: [
          'The car drifts left or right on a straight, level road.',
          'The steering wheel is off-centre when you drive straight.',
          'One edge of a tyre is wearing faster than the rest of the tread.',
          'The steering feels heavier than usual or does not return to centre.',
          'You have just fitted new tyres or replaced steering or suspension parts.',
          'The car took a hard knock from a pothole, kerb or speed breaker.',
        ],
      },
      {
        h2: 'How 3D alignment is done at Bajrang Motors',
        steps: [
          'The car is driven onto the alignment bay and the tyres are checked for pressure and obvious damage first.',
          'A target with a dotted pattern is clamped to each of the four wheels.',
          'The cameras on the rig read the targets and the screen shows toe, camber and caster for every wheel against the maker’s figures.',
          'The adjustable angles, mostly toe, are set back into range, and the steering wheel is centred.',
          'The readings are taken again to confirm the result before the car leaves the bay.',
        ],
      },
      {
        h2: 'Why it is worth doing',
        p: [
          'Correct alignment lets the tyres roll straight instead of scrubbing, so they wear evenly and last longer. The car tracks straight without constant correction, which makes long highway drives less tiring. If a worn tie-rod end or suspension bush is the real cause, the measurement shows it, and we will tell you before any part is replaced.',
          'Alignment is often done together with wheel balancing, because the two solve different problems: alignment cures pulling and uneven wear, while balancing cures shaking at speed.',
        ],
      },
    ],
    faq: [
      { q: 'How often should I get wheel alignment done?', a: 'A good rule of thumb is every 5,000 to 10,000 km, whenever you fit new tyres, and after any hard hit from a pothole or kerb. Check sooner if the car starts pulling or the steering goes off-centre.' },
      { q: 'Can alignment fix a vibrating steering wheel?', a: 'Usually not. Vibration at speed is normally an unbalanced wheel, which wheel balancing fixes. Alignment fixes pulling, an off-centre steering wheel and uneven tyre wear.' },
    ],
    related: ['wheel-balancing', 'tyres'],
    guides: ['wheel-alignment-vs-balancing'],
  },
  {
    slug: 'wheel-balancing',
    id: 'balancing',
    updated: '2026-12-21',
    title: 'Wheel Balancing in Rajula | Bajrang Motors',
    description:
      'Computerised wheel balancing at Bajrang Motors, Rajula. Removes steering and seat vibration at highway speed. Jafrabad Road, open Mon–Sat. Call +91 98259 52459.',
    kicker: 'Service · Wheel balancing',
    h1: 'Computerised Wheel Balancing in Rajula',
    lead:
      'A shake in the steering wheel or seat that appears at 60–80 km/h and grows with speed is the classic sign of an unbalanced wheel. Bajrang Motors balances wheels on a computerised balancer at our Jafrabad Road workshop in Rajula.',
    image: { src: '/media/tyre-bay.webp', w: 1200, h: 1276, alt: 'Computerised wheel balancing machine at Bajrang Motors, Rajula, with a wheel mounted on its shaft', caption: 'Our wheel balancer, with a wheel on the shaft. Real photo.' },
    og: '/og/wheel-balancing.jpg',
    serviceType: 'Wheel balancing',
    body: [
      {
        h2: 'Why wheels go out of balance',
        p: [
          'No tyre and rim is perfectly even. A few grams more rubber or metal on one side becomes a strong pulse when the wheel turns hundreds of times a minute. Balance changes when a tyre wears, after a puncture repair, when a weight falls off the rim, or when a tyre is refitted.',
        ],
      },
      {
        h2: 'Signs you need wheel balancing',
        list: [
          'The steering wheel shakes at a certain speed, often between 60 and 100 km/h.',
          'You feel vibration through the seat or the floor.',
          'You have fitted a new tyre or had a puncture repaired.',
          'Tyres show patchy, cupped wear.',
        ],
      },
      {
        h2: 'How we balance a wheel',
        steps: [
          'The wheel is taken off the car and old stones and mud are cleaned from the rim.',
          'It is mounted on the balancer shaft and the rim size is entered.',
          'The machine spins the wheel and shows exactly where, and how many grams of, correction weight are needed on each side of the rim.',
          'The weights are fixed and the wheel is spun again to confirm it reads balanced.',
        ],
      },
      {
        h2: 'What you gain',
        p: [
          'A balanced wheel rides smoothly, so the steering feels calm on the highway and the tyre wears evenly. It also takes repeated hammering off wheel bearings, suspension joints and steering parts, which are far more expensive to replace than a few balancing weights.',
          'If the car also pulls to one side, ask for a 3D wheel alignment on the same visit.',
        ],
      },
    ],
    faq: [
      { q: 'Do I need balancing after a puncture repair?', a: 'It is a good idea. Removing and refitting a tyre, or adding a patch, can change the balance of the wheel, so it is worth checking on the balancer.' },
      { q: 'Should I do balancing and alignment together?', a: 'They fix different problems, but doing both on one visit is convenient, especially with new tyres: balancing stops vibration and alignment stops pulling and uneven wear.' },
    ],
    related: ['wheel-alignment', 'tyres'],
    guides: ['wheel-alignment-vs-balancing'],
  },
  {
    slug: 'tyres',
    id: 'tyres',
    updated: '2026-12-21',
    title: 'Tyre Shop & Puncture Repair in Rajula | Bajrang Motors',
    description:
      'Tyre changing, fitting and puncture repair at Bajrang Motors, Rajula. Two tyre-changer machines, balancing and alignment in one place. Call +91 98259 52459.',
    kicker: 'Service · Tyres & punctures',
    h1: 'Tyre Changing & Puncture Repair in Rajula',
    lead:
      'Need a tyre changed, a puncture repaired or a slow leak found? Bajrang Motors on Jafrabad Road, Rajula, has two tyre-changer machines, a wheel balancer and a 3D aligner on one wall, so a new tyre can be fitted, balanced and aligned in a single visit.',
    image: { src: '/media/machine-line.webp', w: 1800, h: 1421, alt: 'Two tyre changer machines and an air compressor along the blue wall of Bajrang Motors, Rajula, with tyres stacked in front', caption: 'The tyre machine line: two tyre changers and the air compressor. Real photo.' },
    og: '/og/tyres.jpg',
    serviceType: 'Tyre changing and puncture repair',
    body: [
      {
        h2: 'Tyre services at the workshop',
        list: [
          'Tyre changing and fitting on tyre-changer machines, to avoid damaging the rim or the tyre bead.',
          'Puncture repair, including finding slow leaks.',
          'Wheel balancing after a new tyre or a repair.',
          'Swapping wheels between positions to even out wear.',
          'Air pressure checks and inflation.',
        ],
      },
      {
        h2: 'When a tyre should be replaced, not repaired',
        p: [
          'A tyre is the only part of the car touching the road, so some damage should never be repaired. A bulge or cut in the sidewall, damage close to the shoulder, a tyre that was driven a long way while flat, or tread worn down to the wear-indicator bars all mean it is time for a new tyre. If you are unsure, bring the car in and we will show you what we see.',
        ],
      },
      {
        h2: 'Signs to watch for',
        list: [
          'One tyre keeps losing pressure (a slow puncture).',
          'Cracks in the rubber, a bulge on the sidewall, or a nail or screw in the tread.',
          'Tread worn flat to the small bars in the grooves.',
          'Uneven wear on one edge, which points to an alignment problem.',
        ],
      },
      {
        h2: 'Fitting, balancing and alignment in one visit',
        p: [
          'A new tyre should be balanced before it goes back on the car, and new front tyres are the right moment for an alignment check, so the fresh tread is not scrubbed away by wrong angles. Because the tyre changers, the balancer and the 3D aligner are all at the same workshop, there is no need to go to a second place.',
        ],
      },
    ],
    faq: [
      { q: 'Can every puncture be repaired?', a: 'No. A clean hole in the tread area can usually be repaired, but cuts or bulges in the sidewall and damage near the shoulder cannot be repaired safely; the tyre has to be replaced.' },
      { q: 'How often should I check tyre pressure?', a: 'Check it at least once a month and before every long drive, when the tyres are cold. Use the pressure printed on the sticker in the driver’s door frame or in the owner’s manual.' },
    ],
    related: ['wheel-balancing', 'wheel-alignment'],
    guides: ['tyre-care-guide', 'long-drive-checklist'],
  },
  {
    slug: 'car-repair',
    id: 'repair',
    updated: '2026-12-21',
    title: 'Car Repair & Service in Rajula | Bajrang Motors',
    description:
      'Car repair and servicing in Rajula: engine work, suspension and steering, battery, oil, filters and coolant. Bajrang Motors, Jafrabad Road. Call +91 98259 52459.',
    kicker: 'Service · Car repair & service',
    h1: 'Car Repair & Service in Rajula',
    lead:
      'Bajrang Motors has repaired cars in Rajula for more than 25 years. Alongside alignment and tyres, our mechanics handle the everyday mechanical work that keeps a car reliable, on hatchbacks, sedans and SUVs from Maruti Suzuki, Hyundai, Tata, Mahindra, Toyota, Honda, Kia and other makes.',
    image: { src: '/media/engine-bay.webp', w: 1400, h: 1050, alt: 'A mechanic repairing the engine of a white sedan inside the blue-walled workshop of Bajrang Motors, Rajula', caption: 'Engine work on a customer’s sedan. Real photo.' },
    og: '/og/car-repair.jpg',
    serviceType: 'Car repair and maintenance',
    body: [
      {
        h2: 'Repairs and servicing we handle',
        list: [
          'Engine and component repair: diagnosing noises, warning lights and loss of power.',
          'Suspension and steering parts: knocking over bumps, a bouncy ride or loose steering.',
          'Battery checks and replacement, including corroded terminals.',
          'Engine oil, oil filter, diesel filter and coolant changes.',
          'Inspection from underneath on our inspection pit.',
          'Advice after an accident: what needs doing first and where it is best repaired.',
        ],
      },
      {
        h2: 'Tell us what the car is doing',
        p: [
          'The fastest repairs start with a good description. Notice when the problem happens: at speed, while braking, when turning, or only on a cold start. Listen for new noises, watch the dashboard for warning lights, and mention any smell. Bring the service book if you have one, so we can see what was done last.',
          'A small symptom caught early is usually a small job. Left alone, the same fault can damage other parts and become a far bigger bill.',
        ],
      },
      {
        h2: 'Why local drivers come to Bajrang Motors',
        list: [
          'More than 25 years of repairing cars in Rajula.',
          'Mechanical work, 3D alignment, balancing and tyres under one roof.',
          'An inspection pit for proper checks from underneath the car.',
          'On Jafrabad Road between the bus stand and Hindorana Chokadi, easy to reach from Rajula town, Jafrabad and nearby villages.',
        ],
      },
    ],
    faq: [
      { q: 'Do you repair all car brands?', a: 'We work on all common hatchbacks, sedans and SUVs, including Maruti Suzuki, Hyundai, Tata, Mahindra, Toyota, Honda and Kia. We are an independent workshop, not an authorised dealer service centre.' },
      { q: 'Do I need an appointment?', a: 'You can drive in during working hours, Monday to Saturday from 8:00 am to 8:00 pm. Calling +91 98259 52459 first helps us keep a bay free for your car.' },
    ],
    related: ['oil-change', 'wheel-alignment', 'tyres'],
    guides: ['long-drive-checklist'],
  },
  {
    slug: 'oil-change',
    id: 'oil',
    updated: '2026-12-21',
    title: 'Oil Change & Filter Replacement in Rajula | Bajrang Motors',
    description:
      'Engine oil change with oil, air, cabin and diesel filter replacement and coolant top-up at Bajrang Motors, Jafrabad Road, Rajula. Call +91 98259 52459.',
    kicker: 'Service · Oil & filters',
    h1: 'Oil Change & Filter Replacement in Rajula',
    lead:
      'Fresh engine oil and clean filters are the cheapest way to keep an engine healthy. At Bajrang Motors on Jafrabad Road, Rajula, we change engine oil and replace the oil filter, air filter, cabin (AC) filter and diesel filter, and check the coolant and other fluids while the car is with us.',
    image: { src: '/media/repair-bay.webp', w: 1000, h: 1333, alt: 'A white sedan with its bonnet open in the repair shed at Bajrang Motors, Rajula, ready for an oil and filter change', caption: 'A car in our repair shed, bonnet open. Real photo.' },
    og: '/og/oil-change.jpg',
    serviceType: 'Oil change and filter replacement',
    body: [
      {
        h2: 'What we change and check',
        list: [
          'Engine oil, in the grade your car maker specifies.',
          'Oil filter, replaced with every oil change.',
          'Air filter: a clogged one costs power and fuel, especially on dusty roads.',
          'Cabin (AC) filter: keeps dust and smells out of the car and helps the AC blow strongly.',
          'Diesel filter on diesel cars, which protects the fuel pump and injectors from dirt and water.',
          'Coolant level and condition, brake fluid, and a look for leaks underneath on our inspection pit.',
        ],
      },
      {
        h2: 'Why it matters',
        p: [
          'Engine oil lubricates and cools the moving parts inside the engine. Over time it thickens with dirt and loses its protection, and the filter that cleans it slowly clogs. Old oil means more wear, more heat and, in the end, expensive engine repairs.',
          'Air and fuel filters matter just as much on Saurashtra roads, where dust gets everywhere. A blocked air filter makes the engine work harder and use more fuel; a dirty diesel filter can cause hard starting and loss of power.',
        ],
      },
      {
        h2: 'When to get it done',
        list: [
          'At the interval in your service book or owner’s manual, by kilometres or time, whichever comes first.',
          'Sooner if the car mostly runs short trips, on dusty roads or in heavy traffic.',
          'When the oil warning light comes on, or the oil looks black and thick on the dipstick.',
          'Before a long drive, if the service is nearly due.',
        ],
      },
      {
        h2: 'How a service visit works',
        steps: [
          'Tell us the car model and bring the service book if you have one, so we use the right oil and parts.',
          'The old oil is drained and the oil filter replaced.',
          'New oil is filled to the correct level, and the air, cabin and diesel filters are checked and replaced if needed.',
          'Fluids are topped up, the car is checked for leaks, and we note the kilometre reading for your next change.',
        ],
      },
    ],
    faq: [
      { q: 'How often should engine oil be changed?', a: 'Follow the interval in your car’s service book, which depends on the engine and the oil grade. Change it sooner if the car mostly does short trips, runs on dusty roads or sits in traffic.' },
      { q: 'Do you change the air filter and AC filter too?', a: 'Yes. We replace the oil filter with every oil change and check the air filter, cabin (AC) filter and, on diesel cars, the diesel filter, replacing them when they are due or dirty.' },
    ],
    related: ['car-repair', 'tyres'],
    guides: ['long-drive-checklist'],
  },
];
