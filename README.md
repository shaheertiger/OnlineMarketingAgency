# onlinemarketingagency.ca

Astro (static output, prerendered HTML) + Tailwind 4 on Vercel. Forms post to formsubmit.co (no backend).

```bash
npm install
npm run dev       # local dev server
npm run build     # astro build + build checks (fails on errors → blocks the Vercel deploy)
```

| What | Where |
|---|---|
| Confirmed business facts, **FORM_ENDPOINT** | `src/config/site.ts` |
| Owner inputs (hidden until filled) | `src/config/owner.ts` · checklist in `docs/owner-inputs.md` |
| Every page's title, description, target, lastmod | `src/data/pages.ts` (bump `updated` when you edit a page) |
| Market price / benchmark sources | `src/data/sources.ts` (shown on /methodology) |
| Build checks + page report | `scripts/check-build.mjs` → `build-report.md` |
| IndexNow | `scripts/indexnow.mjs`, run by `.github/workflows/indexnow.yml` after production deploys |
| Old-site URLs → 410 Gone | `middleware.js` |
| Headers, CSP, www → non-www | `vercel.json` |
| Weekly measurement | `docs/what-works.md` |

Host policy: `https://onlinemarketingagency.ca`, non-www, trailing slash on every page URL.
