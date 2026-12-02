// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Static output: every page is prerendered to plain HTML at build time.
// Host policy: https://www.onlinemarketingagency.ca (www, matching Vercel), trailing slash ALWAYS.
export default defineConfig({
  site: 'https://www.onlinemarketingagency.ca',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    // Inline the (small) Tailwind CSS so there is no render-blocking stylesheet request.
    inlineStylesheets: 'always',
  },
  compressHTML: true,
  vite: {
    plugins: [tailwindcss()],
    // Keep scripts as external files: cacheable across pages and CSP-friendly (script-src 'self').
    build: { assetsInlineLimit: 0 },
  },
});
