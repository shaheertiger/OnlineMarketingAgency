#!/usr/bin/env node
// Submit changed URLs to IndexNow (Bing, Yandex, Seznam, Naver…; Google does not use IndexNow).
// "Changed" = sitemap <lastmod> on or after --since (default: 2 days ago).
// Usage:
//   node scripts/indexnow.mjs                 # live sitemap, URLs changed in the last 2 days
//   node scripts/indexnow.mjs --since 2026-12-01
//   node scripts/indexnow.mjs --all           # every URL in the sitemap
//   node scripts/indexnow.mjs --dry-run
//   node scripts/indexnow.mjs --removed-since HEAD^   # also submit URLs removed since that commit (CI default)
//   node scripts/indexnow.mjs --urls-file docs/indexnow-removed-2026-12-03.txt   # submit just the listed paths/URLs
// Removed URLs (Dec 3, 2026, Bing Webmaster: "Notify IndexNow of dead links"): paths newly answered with
// 410 by middleware.js and deleted src/pages files. They are never in the sitemap, so without this Bing keeps
// recrawling them.
const HOST = 'www.onlinemarketingagency.ca';
const KEY = '87e5a7420ea343ec86bbd7af3b39ada9';
const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };

const since = opt('--since') ?? new Date(Date.now() - 2 * 864e5).toISOString().slice(0, 10);
const sitemapUrl = opt('--sitemap') ?? `https://${HOST}/sitemap.xml`;

const xml = await (await fetch(sitemapUrl)).text();
const entries = [...xml.matchAll(/<url><loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod><\/url>/g)].map((m) => ({ loc: m[1], lastmod: m[2] }));
const toUrl = (p) => (p.startsWith('http') ? p : `https://${HOST}${p}`);
let urls = entries.filter((e) => flag('--all') || e.lastmod >= since).map((e) => e.loc);

if (opt('--urls-file')) {
  const { readFileSync } = await import('node:fs');
  urls = [...new Set(readFileSync(opt('--urls-file'), 'utf8').split('\n').map((l) => l.trim()).filter((l) => l.startsWith('/') || l.startsWith('http')).map(toUrl))];
  console.log(`${urls.length} URLs from ${opt('--urls-file')}.`);
} else {
  console.log(`${entries.length} URLs in sitemap; ${urls.length} to submit (${flag('--all') ? 'all' : `lastmod ≥ ${since}`}).`);
}

const removedSince = opt('--removed-since');
if (removedSince && !opt('--urls-file')) {
  const { execSync } = await import('node:child_process');
  const git = (c) => { try { return execSync(c, { encoding: 'utf8', maxBuffer: 64 << 20, stdio: ['ignore', 'pipe', 'ignore'] }); } catch { return ''; } };
  const removed = new Set();
  // Paths newly retired with 410 in middleware.js (concrete paths only, not :params).
  for (const l of git(`git diff ${removedSince} HEAD -- middleware.js`).split('\n')) {
    const m = l.startsWith('+') && !l.startsWith('+++') && l.match(/^\+\s*'(\/[^':*()]*)',?\s*$/);
    if (m) removed.add(m[1].endsWith('/') ? m[1] : `${m[1]}/`);
  }
  // Deleted pages: src/pages/foo.astro -> /foo/, src/pages/foo/index.astro -> /foo/.
  for (const l of git(`git diff --name-status ${removedSince} HEAD -- src/pages`).split('\n')) {
    const m = l.match(/^D\s+src\/pages\/(.+)\.(astro|md|mdx)$/);
    if (m && !m[1].includes('[')) removed.add(`/${m[1].replace(/(^|\/)index$/, '')}/`.replace(/\/+/g, '/'));
  }
  const inSitemap = new Set(entries.map((e) => e.loc));
  const gone = [...removed].map(toUrl).filter((u) => !inSitemap.has(u));
  console.log(`${gone.length} URL(s) removed since ${removedSince}.`);
  urls = [...new Set([...urls, ...gone])];
}
urls.forEach((u) => console.log('  ' + u));
if (!urls.length || flag('--dry-run')) process.exit(0);

const res = await fetch('https://api.indexnow.org/IndexNow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow responded ${res.status} ${res.statusText}`);
if (res.status >= 400) process.exit(1);
