// ─────────────────────────────────────────────────────────────────────────────
// Site-wide facts. Every value here is a confirmed business fact.
// Unconfirmed facts live in src/config/owner.ts (and docs/owner-inputs.md).
// ─────────────────────────────────────────────────────────────────────────────

/** Canonical host: https, non-www, trailing slash on every page URL. */
export const SITE_URL = 'https://onlinemarketingagency.ca';

/**
 * Where every lead form posts. ONE value for the whole site.
 * After the first test submission, formsubmit.co emails an activation link.
 * Once activated, replace this with the random alias formsubmit gives you,
 * e.g. 'https://formsubmit.co/abc123def456...'. The build check verifies that
 * every <form> on the site posts here.
 */
export const FORM_ENDPOINT = 'https://formsubmit.co/shaheertiger1@gmail.com';

/** Where formsubmit sends people after a successful submission. */
export const THANK_YOU_URL = `${SITE_URL}/thank-you/`;

export const PHONE = {
  display: '905-626-9919',
  e164: '+19056269919',
  href: 'tel:+19056269919',
  schema: '+1-905-626-9919',
} as const;

/** Email is split so it never appears as one string in page HTML (scrapers). */
export const EMAIL = {
  user: 'shaheertiger1',
  domain: 'gmail.com',
  /** Full address: used ONLY in JSON-LD schema (home + /contact), as requested. */
  full: 'shaheertiger1@gmail.com',
  /** Human-readable plain-text fallback for /contact when JS is off. */
  fallback: 'shaheertiger1 (at) gmail (dot) com',
} as const;

export const PRICE = {
  monthlyFrom: 499,
  currency: 'CAD',
  label: '$499/month',
  short: '$499/mo',
} as const;

/** Monthly services that start at $499/month (confirmed). Website design is NOT one of them. */
export const MONTHLY_SERVICES = [
  { name: 'Google Ads management', href: '/google-ads-management/', short: 'Google Ads' },
  { name: 'Social media marketing', href: '/social-media-management/', short: 'Social media' },
  { name: 'SEO services', href: '/seo-services/', short: 'SEO' },
  { name: 'Facebook ads management', href: '/facebook-ads-management/', short: 'Facebook ads' },
] as const;

export const ALL_SERVICES = [
  ...MONTHLY_SERVICES,
  { name: 'Website design', href: '/website-design/', short: 'Websites' },
] as const;

/** IndexNow key (file lives at /public/<key>.txt). */
export const INDEXNOW_KEY = '87e5a7420ea343ec86bbd7af3b39ada9';
