// ─────────────────────────────────────────────────────────────────────────────
// CONVERSION EVENTS — one delegated listener for the actions that matter to the
// workshop. Sent to Google Analytics 4 only if it is configured (business.js);
// otherwise nothing leaves the browser. These are clicks, not completed calls/visits.
// No personal data is sent: only the action name and the page it happened on.
// ─────────────────────────────────────────────────────────────────────────────
const rules = [
  ['click_call', (a) => a.protocol === 'tel:'],
  ['click_whatsapp', (a) => a.hostname === 'wa.me'],
  ['click_directions', (a) => /google\.[^/]+\/maps\/dir/.test(a.href)],
  ['click_review', (a) => a.hasAttribute('data-review')],
  ['click_email', (a) => a.protocol === 'mailto:'],
  ['click_profile', (a) => /justdial\.com|facebook\.com|google\.[^/]+\/maps|maps\.google/.test(a.href)],
];

export function initTracking() {
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]');
    if (!a) return;
    const rule = rules.find(([, test]) => test(a));
    if (!rule) return;
    const params = { link_location: a.closest('[id], header, footer, [data-quickbar]')?.id || a.closest('header, footer, [data-quickbar]')?.tagName?.toLowerCase() || 'page', page_path: location.pathname };
    if (typeof window.gtag === 'function') window.gtag('event', rule[0], params);
  });
}
