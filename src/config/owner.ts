// ─────────────────────────────────────────────────────────────────────────────
// OWNER INPUTS: facts only the owner can confirm. See docs/owner-inputs.md.
//
// Every value is `null` until confirmed. Components HIDE anything that is null
// (they never print placeholder text), so the site is always publishable.
// Fill a value in here and the matching section appears on every page that
// uses it. The build fails if any rendered page contains the text "TODO:".
// ─────────────────────────────────────────────────────────────────────────────

export interface Person {
  name: string;
  role: string;
  /** Path under /public, e.g. '/images/shaheer.jpg' (square, at least 400px). */
  photo: string | null;
  linkedin: string | null;
  /** Short first-person bio for /about (2–4 sentences, real facts only). */
  bio: string | null;
}

export interface CaseStudy {
  slug: string;
  title: string;
  industry: string;
  /** "Client name" or "Anonymised (with permission)". */
  client: string;
  services: string[];
  period: string; // e.g. 'March–August 2026'
  summary: string;
  results: { metric: string; before: string; after: string }[];
  /** ISO date the case study was published on this site. */
  published: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  business: string;
  permission: true;
}

export interface Inclusions {
  /** Rows for the "What's included at $499" table: [item, detail]. */
  rows: [string, string][];
}

export const OWNER = {
  /** Brand name. Until confirmed, the site uses the domain as its name. */
  brandName: null as string | null,

  /**
   * Base town. If confirmed as Milton, set to 'Milton, Ontario'. It then shows
   * ONLY in the footer, /contact and the schema as
   * "Based in Milton, Ontario, serving businesses across Canada".
   */
  baseTown: null as string | null,

  /** Public street address (only if the owner wants it public). */
  address: null as null | {
    streetAddress: string;
    addressLocality: string;
    addressRegion: string; // e.g. 'ON'
    postalCode: string;
  },

  /** The real person(s) behind the business. Empty = trust strip shows no person. */
  people: [] as Person[],

  /**
   * Show "Founded by Shaheer Ali Khan" on /about only, linking to
   * shaheeralikhan.com. Set to true ONLY if the same person runs both sites.
   */
  foundedByShaheerAliKhan: false,

  /** What's included at $499/month, per service. null = table hidden. */
  inclusions: {
    googleAds: null as Inclusions | null,
    socialMedia: null as Inclusions | null,
    seo: null as Inclusions | null,
    facebookAds: null as Inclusions | null,
  },

  /** e.g. 'Month to month' or '3-month minimum'. null = not stated anywhere. */
  minimumTerm: null as string | null,

  /**
   * Is ad spend included in the $499 or paid separately to Google/Meta?
   * 'separate' | 'included' | null (null = the "ad spend vs management fee"
   * section is hidden on the ads pages).
   */
  adSpend: null as null | 'separate' | 'included',

  /**
   * Website design pricing. null = "fixed quote" wording only, no number.
   * Example: { model: 'one-time', from: 1500, label: 'From $1,500 one-time' }
   */
  websitePrice: null as null | { model: 'one-time' | 'monthly'; from: number; label: string },

  /** Reply-time promise, e.g. 'within 1 business day'. null = "We'll reply soon". */
  replyTime: null as string | null,

  /** Free audit turnaround, e.g. '3 business days'. null = no promise shown. */
  auditTurnaround: null as string | null,

  /** Booking link (Calendly etc.). null = no booking button anywhere. */
  bookingUrl: null as string | null,

  /** Real, permissioned case studies. The ONLY proof allowed on the site. */
  caseStudies: [] as CaseStudy[],

  /** Real testimonials with written permission. None until supplied. */
  testimonials: [] as Testimonial[],
};

export const BRAND = OWNER.brandName ?? 'OnlineMarketingAgency.ca';
export const hasCaseStudies = () => OWNER.caseStudies.length > 0;
