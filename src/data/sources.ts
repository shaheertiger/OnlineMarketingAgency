// ─────────────────────────────────────────────────────────────────────────────
// Named, dated sources. Every market price range or benchmark on the site must
// come from an entry here, and /methodology lists them all.
// "checked" = the date we last opened the page and re-read the figures.
// Currency is as published: most market sources are in US dollars (USD);
// we do NOT convert them, and we label them US$ wherever they appear.
// ─────────────────────────────────────────────────────────────────────────────

export interface Source {
  id: string;
  publisher: string;
  title: string;
  url: string;
  /** Date shown on the page (published/updated), as the page states it. */
  dated: string;
  currency: 'USD' | 'CAD' | 'n/a';
  scope: string;
  checked: string;
  /** Verbatim figures we use, each with the page's own wording. */
  figures: string[];
  caveat?: string;
}

const C = '2026-12-02';

export const SOURCES: Source[] = [
  {
    id: 'clutch-dm',
    publisher: 'Clutch',
    title: 'Digital Marketing Agency Pricing Guide 2026',
    url: 'https://clutch.co/agencies/digital-marketing/pricing',
    dated: 'Updated September 21, 2026',
    currency: 'USD',
    scope: 'Agencies reviewed on Clutch (global)',
    checked: C,
    figures: [
      '“Digital marketing pricing range between $5,000 - $50,000 per month”',
      '“Most digital marketing agencies listed on Clutch charge anywhere from $25–$49/hour.”',
    ],
    caveat: 'Based on projects reviewed on Clutch, which skew toward larger budgets than most small businesses.',
  },
  {
    id: 'webfx-dm',
    publisher: 'WebFX',
    title: 'How Much Does Digital Marketing Cost in 2026?',
    url: 'https://www.webfx.com/digital-marketing/pricing/',
    dated: 'Modified September 29, 2026 (page metadata)',
    currency: 'USD',
    scope: 'United States',
    checked: C,
    figures: [
      '“Digital marketing typically costs an average of $1,000 to $20,000+ per month.”',
      'SEO “$500 to $5,000 per month”; PPC “$1,500 to $15,000 per month”; social media “$750 to $7,000 per month”',
    ],
    caveat: 'WebFX sells these services, and its FAQ gives a different range ($50–$6,000 per month).',
  },
  {
    id: 'clutch-smm',
    publisher: 'Clutch',
    title: 'Social Media Marketing Pricing Guide 2026',
    url: 'https://clutch.co/agencies/social-media-marketing/pricing',
    dated: 'Updated September 21, 2026',
    currency: 'USD',
    scope: 'Agencies reviewed on Clutch (global)',
    checked: C,
    figures: [
      '“The average monthly cost of social media marketing projects is $5,107.28.”',
      'Hourly rate “$25–$49/hour”; “Most social media marketing projects reviewed on Clutch are less than $10,000.”',
    ],
  },
  {
    id: 'webfx-smm',
    publisher: 'WebFX',
    title: 'Social Media Management Pricing in 2026',
    url: 'https://www.webfx.com/social-media/pricing/',
    dated: 'Published February 27, 2026',
    currency: 'USD',
    scope: 'United States',
    checked: C,
    figures: [
      '“$500 – $5,000 per month for monthly services from an agency or freelancer”',
      'Freelancers: “$35 to $150 per hour”',
      'Per platform: “$500 to $5,000 per month per platform”',
    ],
    caveat: 'WebFX sells social media management.',
  },
  {
    id: 'jobbank-11202',
    publisher: 'Government of Canada, Job Bank',
    title: 'Social Media Coordinator in Canada: wages (NOC 11202)',
    url: 'https://www.jobbank.gc.ca/marketreport/wages-occupation/296533/ca',
    dated: 'Reference period 2024–2025; wages updated November 18, 2026',
    currency: 'CAD',
    scope: 'Canada (national)',
    checked: C,
    figures: ['Hourly wage: low $21.35, median $36.42, high $60.10'],
    caveat: 'Wages cover the whole NOC 11202 group, not only social media roles.',
  },
  {
    id: 'jobbank-10022',
    publisher: 'Government of Canada, Job Bank',
    title: 'Social Media Manager in Canada: wages (NOC 10022)',
    url: 'https://www.jobbank.gc.ca/marketreport/wages-occupation/296228/ca',
    dated: 'Reference period 2024–2025; wages updated November 18, 2026',
    currency: 'CAD',
    scope: 'Canada (national)',
    checked: C,
    figures: ['Hourly wage: low $36.06, median $57.69, high $88.94'],
  },
  {
    id: 'webfx-ppc',
    publisher: 'WebFX',
    title: 'PPC Pricing: How Much Does PPC Cost in 2026?',
    url: 'https://www.webfx.com/ppc/pricing/',
    dated: 'Modified September 28, 2026 (page metadata)',
    currency: 'USD',
    scope: 'United States',
    checked: C,
    figures: [
      'Management fees “typically 10% – 20% of your ad spend”',
      'Agency fees “around $1,000 to $3,000 per month”',
      'Total monthly cost “$1,000 to $10,000 per month”',
    ],
    caveat: 'WebFX sells PPC management.',
  },
  {
    id: 'clutch-ppc',
    publisher: 'Clutch',
    title: 'PPC Pricing Guide 2026',
    url: 'https://clutch.co/agencies/ppc/pricing',
    dated: 'Updated September 21, 2026',
    currency: 'USD',
    scope: 'Agencies reviewed on Clutch (global)',
    checked: C,
    figures: ['“The average monthly cost of PPC projects is $7,165.33.”', 'Hourly rate “between $100-$149 per hour”'],
  },
  {
    id: 'ahrefs-seo',
    publisher: 'Ahrefs',
    title: 'SEO Pricing: How Much Does SEO Cost? (survey)',
    url: 'https://ahrefs.com/blog/seo-pricing/',
    dated: 'Updated August 15, 2024',
    currency: 'USD',
    scope: 'Global survey of SEO providers',
    checked: C,
    figures: [
      '“$501–$1,000 per month is the most popular monthly retainer rate for SEOs, with 20.4% of respondents charging this rate.”',
      '“On average, agencies charge $3,209 per month, while freelancers charge $1,348.”',
      '“Looking at U.S. and Canada data in isolation, 79.1% charge at least $1,001 per month”',
      '“Local SEO costs $1,557 per month on average.”',
    ],
    caveat: 'The survey predates the 2024 update; some figures on the page conflict with each other.',
  },
  {
    id: 'clutch-seo',
    publisher: 'Clutch',
    title: 'SEO Agency Pricing Guide 2026',
    url: 'https://clutch.co/seo-firms/pricing',
    dated: 'Updated September 21, 2026',
    currency: 'USD',
    scope: 'Agencies reviewed on Clutch (global)',
    checked: C,
    figures: ['Average monthly cost “$3,199.19”', 'Hourly rate “$100-$149/hour”'],
  },
  {
    id: 'godaddy-ca-web',
    publisher: 'GoDaddy Canada',
    title: 'How much does it cost to build a website in Canada?',
    url: 'https://www.godaddy.com/resources/ca/launch/how-much-does-it-cost-to-build-a-website-in-canada',
    dated: 'Published April 22, 2026',
    currency: 'CAD',
    scope: 'Canada',
    checked: C,
    figures: [
      '“For a brochure website in Canada, you can expect to pay between $170 for an AI-built site to $5,000 for a bespoke website.”',
      'Small-to-medium e-commerce “$5,000 - $10,000”; large e-commerce “$10,000 - $50,000+”',
      'Website builders “between $170 and $336 a year”; landing page “$250 to $1,500”',
      'Maintenance retainer “several hundred dollars to over a thousand dollars per month”',
    ],
    caveat: 'GoDaddy sells website builders.',
  },
  {
    id: 'clutch-web',
    publisher: 'Clutch',
    title: 'Web Design Company Pricing Guide 2026',
    url: 'https://clutch.co/web-designers/pricing',
    dated: 'Updated September 21, 2026',
    currency: 'USD',
    scope: 'Projects reviewed on Clutch (global)',
    checked: C,
    figures: [
      '“Most web design projects reviewed on Clutch usually cost less than $10,000.”',
      '“the average cost of web design projects is $38,105.39”',
      'Hourly rate “$100–$149/hour”; agencies “typically charge $2,000 to $100,000”',
    ],
  },
  {
    id: 'localiq-bench',
    publisher: 'LocaliQ / WordStream',
    title: '2026 Search Advertising Benchmarks',
    url: 'https://localiq.com/blog/search-advertising-benchmarks/',
    dated: 'Published May 26, 2026',
    currency: 'USD',
    scope: 'LocaliQ advertisers (mostly United States)',
    checked: C,
    figures: [
      'Average CPC “$5.42”; average CTR “6.64%”; average conversion rate “8.18%”; average cost per lead “$66.69”',
      'By industry (CPC / cost per lead): Home & home improvement $8.33 / $90.92; Attorneys & legal $9.87 / $131.63; Dentists $8.00 / $72.97; Physicians & surgeons $4.76 / $40.04; Health & fitness $6.17 / $67.36; Restaurants & food $2.05 / $30.57; Business services $5.87 / $93.69; Real estate $3.22 / $102.51; Finance & insurance $3.39 / $74.44',
    ],
  },
  {
    id: 'google-rsa',
    publisher: 'Google Ads Help',
    title: 'About responsive search ads',
    url: 'https://support.google.com/google-ads/answer/7684791',
    dated: 'No date shown (checked December 2, 2026)',
    currency: 'n/a',
    scope: 'Google Ads (all countries)',
    checked: C,
    figures: [
      'Headlines “up to 30 characters”; descriptions “up to 90 characters each”; paths “up to 15 each”',
      '“a minimum of 3 headlines, but you can enter up to 15”; “a minimum of 2 descriptions, but you can enter up to 4”',
    ],
  },
  {
    id: 'quid-bench',
    publisher: 'Quid (formerly Rival IQ)',
    title: '2026 Social Media Industry Benchmark Report',
    url: 'https://www.quid.com/knowledge-hub/resource-library/blog/2026-social-media-industry-benchmark-report',
    dated: 'March 5, 2026',
    currency: 'n/a',
    scope: '150 companies in each of 18 industries; medians',
    checked: C,
    figures: [
      'Instagram “3.69 posts per week”; Facebook “just under three posts per week”; TikTok “1.98 videos per week”',
      'Engagement rate per post: TikTok “2.01%”, Instagram “0.30%”',
    ],
  },
  {
    id: 'hootsuite-freq',
    publisher: 'Hootsuite',
    title: 'How often should a business post on social media? [2025 data]',
    url: 'https://blog.hootsuite.com/how-often-to-post-on-social-media/',
    dated: 'April 18, 2025',
    currency: 'n/a',
    scope: 'Hootsuite recommendations',
    checked: C,
    figures: [
      'Instagram and TikTok “between 3 and 5 times per week”; Facebook and LinkedIn “between 1 to 2 times per day”; Google Business Profile “at least 1 time per week”',
    ],
  },
  {
    id: 'statcan-news',
    publisher: 'Statistics Canada, The Daily',
    title: 'Shifting perceptions of misinformation in Canada',
    url: 'https://www150.statcan.gc.ca/n1/daily-quotidien/260513/dq260513a-eng.htm',
    dated: 'May 13, 2026 (Canadian Social Survey, spring 2025)',
    currency: 'n/a',
    scope: 'Canada',
    checked: C,
    figures: [
      'Canadians got news or information from “social media platforms (54%)”',
      '“Among Canadians under 35, social media was the most common source for news or information, at 78%”',
    ],
  },
  {
    id: 'statcan-seniors',
    publisher: 'Statistics Canada',
    title: 'Canadian seniors more connected than ever',
    url: 'https://statcan.gc.ca/o1/en/plus/4288-canadian-seniors-more-connected-ever',
    dated: 'August 14, 2023 (2022 data)',
    currency: 'n/a',
    scope: 'Canada, ages 65+',
    checked: C,
    figures: ['“over 4 in 10 (43.5%) used social networking websites or apps”'],
  },
];

export const src = (id: string): Source => {
  const s = SOURCES.find((x) => x.id === id);
  if (!s) throw new Error(`Unknown source ${id}`);
  return s;
};
