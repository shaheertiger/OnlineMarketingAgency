import { SITE_URL, PHONE, EMAIL, PRICE } from '../config/site';
import { OWNER, BRAND } from '../config/owner';
import { PAGES, type PageMeta } from '../data/pages';

export const ORG_ID = `${SITE_URL}/#organization`;
export const abs = (path: string) => (path.startsWith('http') ? path : `${SITE_URL}${path}`);

/** Full ProfessionalService/Organization node (home + /contact). */
export function organization() {
  const node: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': ['ProfessionalService', 'Organization'],
    '@id': ORG_ID,
    name: BRAND,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/logo.png`,
    image: `${SITE_URL}/og/home.png`,
    telephone: PHONE.schema,
    email: EMAIL.full,
    areaServed: { '@type': 'Country', name: 'Canada', identifier: 'CA' },
    priceRange: '$499+',
    currenciesAccepted: 'CAD',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: PHONE.schema,
      contactType: 'sales',
      areaServed: 'CA',
      availableLanguage: ['en'],
    },
    makesOffer: [
      'Google Ads management',
      'Social media marketing',
      'SEO services',
      'Facebook ads management',
    ].map((name) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name },
      priceSpecification: monthlyPrice(),
    })),
  };
  if (OWNER.address) {
    node.address = { '@type': 'PostalAddress', addressCountry: 'CA', ...OWNER.address };
  } else if (OWNER.baseTown) {
    const [locality, region] = OWNER.baseTown.split(',').map((s) => s.trim());
    node.address = { '@type': 'PostalAddress', addressLocality: locality, addressRegion: region, addressCountry: 'CA' };
  }
  const sameAs = OWNER.people.map((p) => p.linkedin).filter(Boolean);
  if (sameAs.length) node.sameAs = sameAs;
  if (OWNER.people.length) {
    node.founder = OWNER.people.map((p) => ({ '@type': 'Person', name: p.name, jobTitle: p.role }));
  }
  return node;
}

export function monthlyPrice() {
  return {
    '@type': 'UnitPriceSpecification',
    price: PRICE.monthlyFrom,
    priceCurrency: PRICE.currency,
    unitCode: 'MON',
    unitText: 'MONTH',
    referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' },
  };
}

/** Service + Offer (499 CAD / month) for a monthly service page. */
export function service(opts: { name: string; serviceType: string; path: string; description: string; monthly?: boolean }) {
  const node: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${abs(opts.path)}#service`,
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: abs(opts.path),
    areaServed: { '@type': 'Country', name: 'Canada', identifier: 'CA' },
    provider: { '@type': 'ProfessionalService', '@id': ORG_ID, name: BRAND, telephone: PHONE.schema, url: `${SITE_URL}/` },
  };
  if (opts.monthly !== false) {
    node.offers = {
      '@type': 'Offer',
      price: PRICE.monthlyFrom,
      priceCurrency: PRICE.currency,
      priceSpecification: monthlyPrice(),
      availability: 'https://schema.org/InStock',
      url: abs(opts.path),
      areaServed: 'CA',
    };
  }
  return node;
}

export function webApplication(opts: { name: string; path: string; description: string; category?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: opts.name,
    url: abs(opts.path),
    description: opts.description,
    applicationCategory: opts.category ?? 'BusinessApplication',
    operatingSystem: 'Any (runs in your web browser)',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: 0, priceCurrency: 'CAD' },
    provider: { '@id': ORG_ID, name: BRAND },
  };
}

export function faqPage(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: stripTags(f.a) },
    })),
  };
}

export function article(meta: PageMeta, extra: { headline: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: extra.headline,
    description: meta.description,
    url: abs(meta.path),
    mainEntityOfPage: abs(meta.path),
    dateModified: meta.updated,
    datePublished: meta.updated,
    image: abs(`/og/${meta.path === '/' ? 'home' : meta.path.replace(/^\/|\/$/g, '').replace(/\//g, '--')}.png`),
    publisher: { '@type': 'Organization', '@id': ORG_ID, name: BRAND, logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.png` } },
    author: OWNER.people.length
      ? { '@type': 'Person', name: OWNER.people[0].name, url: `${SITE_URL}/about/` }
      : { '@type': 'Organization', '@id': ORG_ID, name: BRAND, url: `${SITE_URL}/about/` },
  };
}

export function breadcrumbTrail(meta: PageMeta): PageMeta[] {
  if (meta.path === '/') return [];
  const trail: PageMeta[] = [PAGES[0]];
  let parentPath = meta.parent;
  if (!parentPath) {
    const segs = meta.path.split('/').filter(Boolean);
    if (segs.length > 1) parentPath = `/${segs.slice(0, -1).join('/')}/`;
  }
  if (parentPath) {
    const parent = PAGES.find((p) => p.path === parentPath);
    if (parent) trail.push(parent);
  }
  trail.push(meta);
  return trail;
}

export function breadcrumbList(meta: PageMeta) {
  const trail = breadcrumbTrail(meta);
  if (!trail.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: p.crumb,
      item: abs(p.path),
    })),
  };
}

export const stripTags = (s: string) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

/** String version of <L>: an <a> only when the target page exists. For FAQ answer strings. */
export const lnk = (href: string, text: string) =>
  PAGES.some((p) => p.path === href.split('#')[0]) ? `<a href="${href}">${text}</a>` : text;
