/* ==========================================================================
   Mariam Portfolio — Navigation Controller
   Mobile native <details> disclosure drawer with aria-expanded sync, Escape
   close, inert background locking, and focus return.
   ========================================================================== */

export function initNavigation() {
  const nav = document.getElementById('mobile-nav');
  const toggle = document.getElementById('mobile-menu-toggle');
  const panel = document.getElementById('mobile-menu');
  if (!nav || !toggle || !panel) return;

  const root = document.documentElement;
  const desktopViewport = window.matchMedia('(min-width: 60rem)');

  const background = [
    document.querySelector('.skip-link'),
    document.getElementById('margin-index'),
    document.getElementById('brand-link'),
    document.querySelector('.site-nav'),
    document.querySelector('.site-header__actions > .theme-toggle'),
    document.getElementById('main-content'),
    document.querySelector('.site-footer'),
    document.getElementById('back-to-top')
  ].filter(Boolean);

  function setBackgroundInert(open) {
    background.forEach((el) => {
      if (open) el.setAttribute('inert', '');
      else el.removeAttribute('inert');
    });
  }

  function sync(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    root.classList.toggle('menu-lock', open);
    setBackgroundInert(open);
  }

  nav.addEventListener('toggle', () => {
    const open = nav.open;
    sync(open);
    if (open) {
      const firstLink = panel.querySelector('a[href]');
      if (firstLink) firstLink.focus({ preventScroll: true });
    }
  });

  document.addEventListener('keydown', (event) => {
    if (!nav.open || event.key !== 'Escape') return;
    event.preventDefault();
    nav.open = false;
    toggle.focus({ preventScroll: true });
  });

  panel.querySelectorAll('a[href]').forEach((link) => {
    link.addEventListener('click', () => {
      nav.open = false;
    });
  });

  desktopViewport.addEventListener('change', (event) => {
    if (event.matches && nav.open) nav.open = false;
  });

  sync(false);
}
