// ─────────────────────────────────────────────────────────────────────────────
// Page registry: the single source of truth for every page's URL, <title>,
// meta description, breadcrumb label, section, target query and lastmod.
// The layout, sitemap, OG images, llms.txt, IndexNow and the build checks all
// read from here.
//
// RULES
// - title ≤ 60 characters, with the price or the answer in it.
// - description 140–158 characters, with a number in it.
// - `updated` is the real date the page content last changed (YYYY-MM-DD).
//   Bump it whenever you edit a page: it drives sitemap lastmod and IndexNow.
// ─────────────────────────────────────────────────────────────────────────────

export type Section = 'home' | 'services' | 'pricing' | 'tools' | 'guides' | 'trust';

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  /** Short label used in breadcrumbs, nav and the OG image kicker. */
  crumb: string;
  section: Section;
  /** Main query the page targets (for the report / what-works.md). */
  target: string;
  updated: string;
  /** Money pages must contain the lead form (checked at build). */
  money?: boolean;
  noindex?: boolean;
  /** Breadcrumb parent path when it isn't implied by the URL (cost guides → /pricing/). */
  parent?: string;
}

import { hasCaseStudies } from '../config/owner';

const D = '2026-12-02';

export const PAGES: PageMeta[] = [
  // ── Home ──────────────────────────────────────────────────────────────────
  {
    path: '/',
    title: 'Online Marketing Agency in Canada: Plans from $499/Month',
    description:
      'Online marketing services for Canadian small businesses: Google Ads, social media, SEO, Facebook ads and websites. Plans from $499/month. Free audit.',
    crumb: 'Home',
    section: 'home',
    target: 'online marketing agency / online marketing services',
    updated: D,
    money: true,
  },

  // ── Services (money pages) ────────────────────────────────────────────────
  {
    path: '/google-ads-management/',
    title: 'Google Ads Management for Small Business: From $499/Month',
    description:
      'PPC ad management services for Canadian small businesses: Google Ads setup, tracking and monthly optimisation from $499/month CAD. Get a free audit.',
    crumb: 'Google Ads management',
    section: 'services',
    target: 'ppc ad management (880) / ppc ad management services (590)',
    updated: D,
    money: true,
  },
  {
    path: '/social-media-management/',
    title: 'Social Media Marketing for Small Business: From $499/Month',
    description:
      'Social media marketing for small businesses across Canada: planning, posting and reporting, with plans from $499/month CAD. Ask for a free audit today.',
    crumb: 'Social media marketing',
    section: 'services',
    target: 'social media marketing for small business (2,900)',
    updated: D,
    money: true,
  },
  {
    path: '/seo-services/',
    title: 'SEO Services for Small Business: From $499/Month',
    description:
      'SEO services for Canadian small businesses: technical fixes, pages that answer real searches and monthly reporting. Plans from $499/month. Free audit.',
    crumb: 'SEO services',
    section: 'services',
    target: 'seo services for small business',
    updated: D,
    money: true,
  },
  {
    path: '/facebook-ads-management/',
    title: 'Facebook Ads Management for Small Business: From $499/Month',
    description:
      'Facebook and Instagram ads management for Canadian small businesses: targeting, creative testing and lead tracking from $499/month CAD. Free audit.',
    crumb: 'Facebook ads management',
    section: 'services',
    target: 'facebook ads management for small business',
    updated: D,
    money: true,
  },
  {
    path: '/website-design/',
    title: 'Website Design for Small Business in Canada: Fixed Quote',
    description:
      'Website design for Canadian small businesses: fast, mobile-first sites built to turn visits into calls. Send 1 link for a free audit and a fixed quote.',
    crumb: 'Website design',
    section: 'services',
    target: 'website design for small business',
    updated: D,
    money: true,
  },

  // ── Pricing hub + cost guides ─────────────────────────────────────────────
  {
    path: '/pricing/',
    title: 'Marketing Pricing: Plans from $499/Month (CAD)',
    description:
      'Our pricing in one table: Google Ads, social media, SEO and Facebook ads plans start at $499/month CAD. See what affects price and get a fixed quote.',
    crumb: 'Pricing',
    section: 'pricing',
    target: 'online marketing pricing',
    updated: D,
    money: true,
  },
  {
    path: '/marketing-agency-cost-canada/',
    parent: '/pricing/',
    title: 'Marketing Agency Cost in Canada: US$1,000–$20,000+/Month',
    description:
      'What a marketing agency costs in Canada: US$1,000–$20,000+ a month by service, provider and tier, from named, dated sources. Our plans start at $499/month.',
    crumb: 'Marketing agency cost',
    section: 'pricing',
    target: 'how much does a marketing agency cost',
    updated: D,
    money: true,
  },
  {
    path: '/social-media-marketing-cost-canada/',
    parent: '/pricing/',
    title: 'Social Media Marketing Cost in Canada: US$500–$5,000/Month',
    description:
      'Social media marketing costs US$500–$5,000 a month from agencies or freelancers; in-house in Canada, a median CA$36.42/hour. Our plans start at $499/month.',
    crumb: 'Social media marketing cost',
    section: 'pricing',
    target: 'social media marketing cost (390) / how much does social media marketing cost (260)',
    updated: D,
    money: true,
  },
  {
    path: '/social-media-marketing-packages/',
    parent: '/pricing/',
    title: 'Social Media Marketing Packages: US$500–$5,000/mo Compared',
    description:
      'What social media marketing packages include, typical tiers and what they cost (US$500–$5,000 a month), plus 5 questions to ask. Our plans: $499/month.',
    crumb: 'Social media packages',
    section: 'pricing',
    target: 'social media marketing packages (1,600)',
    updated: D,
    money: true,
  },

  {
    path: '/google-ads-management-cost-canada/',
    parent: '/pricing/',
    title: 'Google Ads Management Cost in Canada: 10–20% of Ad Spend',
    description:
      'Google Ads management costs 10–20% of ad spend or about US$1,000–$3,000 a month, plus clicks. Fees, CPC by industry and scenarios. Ours: from $499/month.',
    crumb: 'Google Ads management cost',
    section: 'pricing',
    target: 'google ads management cost / ppc management cost',
    updated: '2026-12-02',
    money: true,
  },
  {
    path: '/seo-cost-canada/',
    parent: '/pricing/',
    title: 'SEO Cost in Canada: US$501–$1,000/Month Most Common',
    description:
      'SEO most often costs US$501–$1,000 a month; agencies average US$3,209 and freelancers US$1,348. Sourced tables and scenarios. Our SEO starts at $499/month.',
    crumb: 'SEO cost',
    section: 'pricing',
    target: 'how much does seo cost / seo cost canada',
    updated: '2026-12-02',
    money: true,
  },
  {
    path: '/website-design-cost-canada/',
    parent: '/pricing/',
    title: 'Website Design Cost in Canada: CA$170–$5,000 Small Site',
    description:
      'A small business website in Canada costs CA$170–$5,000; e-commerce CA$5,000–$10,000. Costs by type, provider and ongoing fees, from dated sources. Free quote.',
    crumb: 'Website design cost',
    section: 'pricing',
    target: 'website design cost canada',
    updated: '2026-12-02',
    money: true,
  },

  // ── Free tools ────────────────────────────────────────────────────────────
  {
    path: '/tools/',
    title: 'Free Marketing Tools: Ad Copy, Budgets and Social Plans',
    description:
      '4 free marketing tools for small businesses: a Google Ads copy generator, a PPC ad spend calculator, a social media pricing calculator and a plan template.',
    crumb: 'Free tools',
    section: 'tools',
    target: 'free marketing tools for small business',
    updated: D,
  },
  {
    path: '/tools/google-ads-copy-generator/',
    title: 'Free Google Ads Copy Generator with Ad Preview',
    description:
      'Generate 5 Google Ads headlines (30 characters) and 3 descriptions (90 characters) with live counters and a search ad preview. Free, no sign-up needed.',
    crumb: 'Google Ads copy generator',
    section: 'tools',
    target: 'ppc ad generator (140) / ppc ad preview tool (140)',
    updated: D,
    money: true,
  },
  {
    path: '/tools/social-media-marketing-plan/',
    title: 'Free Social Media Marketing Plan Template (1 Page)',
    description:
      'Fill in 8 answers and get a printable one-page social media marketing plan plus a 4-week posting calendar. Free template for small businesses, no sign-up.',
    crumb: 'Social media plan template',
    section: 'tools',
    target: 'social media marketing plan template (720)',
    updated: D,
    money: true,
  },

  {
    path: '/tools/ppc-ad-spend-calculator/',
    title: 'PPC Ad Spend Calculator: Google Ads Budget in 3 Inputs',
    description:
      'Work out your monthly PPC ad spend from 3 inputs: leads wanted, cost per click and conversion rate, with LocaliQ 2026 industry presets. Free, no sign-up.',
    crumb: 'PPC ad spend calculator',
    section: 'tools',
    target: 'ppc ad spend (260) / google ads budget calculator',
    updated: '2026-12-02',
    money: true,
  },
  {
    path: '/tools/social-media-pricing-calculator/',
    title: 'Social Media Pricing Calculator: Estimate Your Monthly Cost',
    description:
      'Estimate social media marketing cost from platforms, posts per week, video, ads and reporting: agency, freelancer and in-house ranges. Ours: from $499/month.',
    crumb: 'Social media pricing calculator',
    section: 'tools',
    target: 'social media pricing calculator / social media marketing pricing',
    updated: '2026-12-02',
    money: true,
  },

  // ── Guides ────────────────────────────────────────────────────────────────
  {
    path: '/guides/',
    title: 'Marketing Guides for Small Businesses in Canada',
    description:
      'Plain-English marketing guides for Canadian small businesses: 2 step-by-step guides on social media planning and organic reach, with tables and templates.',
    crumb: 'Guides',
    section: 'guides',
    target: 'small business marketing guides',
    updated: D,
  },
  {
    path: '/guides/social-media-marketing-plan/',
    title: 'Social Media Marketing Plan: 7 Steps (with Free Template)',
    description:
      'How to write a social media marketing plan in 7 steps: goals, audience, platforms, content pillars, a posting calendar, budget and the 5 numbers to track.',
    crumb: 'Social media marketing plan',
    section: 'guides',
    target: 'social media marketing plan (2,900)',
    updated: D,
    money: true,
  },
  {
    path: '/guides/organic-social-media-marketing/',
    title: 'Organic Social Media Marketing: 9 Steps for Small Businesses',
    description:
      'Organic social media marketing explained: what it is, how it differs from paid social, and 9 steps a small business can follow to grow reach without ads.',
    crumb: 'Organic social media marketing',
    section: 'guides',
    target: 'organic social media marketing (590)',
    updated: D,
    money: true,
  },

  {
    path: '/guides/social-media-marketing-ideas/',
    title: '36 Social Media Marketing Ideas for Small Businesses',
    description:
      '36 social media marketing ideas for small businesses in 6 groups: behind the scenes, products, proof, tips, community and formats, each with how to do it.',
    crumb: 'Social media marketing ideas',
    section: 'guides',
    target: 'social media marketing ideas (720)',
    updated: '2026-12-02',
    money: true,
  },

  {
    path: '/guides/social-media-marketing-examples/',
    title: '8 Social Media Marketing Examples from Canadian Brands',
    description: '8 social media marketing examples from Canadian brands and small businesses, from WestJet to B.C. makers on TikTok, with the lesson a small business can copy.',
    crumb: 'Social media marketing examples',
    section: 'guides',
    target: 'social media marketing examples (390)',
    updated: '2026-12-02',
    money: true,
  },
  {
    path: '/guides/digital-vs-social-media-marketing/',
    title: 'Digital Marketing vs Social Media Marketing (2026)',
    description: 'Digital marketing vs social media marketing: 6 differences side by side, what each includes and which to start with for a Canadian small business in 2026.',
    crumb: 'Digital vs social media marketing',
    section: 'guides',
    target: 'digital marketing vs social media marketing (320)',
    updated: '2026-12-02',
    money: true,
  },
  {
    path: '/guides/content-vs-social-media-marketing/',
    title: 'Content Marketing vs Social Media Marketing (2026)',
    description: 'Content marketing vs social media marketing: 6 differences, examples of each, how to use them together and which a small business should start with first.',
    crumb: 'Content vs social media marketing',
    section: 'guides',
    target: 'content marketing vs social media marketing (260)',
    updated: '2026-12-02',
    money: true,
  },
  {
    path: '/guides/local-ppc-ads/',
    title: 'Local PPC Ads: Google Ads for a Local Business',
    description: 'How to set up local PPC ads in Google Ads: 6 settings that matter most, from location targeting (1 km minimum radius) to call assets, schedules and tracking.',
    crumb: 'Local PPC ads',
    section: 'guides',
    target: 'local ppc (210)',
    updated: '2026-12-02',
    money: true,
  },
  {
    path: '/guides/competitor-ppc-ads/',
    title: 'Competitor PPC Ads: Bidding on Competitor Keywords',
    description: 'Can you bid on competitor keywords in Google Ads? What the trademark policy allows, how to write the ads, and 5 steps to test competitor campaigns safely.',
    crumb: 'Competitor PPC ads',
    section: 'guides',
    target: 'competitor ppc (170)',
    updated: '2026-12-02',
    money: true,
  },
  {
    path: '/guides/track-ppc-conversions/',
    title: 'How to Track PPC Conversions: Calls, Forms and Sales',
    description: 'How to track PPC conversions in 7 steps: the Google tag, call tracking, form conversions, enhanced conversions, offline sales imports and the Meta Pixel.',
    crumb: 'Track PPC conversions',
    section: 'guides',
    target: 'ppc conversion tracking (260)',
    updated: '2026-12-02',
    money: true,
  },
  // ── Trust ────────────────────────────────────────────────────────────────
  {
    path: '/free-audit/',
    title: 'Free Marketing Audit: Written Review and a Fixed Quote',
    description:
      'Send your website and what you sell. Get a free written marketing review and a fixed monthly quote, with plans from $499/month CAD. No obligation.',
    crumb: 'Free audit',
    section: 'trust',
    target: 'free marketing audit',
    updated: D,
    money: true,
  },
  {
    path: '/about/',
    title: 'About Us: Online Marketing from $499/Month, Canada-Wide',
    description:
      'Who we are and how we work: online marketing for Canadian small businesses, plans from $499/month, fixed quotes and only real, permissioned results.',
    crumb: 'About',
    section: 'trust',
    target: 'about',
    updated: D,
  },
  {
    path: '/case-studies/',
    title: 'Case Studies: Real Client Results Only',
    description:
      'Case studies from real Canadian clients, published only with permission and real numbers. Ask for a free audit and a fixed quote from $499/month CAD.',
    crumb: 'Case studies',
    section: 'trust',
    target: 'case studies',
    updated: D,
    // Thin while empty: noindex + out of the sitemap until a real case exists.
    noindex: !hasCaseStudies(),
  },
  {
    path: '/contact/',
    title: 'Contact Us: Call 905-626-9919 or Send a Message',
    description:
      'Contact our online marketing team: call 905-626-9919, email us or send the form. Serving small businesses across Canada with plans from $499/month.',
    crumb: 'Contact',
    section: 'trust',
    target: 'contact',
    updated: D,
    money: true,
  },
  {
    path: '/methodology/',
    title: 'Methodology: Where Our Price Ranges Come From',
    description:
      'How we build the price ranges and benchmarks on this site: every number comes from one of 34 named, dated sources listed here, with the date we checked it.',
    crumb: 'Methodology',
    section: 'trust',
    target: 'methodology',
    updated: D,
  },
  {
    path: '/editorial-policy/',
    title: 'Editorial Policy: How We Write and Update Guides',
    description:
      'Our editorial policy: the 6 rules for how we write guides and cost pages, source every number, label our own prices and correct errors when you report them.',
    crumb: 'Editorial policy',
    section: 'trust',
    target: 'editorial policy',
    updated: D,
  },
  {
    path: '/privacy/',
    title: 'Privacy Policy: How We Handle Your Form Data',
    description:
      'Our privacy policy: what the 7 form fields collect, how form data reaches us by email via formsubmit.co, analytics without cookies, and why we never sell it.',
    crumb: 'Privacy',
    section: 'trust',
    target: 'privacy policy',
    updated: D,
  },
  {
    path: '/terms/',
    title: 'Terms of Use for This Website and Its Free Tools',
    description:
      'Terms of use for this website: free tools give estimates, prices start at $499/month CAD and are confirmed in a written quote, and content may change.',
    crumb: 'Terms',
    section: 'trust',
    target: 'terms',
    updated: D,
  },
  {
    path: '/thank-you/',
    title: 'Thank You: We Have Your Message',
    description:
      'Thanks for getting in touch. We have your message and will reply soon. Need us sooner? Call 905-626-9919. Meanwhile, try our 2 free marketing tools.',
    crumb: 'Thank you',
    section: 'trust',
    target: '(noindex)',
    updated: D,
    noindex: true,
  },
];

export const pageByPath = (path: string): PageMeta => {
  const p = PAGES.find((x) => x.path === path);
  if (!p) throw new Error(`Page not in registry: ${path}`);
  return p;
};

export const ogSlug = (path: string) =>
  path === '/' ? 'home' : path.replace(/^\/|\/$/g, '').replace(/\//g, '--');
