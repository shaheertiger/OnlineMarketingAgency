#!/usr/bin/env node
// Post-build checks. Runs after `astro build` (npm run build), so a failure
// here fails the Vercel build and blocks the deploy.
//
//   - no "TODO:" (or "PLACEHOLDER") in any rendered file
//   - every internal link resolves to a built page/file; page links end in "/"
//   - exactly one <h1> per page
//   - every indexable page is ≤ 2 clicks from the home page
//   - every money page has the lead form; every POST form posts to FORM_ENDPOINT
//   - every tel: link is tel:+19056269919
//   - HTML < 150 KB; title ≤ 60 chars; description 140–158 chars with a number
//   - canonical = https://www.onlinemarketingagency.ca + path; no inline executable JS (CSP)
// It also writes dist/build-report.md: URL | title | H1 | first sentence | target | words.

import { readFileSync, readdirSync, statSync, existsSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
const SITE = 'https://www.onlinemarketingagency.ca';
const siteTs = readFileSync('src/config/site.ts', 'utf8');
const FORM_ENDPOINT = siteTs.match(/export const FORM_ENDPOINT = '([^']+)'/)[1];
const FORMSUBMIT_URL = siteTs.match(/export const FORMSUBMIT_URL = '([^']+)'/)[1];
const relaySrc = readFileSync('api/lead.js', 'utf8');
const relayUrl = relaySrc.match(/const FORMSUBMIT_URL = '([^']+)'/)?.[1];
const TEL = 'tel:+19056269919';

// Registry (parsed from source so this script needs no TS toolchain).
const reg = readFileSync('src/data/pages.ts', 'utf8');
const registry = [...reg.matchAll(/\{\s*path: '([^']+)',([\s\S]*?)\n  \},/g)].map((m) => {
  const body = m[2];
  return {
    path: m[1],
    target: (body.match(/target: '([^']*)'/) || [])[1] || '',
    money: /money: true/.test(body),
  };
});

const errors = [];
const warn = [];
const err = (page, msg) => errors.push(`${page}: ${msg}`);
if (relayUrl !== FORMSUBMIT_URL) err('api/lead.js', `FORMSUBMIT_URL ${relayUrl} ≠ src/config/site.ts ${FORMSUBMIT_URL}`);

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
const files = walk(DIST);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const toPath = (f) => {
  const r = '/' + relative(DIST, f).replace(/\\/g, '/');
  return r.endsWith('/index.html') ? r.slice(0, -'index.html'.length) : r;
};

const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ');
const text = (html) => decode(html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

// 1. TODO in any text output
for (const f of files.filter((f) => /\.(html|xml|txt)$/.test(f))) {
  const s = readFileSync(f, 'utf8');
  if (/TODO:/.test(s)) err(toPath(f), 'contains "TODO:"');
  if (/PLACEHOLDER/.test(s)) err(toPath(f), 'contains "PLACEHOLDER"');
}

const pages = {};
for (const f of htmlFiles) {
  const path = toPath(f);
  if (path === '/404.html') continue;
  const html = readFileSync(f, 'utf8');
  pages[path] = html;
}

// Registry coverage
for (const p of Object.keys(pages)) if (!registry.find((r) => r.path === p)) err(p, 'built page is not in src/data/pages.ts');
for (const r of registry) if (!pages[r.path]) err(r.path, 'in registry but not built');

const exists = (href) => {
  const clean = href.split('#')[0].split('?')[0];
  if (clean.endsWith('/')) return existsSync(join(DIST, clean, 'index.html'));
  return existsSync(join(DIST, clean));
};

const links = {};
const report = [];
for (const [path, html] of Object.entries(pages)) {
  const meta = registry.find((r) => r.path === path) || {};
  const noindex = /<meta name="robots" content="noindex/.test(html);

  // size
  const kb = Buffer.byteLength(html) / 1024;
  if (kb > 150) err(path, `HTML is ${kb.toFixed(0)} KB (> 150 KB)`);

  // h1
  const h1s = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)];
  if (h1s.length !== 1) err(path, `${h1s.length} <h1> tags (need exactly 1)`);

  // title + description
  const title = decode((html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '');
  const desc = decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
  if (!title) err(path, 'missing <title>');
  if ([...title].length > 60) err(path, `title is ${[...title].length} chars (> 60): ${title}`);
  if (!noindex) {
    const dl = [...desc].length;
    if (dl < 140 || dl > 158) err(path, `description is ${dl} chars (need 140–158)`);
    if (!/\d/.test(desc)) err(path, 'description has no number');
  }

  // canonical
  const canon = (html.match(/<link rel="canonical" href="([^"]+)"/) || [])[1];
  if (canon !== SITE + path) err(path, `canonical ${canon} ≠ ${SITE + path}`);

  // inline executable scripts (CSP: script-src 'self')
  for (const m of html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>/g)) {
    if (!/type="application\/ld\+json"/.test(m[1])) err(path, 'inline executable <script> (breaks CSP)');
  }
  if (/\son[a-z]+="/i.test(html.replace(/<script[\s\S]*?<\/script>/g, ''))) err(path, 'inline event handler attribute (breaks CSP)');

  // links
  const hrefs = [...html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/g)].map((m) => decode(m[1]));
  links[path] = new Set();
  for (const h of hrefs) {
    if (h.startsWith('tel:')) {
      if (h !== TEL) err(path, `bad phone link ${h}`);
      continue;
    }
    if (h.startsWith(SITE)) err(path, `absolute internal link ${h} (use a relative path)`);
    if (!h.startsWith('/') || h.startsWith('//')) continue;
    if (!exists(h)) err(path, `broken internal link ${h}`);
    const clean = h.split('#')[0].split('?')[0];
    const isPage = !/\.[a-z0-9]+$/i.test(clean);
    if (isPage && !clean.endsWith('/')) err(path, `page link without trailing slash ${h}`);
    if (isPage) links[path].add(clean);
  }

  // forms
  const forms = [...html.matchAll(/<form([^>]*)>/g)];
  for (const m of forms) {
    if (/method="POST"/i.test(m[1])) {
      const action = (m[1].match(/action="([^"]+)"/) || [])[1];
      if (action !== FORM_ENDPOINT) err(path, `form action ${action} ≠ FORM_ENDPOINT`);
    }
  }
  const hasLeadForm = /<form[^>]*class="lead-form/.test(html);
  if (meta.money && !hasLeadForm) err(path, 'money page without the lead form');
  if (hasLeadForm) {
    for (const f of ['_subject', '_template', '_honey', 'page', 'name', 'email']) {
      if (!new RegExp(`name="${f}"`).test(html)) err(path, `lead form missing field ${f}`);
    }
  }

  // report row
  const main = (html.match(/<main[^>]*>([\s\S]*?)<\/main>/) || [])[1] || html;
  const mainText = text(main.replace(/<form[\s\S]*?<\/form>/g, ' '));
  const words = mainText.split(/\s+/).filter(Boolean).length;
  const h1 = h1s[0] ? text(h1s[0][1]) : '';
  const afterH1 = h1s[0] ? main.slice(main.indexOf(h1s[0][0]) + h1s[0][0].length) : '';
  const firstP = text((afterH1.match(/<p[^>]*>([\s\S]*?)<\/p>/) || [])[1] || '');
  const firstSentence = (firstP.match(/^.*?[.!?](\s|$)/) || [firstP])[0].trim();
  report.push({ path, title, h1, firstSentence, target: meta.target || '', words, kb: kb.toFixed(0), noindex });
}

// Depth ≤ 2 from home
const depth = { '/': 0 };
let frontier = ['/'];
for (let d = 1; d <= 3 && frontier.length; d++) {
  const next = [];
  for (const p of frontier) for (const l of links[p] || []) if (depth[l] === undefined) { depth[l] = d; next.push(l); }
  frontier = next;
}
for (const r of report) {
  if (r.noindex) continue;
  if (depth[r.path] === undefined || depth[r.path] > 2) err(r.path, `click depth ${depth[r.path] ?? '∞'} from home (max 2)`);
  r.depth = depth[r.path];
}

// Report
const esc = (s) => String(s).replace(/\|/g, '\\|');
const md = [
  '# Build report',
  '',
  `Generated ${new Date().toISOString()} · ${report.length} pages · form endpoint: ${FORM_ENDPOINT}`,
  '',
  '| URL | Title | H1 | First sentence | Target query | Words | KB | Depth |',
  '|---|---|---|---|---|---|---|---|',
  ...report
    .sort((a, b) => a.path.localeCompare(b.path))
    .map((r) => `| ${r.path}${r.noindex ? ' (noindex)' : ''} | ${esc(r.title)} | ${esc(r.h1)} | ${esc(r.firstSentence)} | ${esc(r.target)} | ${r.words} | ${r.kb} | ${r.depth ?? '-'} |`),
  '',
].join('\n');
writeFileSync('build-report.md', md); // not in dist: keeps target queries off the public site

console.log('\nPage report (words / KB / depth):');
for (const r of report) console.log(`  ${r.path.padEnd(48)} ${String(r.words).padStart(5)} w  ${r.kb.padStart(3)} KB  d${r.depth ?? '-'}${r.noindex ? '  noindex' : ''}`);
for (const w of warn) console.warn('WARN ' + w);
if (errors.length) {
  console.error(`\n✗ Build checks failed (${errors.length}):`);
  for (const e of errors) console.error('  - ' + e);
  process.exit(1);
}
console.log(`\n✓ Build checks passed: ${report.length} pages. Report: build-report.md`);
