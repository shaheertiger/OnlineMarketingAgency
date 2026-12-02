# Owner inputs (TODO list)

Everything below is something only you can confirm. **Nothing on the site guesses at these.**
Each answer goes into **`src/config/owner.ts`** (one place). While a value is `null`/empty,
the matching section is simply hidden, so the site is always publishable.

The build fails if any rendered page contains the text `TODO:`, so never type placeholders into page copy.

| # | Question | Where it goes (`src/config/owner.ts`) | What changes on the site |
|---|---|---|---|
| 1 | **Business / brand name** (until then the site uses "OnlineMarketingAgency.ca") | `brandName` | Header, footer, schema, OG images, llms.txt |
| 2 | **Base town**: confirm "Milton, Ontario"? | `baseTown: 'Milton, Ontario'` | ONLY footer, /contact and schema: "Based in Milton, Ontario, serving businesses across Canada" |
| 3 | **Is the real street address public?** If yes, give it | `address` | Footer, /contact, schema `address` |
| 4 | **The real person(s)**: name, photo (square JPG in `public/images/`), role, LinkedIn, 2–4 sentence bio | `people` | Trust strip next to every form, /about, Person schema, guide bylines |
| 5 | **Does Shaheer Ali Khan (shaheeralikhan.com) run this business?** | `foundedByShaheerAliKhan: true` | One "Founded by Shaheer Ali Khan" link on /about only |
| 6 | **What's included at $499/month** for each service (posts/week, platforms, campaigns, pages, reporting) | `inclusions.googleAds / socialMedia / seo / facebookAds` | "What's included at $499" table on each service page, /pricing, /social-media-marketing-packages |
| 7 | **Minimum term** or month to month | `minimumTerm` | Trust strip, pricing FAQ, service pricing sections |
| 8 | **Ad spend: included in the $499 or separate?** | `adSpend: 'separate' \| 'included'` | "Ad spend vs management fee" section on the 2 ads pages, ads FAQs, pricing table column |
| 9 | **Website design price model** (one-time? from how much?) | `websitePrice` | /website-design title area, /pricing, home card (title stays "Fixed Quote" until you also ask us to change it) |
| 10 | **Case studies** (client or anonymised with permission, industry, work, real numbers, dates) | `caseStudies` | /case-studies becomes indexable + one page per case (wave 2), proof blocks on service pages, home section, /industries can then launch |
| 11 | **Real testimonials with written permission** | `testimonials` | (none shown until supplied) |
| 12 | **Booking link** (Calendly etc.) | `bookingUrl` | Booking button on /contact (tracked as `booking_click`) |
| 13 | **Reply time** ("within 1 business day"?) | `replyTime` | /thank-you, /contact (otherwise "We'll reply soon") |
| 14 | **Free audit turnaround** | `auditTurnaround` | /free-audit FAQ (otherwise no promise) |

## One-time setup steps (manual)

1. **Fast form (recommended): get a Web3Forms key.** Go to https://web3forms.com, enter the inbox that should receive leads, and copy the access key they email you. Paste it into `src/config/site.ts`: `export const WEB3FORMS_KEY: string | null = '<your-key>';`. Forms then deliver in under a second. (The key is meant to be public.)
2. **Until then (formsubmit fallback):** formsubmit.co has sent an activation email to shaheertiger1@gmail.com; click "Activate Form" or no leads arrive. formsubmit is slow (55–66 s per submission when we tested), so the site sends in the background and shows the thank-you page immediately.
3. **Google Search Console:** add/verify the `https://www.onlinemarketingagency.ca` property (or the Domain property), submit `https://www.onlinemarketingagency.ca/sitemap.xml`, and use URL Inspection on `/` → Request indexing.
4. **Bing Webmaster Tools:** "Import from Google Search Console", then submit the sitemap.
5. **Vercel:** keep `www.onlinemarketingagency.ca` as the primary domain with `onlinemarketingagency.ca` redirecting to it (as set up now). In Settings → Git, set the **Production Branch** to `main`. Enable **Web Analytics** (custom events need a Pro plan).
