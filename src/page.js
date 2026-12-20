// Entry for the content pages (services, car-care guides, 404): the site's look
// and a light navigation script. No GSAP, Lenis or 3D here, so these pages stay fast.
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource/anek-gujarati/gujarati-700.css';

import './styles/base.css';
import './styles/components.css';
import './styles/sections.css';
import './styles/pages.css';

import { initTracking } from './lib/track.js';
import { initOpenStatus } from './lib/open-status.js';

document.documentElement.classList.add('app-ready');

const toggle = document.querySelector('[data-menu-toggle]');
const menu = document.querySelector('[data-menu]');
const setMenu = (open) => {
  toggle.setAttribute('aria-expanded', open);
  menu.hidden = !open;
  document.body.style.overflow = open ? 'hidden' : '';
  if (open) menu.querySelector('a').focus();
};
toggle?.addEventListener('click', () => setMenu(menu.hidden));
menu?.addEventListener('click', (e) => e.target.closest('a') && setMenu(false));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu && !menu.hidden) {
    setMenu(false);
    toggle.focus();
  }
});

document.querySelectorAll('[data-print]').forEach((b) => b.addEventListener('click', () => window.print()));

initTracking();
initOpenStatus();
