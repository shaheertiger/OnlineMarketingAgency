// ─────────────────────────────────────────────────────────────────────────────
// Site-wide facts. Every value here is a confirmed business fact.
// Unconfirmed facts live in src/config/owner.ts (and docs/owner-inputs.md).
// ─────────────────────────────────────────────────────────────────────────────

/** Canonical host: https, www (matches the Vercel domain setup), trailing slash on every page URL. */
export const SITE_URL = 'https://www.onlinemarketingagency.ca';

/**
 * Lead forms. Two providers are supported:
 *
 * 1. Web3Forms (recommended: answers in under a second). Get a free access key
 *    at https://web3forms.com (enter the inbox email; the key arrives by email)
 *    and paste it into WEB3FORMS_KEY. The key is designed to be public.
 * 2. formsubmit.co (fallback while WEB3FORMS_KEY is null). It is slow (we
 *    measured 55–66 seconds per submission), so with JavaScript on the form
 *    sends in the background and shows the thank-you page straight away.
 *    It must be activated once from the email formsubmit sends.
 *
 * The build check verifies every <form> posts to FORM_ENDPOINT.
 */
export const WEB3FORMS_KEY: string | null = null;
export const FORMSUBMIT_URL = 'https://formsubmit.co/shaheertiger1@gmail.com';
export const FORM_PROVIDER: 'web3forms' | 'formsubmit' = WEB3FORMS_KEY ? 'web3forms' : 'formsubmit';
export const FORM_ENDPOINT = WEB3FORMS_KEY ? 'https://api.web3forms.com/submit' : FORMSUBMIT_URL;
/** JSON endpoint used by the JavaScript submit. */
export const FORM_AJAX_ENDPOINT = WEB3FORMS_KEY
  ? 'https://api.web3forms.com/submit'
  : FORMSUBMIT_URL.replace('formsubmit.co/', 'formsubmit.co/ajax/');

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
