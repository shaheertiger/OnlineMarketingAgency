import type { APIRoute } from 'astro';
import { PAGES } from '../data/pages';
import { SITE_URL, PHONE } from '../config/site';
import { BRAND, OWNER } from '../config/owner';

const group = (section: string, title: string) => {
  const items = PAGES.filter((p) => p.section === section && !p.noindex);
  return `## ${title}\n${items.map((p) => `- [${p.title}](${SITE_URL}${p.path}): ${p.description}`).join('\n')}`;
};

export const GET: APIRoute = () => {
  const where = OWNER.baseTown ? `Based in ${OWNER.baseTown}, serving businesses across Canada.` : 'Serving businesses across Canada.';
  const body = `# ${BRAND}

> Online marketing for Canadian small and medium businesses: Google Ads management, social media marketing, SEO, Facebook ads management and website design. Monthly plans start at $499/month (CAD). ${where} Phone: ${PHONE.display}. Free marketing audit: ${SITE_URL}/free-audit/

## Key facts
- Monthly services (Google Ads, social media, SEO, Facebook ads) start at $499/month CAD.
- Website design: fixed quote.
- Area served: all of Canada.
- Market prices on this site come only from named, dated sources: ${SITE_URL}/methodology/

${group('services', 'Services')}

${group('pricing', 'Pricing and cost guides')}

${group('tools', 'Free tools')}

${group('guides', 'Guides')}

${group('trust', 'About and policies')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
