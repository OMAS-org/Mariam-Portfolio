/* ==========================================================================
   Mariam Portfolio — Intro Controller
   Native modal dialog with Escape/skip dismissal, focus management, and
   instant bypass under prefers-reduced-motion.
   ========================================================================== */

export function initIntro(reducedMotion) {
  const intro = document.getElementById('intro');
  if (!(intro instanceof HTMLDialogElement) || typeof intro.showModal !== 'function') {
    return;
  }

  const root = document.documentElement;
  const openButton = document.getElementById('intro-open');
  const skipButton = document.getElementById('intro-skip');
  const main = document.getElementById('main-content');

  function dismiss() {
    if (!intro.open) return;
    intro.close();
  }

  intro.addEventListener('close', () => {
    root.classList.remove('intro-lock');
    if (main) main.focus({ preventScroll: true });
  });

  intro.addEventListener('cancel', (event) => {
    event.preventDefault();
    dismiss();
  });

  if (openButton) openButton.addEventListener('click', dismiss);
  if (skipButton) skipButton.addEventListener('click', dismiss);

  if (!reducedMotion.matches) {
    try {
      intro.showModal();
      root.classList.add('intro-lock');
      if (openButton) openButton.focus({ preventScroll: true });
    } catch {
      root.classList.remove('intro-lock');
    }
  }
}
