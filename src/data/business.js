// ─────────────────────────────────────────────────────────────────────────────
// BUSINESS DETAILS — the single place to edit contact info, hours and links.
// Values are injected into index.html at build time ({{tokens}}) and read by JS.
//
// `verified` notes where each detail came from, so it's clear what still needs
// confirming with the owner before going live.
// ─────────────────────────────────────────────────────────────────────────────

// ── The site's public address. Replace YOUR-DOMAIN once the domain is bought
// (e.g. 'https://bajrangmotor.com' or 'https://bajrangmotor.in'). No trailing slash.
// Every absolute URL (canonical, Open Graph, JSON-LD, sitemap.xml, robots.txt) is built from it.
export const SITE_URL = 'https://YOUR-DOMAIN';

const phones = [
  // Verified: painted on the roadside signboard (image/IMG_20261107_152741698.jpg) and on the previous site.
  { display: '+91 98259 52459', tel: '+919825952459' },
  { display: '+91 99091 90316', tel: '+919909190316' },
];

const mapsQuery = encodeURIComponent('Bajrang Motors, Jafrabad Road, Rajula, Gujarat 365560');
// Exact pin of the Google Maps listing (taken from the map embed used on the previous site).
const mapPin = '21.017625,71.4359626';

export const business = {
  name: 'Bajrang Motors',
  nameGujarati: 'બજરંગ મોટર્સ',
  nameHindi: 'बजरंग मोटर्स',

  // Provided by the owner. Shown in the hero badge, the garage section and the footer.
  legacy: {
    years: 25, // shown as "25+"
    tagline: "Rajula's oldest & most trusted garage",
  },

  // As written on the Google Maps listing (confirmed by the owner, Dec 2026).
  address: {
    street: 'Jafrabad Road, Bus Stand to Hindorana Chokadi',
    landmark: 'Near Gigev Marbal',
    city: 'Rajula',
    state: 'Gujarat',
    pin: '365560', // from the previous site
    // Short location line shown in the hero and on the map.
    area: 'Jafrabad Road, Rajula',
  },

  phone: phones[0],
  phoneAlt: phones[1],

  // From the previous site — confirm the inbox is still monitored.
  email: 'bajrangmotors5046@gmail.com',

  // WhatsApp number: country code + number, digits only. Every "WhatsApp" button links to wa.me/<this>.
  whatsapp: '919825952459',

  // Coordinates of the garage, from the Google Maps embed below (!3d = latitude, !2d = longitude).
  geo: { lat: 21.0171429, lng: 71.4331066 },

  // Towns the workshop serves (used in the structured data).
  areaServed: ['Rajula', 'Jafrabad', 'Hindorana', 'Dungar'],
  district: 'Amreli',

  // Gujarati versions for the language switch (src/i18n/gu.js). Update them with the English ones.
  gu: {
    name: 'બજરંગ મોટર્સ',
    street: 'જાફરાબાદ રોડ, બસ સ્ટેન્ડથી હિંડોરણા ચોકડી',
    landmark: 'Gigev Marbal પાસે',
    city: 'રાજુલા',
    state: 'ગુજરાત',
    area: 'જાફરાબાદ રોડ, રાજુલા',
    tagline: 'રાજુલાનું સૌથી જૂનું અને ભરોસાપાત્ર ગેરેજ',
    days: 'સોમવાર – શનિવાર',
    time: 'સવારે 8:00 – રાત્રે 8:00',
    hoursNote: 'રવિવારે અડધો દિવસ · આવતા પહેલા ફોન કરો',
  },

  hours: {
    // Weekday timings from the previous site; Sunday confirmed by the owner.
    days: 'Monday – Saturday',
    time: '8:00 am – 8:00 pm',
    sunday: 'Sunday half day',
  },

  links: {
    directions: `https://www.google.com/maps/dir/?api=1&destination=${mapPin}`,
    maps: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.388319481784!2d71.43310661338731!3d21.01714289355416!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be24561b9f1872b%3A0x3992109ef3d64f01!2sBAJRANG%20MOTORS!5e0!3m2!1sen!2sin!4v1655902915766!5m2!1sen!2sin',
    justdial:
      'https://www.justdial.com/Rajula/Bajrang-Motors-Opposite-Balkrishna-School-Hindorna/9999P2792-2792-220402174139-A9B8_BZDET',
    facebook: 'https://www.facebook.com/profile.php?id=100064946431542',
    // Hosted enquiry form from the previous site (formsubmit.co).
    enquiryForm: 'https://formsubmit.co/el/jafuta',
  },

  // Google review link. Best: the owner's "Ask for reviews" link from Google Business Profile
  // (https://g.page/r/…/review). Until then it opens the Google Maps listing.
  reviewUrl: '',

  // Measurement. Leave empty to load nothing.
  //   ga4: Google Analytics 4 measurement id, e.g. 'G-XXXXXXXXXX'
  //   google / bing: the content="" value of each site-verification meta tag
  analytics: { ga4: '' },
  verification: { google: '', bing: '' },

  // IndexNow key (public by design: it is served as /<key>.txt). Used by `npm run indexnow`.
  indexNowKey: '7c1e5b2a9f3d4e8b6a0c2d4f6e8a1b3c',

  developer: { name: 'Byte Crafter', url: 'https://www.github.com/DhruvTilva' },
};

export const whatsappUrl = business.whatsapp ? `https://wa.me/${business.whatsapp}` : '';

export const hoursNote = `${business.hours.sunday} · please call ahead`;
