// Live "Open now / Closed now" line next to the opening hours, in Rajula time (IST).
// Hours: Monday–Saturday 08:00–20:00; Sunday half day (call first).
export function initOpenStatus(tr = (s) => s) {
  const els = document.querySelectorAll('[data-open-status]');
  if (!els.length) return;
  const update = () => {
    const parts = Object.fromEntries(
      new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
        .formatToParts(new Date())
        .map((p) => [p.type, p.value]),
    );
    const minutes = +parts.hour * 60 + +parts.minute;
    let text;
    let state;
    if (parts.weekday === 'Sun') [text, state] = [tr('Sunday: half day, call first'), 'maybe'];
    else if (minutes >= 8 * 60 && minutes < 20 * 60) [text, state] = [tr('Open now'), 'open'];
    else [text, state] = [tr('Closed now'), 'closed'];
    els.forEach((el) => {
      el.textContent = text;
      el.dataset.state = state;
    });
  };
  update();
  setInterval(update, 60_000);
  document.addEventListener('langchange', update);
}
