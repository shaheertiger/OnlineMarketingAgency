// ─────────────────────────────────────────────────────────────────────────────
// Site-wide facts. Every value here is a confirmed business fact.
// Unconfirmed facts live in src/config/owner.ts (and docs/owner-inputs.md).
// ─────────────────────────────────────────────────────────────────────────────

/** Canonical host: https, www (matches the Vercel domain setup), trailing slash on every page URL. */
export const SITE_URL = 'https://www.onlinemarketingagency.ca';

/**
 * Lead forms. Every form posts to our own relay, /api/lead (api/lead.js), which
 * answers the visitor at once and forwards the lead to formsubmit.co in the
 * background. formsubmit is slow (55–67 seconds per submission when tested),
 * too slow for a browser to wait on.
 *
 * To change the inbox: update FORMSUBMIT_URL here AND in api/lead.js (the build
 * check fails if they differ). formsubmit emails an activation link the first
 * time a new address receives a submission.
 */
export const FORMSUBMIT_URL = 'https://formsubmit.co/shaheertiger1@gmail.com';
export const FORM_ENDPOINT = '/api/lead';

/** Where people land after a successful submission. */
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
