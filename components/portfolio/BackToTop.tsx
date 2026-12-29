'use client';

import { useEffect, useState } from 'react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function onScroll() {
      setVisible((window.scrollY || window.pageYOffset || 0) > 300);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function scrollToTop() {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
    const brand = document.getElementById('brand-link');
    if (brand) {
      try {
        brand.focus({ preventScroll: true });
      } catch {
        brand.focus();
      }
    }
  }

  return (
    <button
      className={`back-to-top${visible ? ' is-visible' : ''}`}
      type="button"
      id="back-to-top"
      aria-label="Back to top"
      onClick={scrollToTop}
    >
      <svg
        className="icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <use href="#icon-arrow-up" />
      </svg>
    </button>
  );
}
