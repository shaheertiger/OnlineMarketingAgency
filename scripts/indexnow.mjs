#!/usr/bin/env node
// Submit changed URLs to IndexNow (Bing, Yandex, Seznam, Naver…; Google does not use IndexNow).
// "Changed" = sitemap <lastmod> on or after --since (default: 2 days ago).
// Usage:
//   node scripts/indexnow.mjs                 # live sitemap, URLs changed in the last 2 days
//   node scripts/indexnow.mjs --since 2026-12-01
//   node scripts/indexnow.mjs --all           # every URL in the sitemap
//   node scripts/indexnow.mjs --dry-run
const HOST = 'www.onlinemarketingagency.ca';
const KEY = '87e5a7420ea343ec86bbd7af3b39ada9';
const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : undefined; };

const since = opt('--since') ?? new Date(Date.now() - 2 * 864e5).toISOString().slice(0, 10);
const sitemapUrl = opt('--sitemap') ?? `https://${HOST}/sitemap.xml`;

const xml = await (await fetch(sitemapUrl)).text();
const entries = [...xml.matchAll(/<url><loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod><\/url>/g)].map((m) => ({ loc: m[1], lastmod: m[2] }));
const urls = entries.filter((e) => flag('--all') || e.lastmod >= since).map((e) => e.loc);

console.log(`${entries.length} URLs in sitemap; ${urls.length} to submit (${flag('--all') ? 'all' : `lastmod ≥ ${since}`}).`);
urls.forEach((u) => console.log('  ' + u));
if (!urls.length || flag('--dry-run')) process.exit(0);

const res = await fetch('https://api.indexnow.org/IndexNow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow responded ${res.status} ${res.statusText}`);
if (res.status >= 400) process.exit(1);
