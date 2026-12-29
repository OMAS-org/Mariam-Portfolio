/* ==========================================================================
   Mariam Portfolio — Scroll & Active Section Controller
   Manages compact header state, wide-screen margin index rail, active nav
   links, and back-to-top visibility with reduced-motion parity.
   ========================================================================== */

export function initScrollReveal(reducedMotion) {
  const header = document.getElementById('site-header');
  const backToTop = document.getElementById('back-to-top');
  const brand = document.getElementById('brand-link');
  const marginIndex = document.getElementById('margin-index');
  const hero = document.getElementById('top');
  const links = Array.from(document.querySelectorAll('a[data-section]'));
  const wideViewport = window.matchMedia('(min-width: 90rem)');
  const sections = ['about', 'projects', 'contact']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  let scheduled = false;

  function update() {
    scheduled = false;
    const scrollY = window.scrollY || window.pageYOffset || 0;
    const vh = window.innerHeight || document.documentElement.clientHeight;

    if (header) header.classList.toggle('is-compact', scrollY > 24);
    if (backToTop) backToTop.classList.toggle('is-visible', scrollY > vh * 0.72);

    const heroHeight = hero ? hero.offsetHeight : 0;
    const railed = wideViewport.matches && scrollY > Math.max(180, heroHeight - vh * 0.25);
    if (header) header.classList.toggle('is-railed', railed);
    if (marginIndex) {
      if (railed) marginIndex.removeAttribute('hidden');
      else marginIndex.setAttribute('hidden', '');
    }

    const marker = scrollY + vh * 0.34;
    let current = '';
    sections.forEach((section) => {
      const top = section.getBoundingClientRect().top + scrollY;
      if (top <= marker) current = section.id;
    });

    if (sections.length && scrollY + vh >= document.documentElement.scrollHeight - 2) {
      current = sections[sections.length - 1].id;
    }

    links.forEach((link) => {
      const active = current !== '' && link.dataset.section === current;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function requestUpdate() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(update);
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  wideViewport.addEventListener('change', requestUpdate);

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
      if (brand) brand.focus({ preventScroll: true });
    });
  }

  update();
}
