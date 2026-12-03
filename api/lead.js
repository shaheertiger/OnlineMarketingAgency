// Vercel Function: POST /api/lead
//
// Every lead form on the site posts here. We answer the visitor straight away
// and hand the lead to formsubmit.co in the background (waitUntil), because
// formsubmit can take a minute or more to respond. A browser cannot be relied
// on to keep a request that long once the visitor has moved on; this function can.
//
// With JavaScript on, the form calls this with fetch and gets JSON back.
// Without JavaScript, the browser posts here and is redirected to /thank-you/.
//
// FORMSUBMIT_URL must match src/config/site.ts (the build check verifies it).
import { waitUntil } from '@vercel/functions';

const FORMSUBMIT_URL = 'https://formsubmit.co/shaheertiger1@gmail.com';
const SITE = 'https://www.onlinemarketingagency.ca';

export const config = { maxDuration: 300 };

const ajaxUrl = FORMSUBMIT_URL.replace('formsubmit.co/', 'formsubmit.co/ajax/');
const wantsJson = (req) => (req.headers.get('accept') || '').includes('application/json');

const reply = (req, status, body) =>
  wantsJson(req)
    ? Response.json(body, { status })
    : status === 200
      ? Response.redirect(`${SITE}/thank-you/`, 303)
      : new Response(
          `<!doctype html><meta charset="utf-8"><title>Message not sent</title><p>${body.message}</p><p>Use your browser's back button to try again, or call <a href="tel:+19056269919">905-626-9919</a>.</p>`,
          { status, headers: { 'content-type': 'text/html; charset=utf-8' } },
        );

async function relay(params, page) {
  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await fetch(ajaxUrl, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/x-www-form-urlencoded',
          Referer: page || `${SITE}/contact/`,
          Origin: SITE,
        },
        body: params,
      });
      const json = await res.json().catch(() => ({}));
      const ok = json.success === true || json.success === 'true';
      console.log(`[lead] formsubmit attempt ${attempt}: ${res.status} ${ok ? 'ok' : JSON.stringify(json)}`);
      if (ok) return;
    } catch (e) {
      console.error(`[lead] formsubmit attempt ${attempt} failed: ${e}`);
    }
  }
  console.error('[lead] LEAD NOT DELIVERED to formsubmit. Fields:', params.toString());
}

export default {
  async fetch(req) {
    if (req.method !== 'POST') return new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });

    let form;
    try {
      form = await req.formData();
    } catch {
      return reply(req, 400, { ok: false, message: 'The form data could not be read.' });
    }

    // Honeypot: bots fill the hidden field. Pretend success, send nothing.
    if (String(form.get('_honey') || '').trim()) return reply(req, 200, { ok: true });

    const name = String(form.get('name') || '').trim();
    const email = String(form.get('email') || '').trim();
    if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return reply(req, 422, { ok: false, message: 'Please enter your name and a valid email address.' });
    }

    const params = new URLSearchParams();
    for (const [k, v] of form.entries()) {
      if (typeof v !== 'string' || k === '_next' || k === '_honey') continue;
      params.append(k, v.slice(0, 5000));
    }
    params.set('_captcha', 'false');
    if (!params.has('_template')) params.set('_template', 'table');

    waitUntil(relay(params, String(form.get('page') || '')));
    return reply(req, 200, { ok: true });
  },
};
