// Site-wide progressive enhancement. Every page works without this file.
import { inject, track } from '@vercel/analytics';

inject({ mode: 'auto' });

type Props = Record<string, string | number | boolean | null>;
const page = location.pathname;
export const send = (name: string, data: Props = {}) => {
  try {
    track(name, { page, ...data });
  } catch {
    /* analytics must never break the page */
  }
};
// Expose for tool scripts.
(window as unknown as { omaTrack: typeof send }).omaTrack = send;

// ── Email: assembled here so the full address is never in the HTML ─────────
document.querySelectorAll<HTMLAnchorElement>('a.js-email').forEach((a) => {
  const addr = `${a.dataset.u}@${a.dataset.d}`;
  a.href = `mailto:${addr}`;
  a.textContent = a.dataset.label || addr;
  a.dataset.track = 'email';
});

// ── Click events: phone, email, booking ─────────────────────────────────────
document.addEventListener('click', (e) => {
  const a = (e.target as HTMLElement).closest('a');
  if (!a) return;
  const href = a.getAttribute('href') || '';
  if (href.startsWith('tel:')) send('phone_click');
  else if (href.startsWith('mailto:')) send('email_click');
  else if (a.dataset.track === 'booking') send('booking_click');
});

// ── Lead forms: inline validation, then send with fetch ────────────────────
// Without JS the form still posts normally (provider redirects to /thank-you/).
const status = (form: HTMLFormElement, msg: string, kind: 'info' | 'error') => {
  const el = form.querySelector<HTMLElement>('.form-status');
  if (!el) return;
  el.textContent = msg;
  el.classList.remove('hidden');
  el.dataset.kind = kind;
};

document.querySelectorAll<HTMLFormElement>('form.lead-form').forEach((form) => {
  const fields = form.querySelectorAll<HTMLInputElement>('input[required]');
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const label = button?.textContent || '';
  const check = (input: HTMLInputElement) => {
    const wrap = input.closest('.field');
    const ok = input.checkValidity();
    wrap?.classList.toggle('invalid', !ok);
    input.setAttribute('aria-invalid', String(!ok));
    return ok;
  };
  fields.forEach((f) => {
    f.addEventListener('blur', () => check(f));
    f.addEventListener('input', () => f.closest('.field')?.classList.contains('invalid') && check(f));
  });
  form.setAttribute('novalidate', '');

  const fail = () => {
    if (button) {
      button.disabled = false;
      button.textContent = label;
    }
    status(form, 'Your message did not send. Please try again, or call 905-626-9919.', 'error');
  };
  const done = () => {
    send('form_submit', { form_page: form.dataset.page || page });
    location.href = form.dataset.next || '/thank-you/';
  };

  form.addEventListener('submit', (e) => {
    let firstBad: HTMLInputElement | null = null;
    fields.forEach((f) => {
      if (!check(f) && !firstBad) firstBad = f;
    });
    e.preventDefault();
    if (firstBad) {
      (firstBad as HTMLInputElement).focus();
      return;
    }
    const url = form.dataset.ajax;
    if (!url || !window.fetch || !window.AbortController) return form.submit();
    if (button) {
      button.disabled = true;
      button.textContent = 'Sending…';
    }
    // formsubmit takes up to about a minute to confirm. Keep the visitor
    // informed and only show the thank-you page once it really has the lead.
    status(form, 'Sending your message. This can take up to a minute, so please keep this page open.', 'info');
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 150000);
    fetch(url, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' }, signal: ctrl.signal })
      .then((r) => r.json().catch(() => ({})))
      .then((j: { success?: boolean | string }) => (j.success === true || j.success === 'true' ? done() : fail()))
      .catch(fail)
      .finally(() => clearTimeout(timer));
  });
});
