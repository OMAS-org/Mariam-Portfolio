/* ==========================================================================
   Mariam Portfolio — Theme Controller
   Honors saved localStorage preference or system prefers-color-scheme,
   updates <meta name="theme-color">, and notifies canvas listener.
   ========================================================================== */

const THEME_KEY = 'mariam-portfolio-theme';

export function applyInitialTheme() {
  const root = document.documentElement;
  let saved = null;
  try {
    saved = window.localStorage.getItem(THEME_KEY);
  } catch {
    saved = null;
  }

  if (saved === 'light' || saved === 'dark') {
    root.dataset.theme = saved;
  } else {
    root.dataset.theme = window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  }
}

export function initTheme(onThemeChange) {
  const root = document.documentElement;
  const buttons = Array.from(document.querySelectorAll('[data-theme-toggle]'));
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  function apply(theme, persist) {
    const next = theme === 'dark' ? 'dark' : 'light';
    root.dataset.theme = next;

    if (persist) {
      try {
        window.localStorage.setItem(THEME_KEY, next);
      } catch {
        /* Storage may be unavailable in private browsing or file:// mode. */
      }
    }

    const nextLabel = next === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
    buttons.forEach((button) => {
      if (button.classList.contains('theme-toggle')) {
        button.setAttribute('aria-label', nextLabel);
        button.setAttribute('title', nextLabel);
      } else {
        button.textContent = nextLabel;
      }
    });

    if (metaTheme) {
      metaTheme.setAttribute('content', next === 'dark' ? '#171512' : '#f4efe5');
    }

    if (typeof onThemeChange === 'function') onThemeChange(next);
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      apply(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
    });
  });

  apply(root.dataset.theme, false);
}
