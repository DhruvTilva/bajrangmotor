// JSON-LD builders. Every page links to the same business entity (@id) so search
// engines and AI systems see one consistent Bajrang Motors, Rajula.
import { business, SITE_URL } from '../../src/data/business.js';
import { coreServices } from '../../src/data/services.js';

export const abs = (path) => `${SITE_URL}${path}`;
export const BUSINESS_ID = abs('/#business');
export const WEBSITE_ID = abs('/#website');

// Google Maps listing id (the "0x…:0x…" pair in the embed URL): its second half is the listing's CID.
const cidHex = business.links.mapEmbed.match(/!1s0x[0-9a-f]+%3A(0x[0-9a-f]+)/i)?.[1];
export const mapsListing = cidHex ? `https://maps.google.com/?cid=${BigInt(cidHex)}` : business.links.maps;

const servicePageUrl = { alignment: '/services/wheel-alignment/', balancing: '/services/wheel-balancing/', tyres: '/services/tyres/', repair: '/services/car-repair/', oil: '/services/oil-change/' };

export function businessEntity() {
  return {
    '@type': 'AutoRepair',
    '@id': BUSINESS_ID,
    name: business.name,
    alternateName: [business.nameGujarati, business.nameHindi, `${business.name} ${business.address.city}`],
    url: abs('/'),
    logo: { '@type': 'ImageObject', '@id': abs('/#logo'), url: abs('/brand/bajrang-motors-logo.png'), width: 2352, height: 480 },
    image: [
      abs('/og-image.jpg'),
      abs('/media/garage-front.webp'),
      abs('/media/garage-forecourt.webp'),
      abs('/media/alignment-rig.webp'),
      abs('/media/tyre-bay.webp'),
      abs('/media/machine-line.webp'),
    ],
    description: `${business.name} is an independent car repair workshop on Jafrabad Road, Rajula (Amreli district, Gujarat), serving Rajula for ${business.legacy.years}+ years with computerised 3D wheel alignment, wheel balancing, tyre changing and puncture repair, and general car repair and service.`,
    slogan: 'From broken to back on the road.',
    telephone: business.phone.tel,
    email: business.email,
    contactPoint: [business.phone, business.phoneAlt].map((p) => ({
      '@type': 'ContactPoint',
      telephone: p.tel,
      contactType: 'customer service',
      areaServed: 'IN',
      availableLanguage: ['gu', 'hi', 'en'],
    })),
    priceRange: '₹₹',
    currenciesAccepted: 'INR',
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${business.address.street}, ${business.address.landmark}`,
      addressLocality: business.address.city,
      addressRegion: business.address.state,
      postalCode: business.address.pin,
      addressCountry: 'IN',
    },
    geo: { '@type': 'GeoCoordinates', latitude: business.geo.lat, longitude: business.geo.lng },
    hasMap: mapsListing,
    areaServed: [
      ...business.areaServed.map((name, i) => ({ '@type': i < 2 ? 'City' : 'Place', name })),
      { '@type': 'AdministrativeArea', name: `${business.district} district` },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '08:00',
        closes: '20:00',
      },
    ],
    knowsLanguage: ['gu', 'hi', 'en'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `Car services at ${business.name}, ${business.address.city}`,
      itemListElement: coreServices.map((s) => ({
        '@type': 'Offer',
        itemOffered: { '@id': abs(`${servicePageUrl[s.id]}#service`) },
      })).concat({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', '@id': abs(`${servicePageUrl.oil}#service`), name: 'Oil change and filter replacement', url: abs(servicePageUrl.oil) },
      }),
    },
    sameAs: [business.links.facebook, business.links.justdial],
  };
}

export function serviceEntity(id, { name, description, serviceType }) {
  return {
    '@type': 'Service',
    '@id': abs(`${servicePageUrl[id]}#service`),
    name,
    description,
    serviceType,
    url: abs(servicePageUrl[id]),
    provider: { '@id': BUSINESS_ID },
    areaServed: business.areaServed.map((n) => ({ '@type': 'Place', name: n })),
  };
}

// The four core services, defined once (their own pages add more detail).
export const coreServiceEntities = () =>
  coreServices.map((s) => serviceEntity(s.id, { name: s.title, description: s.body, serviceType: s.title }));

export function websiteEntity() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: abs('/'),
    name: business.name,
    alternateName: [business.nameGujarati, `${business.name} ${business.address.city}`],
    inLanguage: ['en-IN', 'gu-IN'],
    publisher: { '@id': BUSINESS_ID },
  };
}

export function webPage({ path, name, description, type = 'WebPage', lang = 'en-IN', image, breadcrumb, extra = {} }) {
  return {
    '@type': type,
    '@id': abs(`${path}#webpage`),
    url: abs(path),
    name,
    description,
    inLanguage: lang,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': BUSINESS_ID },
    ...(image ? { primaryImageOfPage: { '@type': 'ImageObject', url: abs(image) } } : {}),
    ...(breadcrumb ? { breadcrumb: { '@id': abs(`${path}#breadcrumb`) } } : {}),
    ...extra,
  };
}

export function breadcrumbList(path, items) {
  return {
    '@type': 'BreadcrumbList',
    '@id': abs(`${path}#breadcrumb`),
    itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(url) })),
  };
}

export function faqPage(path, items) {
  return {
    '@type': 'FAQPage',
    '@id': abs(`${path}#faq`),
    mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

export function videoEntity({ uploadDate }) {
  return {
    '@type': 'VideoObject',
    '@id': abs('/#film'),
    name: 'Broken in, road-ready out: Bajrang Motors, Rajula',
    description:
      'An illustrative 24-second film: a dented white hatchback arrives at the real blue workshop of Bajrang Motors on Jafrabad Road, Rajula, is inspected and put right, and drives back onto the road. A 3D car composited onto real photographs of the workshop.',
    thumbnailUrl: [abs('/media/film/bajrang-motors-transformation-poster.jpg')],
    contentUrl: abs('/media/film/bajrang-motors-transformation.mp4'),
    uploadDate,
    duration: 'PT24S',
    publisher: { '@id': BUSINESS_ID },
    inLanguage: 'en',
  };
}

export function article(g, { path = `/car-care/${g.slug}/`, lang = 'en-IN', headline = g.h1, description = g.description } = {}) {
  return {
    '@type': 'Article',
    '@id': abs(`${path}#article`),
    headline,
    description,
    image: [abs(g.og), abs(g.image.src)],
    datePublished: g.published,
    dateModified: g.updated,
    author: { '@id': BUSINESS_ID },
    publisher: { '@id': BUSINESS_ID },
    mainEntityOfPage: { '@id': abs(`${path}#webpage`) },
    inLanguage: lang,
  };
}

export const jsonLd = (graph) =>
  `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`;
