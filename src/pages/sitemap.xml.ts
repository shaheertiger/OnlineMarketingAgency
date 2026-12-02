import type { APIRoute } from 'astro';
import { PAGES } from '../data/pages';
import { SITE_URL } from '../config/site';

// lastmod = the page's real `updated` date from the registry. noindex pages are excluded.
export const GET: APIRoute = () => {
  const urls = PAGES.filter((p) => !p.noindex)
    .map((p) => `  <url><loc>${SITE_URL}${p.path}</loc><lastmod>${p.updated}</lastmod></url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
