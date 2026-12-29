/* ==========================================================================
   Mariam Portfolio — Application Entry Point
   Coordinates theme, intro, navigation, interactive background, scroll UI,
   and dynamic project rendering.
   ========================================================================== */

import { applyInitialTheme, initTheme } from './controllers/theme.js';
import { initIntro } from './controllers/intro.js';
import { initNavigation } from './controllers/navigation.js';
import { initBackground } from './controllers/background.js';
import { initScrollReveal } from './controllers/scroll-reveal.js';
import { initProjects } from './projects.js';

document.documentElement.classList.add('js');
applyInitialTheme();

function start() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const background = initBackground(reducedMotion);

  initTheme(() => {
    background.refreshTheme();
  });
  initIntro(reducedMotion);
  initNavigation();
  initScrollReveal(reducedMotion);
  initProjects();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start);
} else {
  start();
}
