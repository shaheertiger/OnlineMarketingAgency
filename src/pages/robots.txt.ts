import type { APIRoute } from 'astro';
import { SITE_URL } from '../config/site';

// All crawlers allowed (Googlebot, Bingbot, AI search bots). /thank-you/ is NOT
// blocked here on purpose: it carries a noindex meta tag, which crawlers must
// be able to fetch to see.
export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
