// 512×512 logo PNG for schema "logo" and the apple-touch-icon.
import type { APIRoute } from 'astro';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync } from 'node:fs';

export const GET: APIRoute = () => {
  const svg = readFileSync('public/favicon.svg', 'utf8');
  return new Response(new Resvg(svg, { fitTo: { mode: 'width', value: 512 } }).render().asPng(), { headers: { 'Content-Type': 'image/png' } });
};
