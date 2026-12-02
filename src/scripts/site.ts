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

// ── Lead forms: inline validation + form_submit event ───────────────────────
document.querySelectorAll<HTMLFormElement>('form.lead-form').forEach((form) => {
  const fields = form.querySelectorAll<HTMLInputElement>('input[required]');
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
  form.addEventListener('submit', (e) => {
    let firstBad: HTMLInputElement | null = null;
    fields.forEach((f) => {
      if (!check(f) && !firstBad) firstBad = f;
    });
    if (firstBad) {
      e.preventDefault();
      (firstBad as HTMLInputElement).focus();
      return;
    }
    send('form_submit', { form_page: form.dataset.page || page });
  });
});
