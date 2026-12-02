import type { APIRoute } from 'astro';
import { Resvg } from '@resvg/resvg-js';
import { readFileSync } from 'node:fs';

export const GET: APIRoute = () => {
  const svg = readFileSync('public/favicon.svg', 'utf8').replace('rx="7"', 'rx="0"');
  return new Response(new Resvg(svg, { fitTo: { mode: 'width', value: 180 } }).render().asPng(), { headers: { 'Content-Type': 'image/png' } });
};
