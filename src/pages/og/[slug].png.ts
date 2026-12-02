import type { APIRoute, GetStaticPaths } from 'astro';
import { PAGES, ogSlug } from '../../data/pages';
import { BRAND } from '../../config/owner';
import { h, png } from '../../lib/og';

export const getStaticPaths: GetStaticPaths = () =>
  PAGES.map((p) => ({ params: { slug: ogSlug(p.path) }, props: { page: p } }));

const LABEL: Record<string, string> = {
  home: 'Online marketing · Canada', services: 'Service', pricing: 'Pricing', tools: 'Free tool', guides: 'Guide', trust: BRAND,
};

export const GET: APIRoute = async ({ props }) => {
  const { page } = props as { page: (typeof PAGES)[number] };
  const kicker = page.section === 'tools' && page.path === '/tools/' ? 'Free tools' : LABEL[page.section];
  const title = page.title.length > 70 ? page.title.slice(0, 67) + '…' : page.title;
  const node = h('div', { width: 1200, height: 630, boxSizing: 'border-box', flexDirection: 'column', justifyContent: 'space-between', background: '#0f1b2d', padding: 72, fontFamily: 'Inter', color: '#fff' },
    h('div', { alignItems: 'center', gap: 18 },
      h('div', { width: 56, height: 56, borderRadius: 12, background: '#c8102e' }),
      h('div', { fontSize: 30, fontWeight: 800 }, BRAND)),
    h('div', { flexDirection: 'column', gap: 20 },
      h('div', { fontSize: 28, fontWeight: 800, color: '#ff8a9b', textTransform: 'uppercase', letterSpacing: 3 }, kicker),
      h('div', { fontSize: title.length > 48 ? 60 : 70, fontWeight: 800, lineHeight: 1.1 }, title)),
    h('div', { justifyContent: 'space-between', fontSize: 28, color: '#cbd5e1' },
      h('div', {}, 'Plans from $499/month (CAD)'),
      h('div', {}, '905-626-9919')));
  return new Response(await png(node, 1200, 630), { headers: { 'Content-Type': 'image/png' } });
};
