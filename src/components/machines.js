// ─────────────────────────────────────────────────────────────────────────────
// MACHINE LINE — numbered markers on the workshop photo, paired with the list
// beside it. Hovering or focusing either side highlights both; tapping a
// marker on touch screens does the same.
// ─────────────────────────────────────────────────────────────────────────────

export function initMachineLine() {
  const root = document.querySelector('[data-machine-line]');
  if (!root) return;
  const pins = [...root.querySelectorAll('[data-pin]')];
  const items = [...root.querySelectorAll('[data-pin-target]')];

  const activate = (id) => {
    pins.forEach((p) => p.classList.toggle('is-active', p.dataset.pin === id));
    items.forEach((li) => li.classList.toggle('is-active', li.dataset.pinTarget === id));
  };
  const clear = () => activate(null);

  pins.forEach((pin) => {
    pin.addEventListener('pointerenter', () => activate(pin.dataset.pin));
    pin.addEventListener('focus', () => activate(pin.dataset.pin));
    pin.addEventListener('click', () => activate(pin.dataset.pin));
    pin.addEventListener('pointerleave', clear);
    pin.addEventListener('blur', clear);
  });
  items.forEach((li) => {
    li.addEventListener('pointerenter', () => activate(li.dataset.pinTarget));
    li.addEventListener('focus', () => activate(li.dataset.pinTarget));
    li.addEventListener('pointerleave', clear);
    li.addEventListener('blur', clear);
  });
}
