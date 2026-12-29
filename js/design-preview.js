/* ==========================================================================
   Mariam Sayed Portfolio — Revised Design Preview Behavior (non-production)
   No dependencies, no inline handlers, no data fetching, no intro suppression.
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var THEME_KEY = 'mariam-preview-theme';
  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  root.classList.add('js');

  // Apply saved or system theme before first paint (never suppresses intro).
  (function applyInitialTheme() {
    var saved = null;
    try {
      saved = window.localStorage.getItem(THEME_KEY);
    } catch (error) {
      saved = null;
    }
    if (saved === 'light' || saved === 'dark') {
      root.dataset.theme = saved;
    } else {
      root.dataset.theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
  })();

  function init() {
    var ambientApi = createAmbientCanvas();
    var rainApi = createBinaryRain();

    setupTheme();
    setupFieldToggle(ambientApi);
    setupIntro(rainApi);
    setupNavbarAndScroll();
    setupCustomCursor();
    setupRotator();

    /* ---------------------------------------------------------------------
       Theme switching
       --------------------------------------------------------------------- */
    function setupTheme() {
      var buttons = Array.prototype.slice.call(document.querySelectorAll('[data-theme-toggle]'));
      var metaTheme = document.querySelector('meta[name="theme-color"]');
      var swatches = Array.prototype.slice.call(document.querySelectorAll('[data-token]'));

      function syncSwatches() {
        var computed = window.getComputedStyle(root);
        swatches.forEach(function (swatch) {
          var value = computed.getPropertyValue(swatch.dataset.token).trim();
          if (value) swatch.textContent = value;
        });
      }

      function apply(theme, persist) {
        var next = theme === 'dark' ? 'dark' : 'light';
        root.dataset.theme = next;

        if (persist) {
          try {
            window.localStorage.setItem(THEME_KEY, next);
          } catch (error) {
            /* Storage can be unavailable in private modes or file://. */
          }
        }

        var nextLabel = next === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
        buttons.forEach(function (button) {
          button.setAttribute('aria-label', nextLabel);
          button.setAttribute('title', nextLabel);
        });

        if (metaTheme) metaTheme.setAttribute('content', next === 'dark' ? '#171512' : '#f4efe5');
        syncSwatches();
        if (ambientApi) ambientApi.refreshTheme();
      }

      buttons.forEach(function (button) {
        button.addEventListener('click', function () {
          apply(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
        });
      });

      apply(root.dataset.theme, false);
    }

    /* ---------------------------------------------------------------------
       Matrix / Binary Rain Canvas for Intro (Mariam's palette)
       --------------------------------------------------------------------- */
    function createBinaryRain() {
      var canvas = document.getElementById('binary-rain');
      if (!canvas || typeof canvas.getContext !== 'function') {
        return { start: function () {}, stop: function () {} };
      }

      var ctx = canvas.getContext('2d');
      if (!ctx) return { start: function () {}, stop: function () {} };

      var width = 1;
      var height = 1;
      var fontSize = 15;
      var columns = 0;
      var drops = [];
      var speeds = [];
      var colors = ['#e17c61', '#83bdb2', '#f4efe5'];
      var rafId = null;
      var lastFrame = 0;
      var active = false;

      function readIntroColors() {
        var computed = window.getComputedStyle(root);
        colors = [
          computed.getPropertyValue('--color-intro-accent').trim() || '#e17c61',
          computed.getPropertyValue('--color-intro-secondary').trim() || '#83bdb2',
          computed.getPropertyValue('--color-intro-ink').trim() || '#f4efe5'
        ];
      }

      function resize() {
        width = Math.max(1, window.innerWidth);
        height = Math.max(1, window.innerHeight);
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        fontSize = width < 480 ? 13 : 16;
        columns = Math.ceil(width / fontSize);
        drops = [];
        speeds = [];
        for (var i = 0; i < columns; i += 1) {
          drops[i] = Math.random() * -40;
          speeds[i] = 0.28 + Math.random() * 0.45;
        }
      }

      function drawStaticFrame() {
        readIntroColors();
        ctx.clearRect(0, 0, width, height);
        ctx.font = fontSize + 'px ui-monospace, "SFMono-Regular", Consolas, monospace';
        var rows = Math.ceil(height / fontSize);
        for (var i = 0; i < columns; i += 2) {
          for (var r = 0; r < rows; r += 3) {
            var bit = (i + r) % 2 === 0 ? '0' : '1';
            ctx.fillStyle = (i + r) % 5 === 0 ? colors[0] : colors[1];
            ctx.globalAlpha = 0.16;
            ctx.fillText(bit, i * fontSize, r * fontSize);
          }
        }
        ctx.globalAlpha = 1;
      }

      function step(now) {
        if (!active || reducedMotion.matches) {
          rafId = null;
          return;
        }
        if (now - lastFrame >= 45) {
          lastFrame = now;
          ctx.fillStyle = 'rgba(21, 18, 16, 0.1)';
          ctx.fillRect(0, 0, width, height);
          ctx.font = fontSize + 'px ui-monospace, "SFMono-Regular", Consolas, monospace';

          for (var i = 0; i < columns; i += 1) {
            var bit = Math.random() > 0.5 ? '1' : '0';
            var y = drops[i] * fontSize;
            var tint = i % 5 === 0 ? colors[0] : i % 3 === 0 ? colors[1] : colors[2];
            ctx.globalAlpha = i % 5 === 0 ? 0.78 : 0.42;
            ctx.fillStyle = tint;
            ctx.fillText(bit, i * fontSize, y);

            if (y > height && Math.random() > 0.96) {
              drops[i] = Math.random() * -8;
            } else {
              drops[i] += speeds[i];
            }
          }
          ctx.globalAlpha = 1;
        }
        rafId = window.requestAnimationFrame(step);
      }

      function start() {
        readIntroColors();
        resize();
        active = true;
        if (reducedMotion.matches) {
          drawStaticFrame();
          return;
        }
        ctx.clearRect(0, 0, width, height);
        lastFrame = 0;
        if (rafId === null) rafId = window.requestAnimationFrame(step);
      }

      function stop() {
        active = false;
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      }

      window.addEventListener('resize', function () {
        if (!active) return;
        resize();
        if (reducedMotion.matches) drawStaticFrame();
      }, { passive: true });

      return { start: start, stop: stop };
    }

    /* ---------------------------------------------------------------------
       Binary decode effect for intro text (skipped under reduced motion)
       --------------------------------------------------------------------- */
    function runDecodeEffect(element, finalText, durationMs) {
      if (!element || reducedMotion.matches) {
        if (element) element.textContent = finalText;
        return;
      }
      var start = window.performance.now();
      var glyphs = '01';

      function tick(now) {
        var progress = Math.min(1, (now - start) / durationMs);
        var revealed = Math.floor(progress * finalText.length);
        var out = '';
        for (var i = 0; i < finalText.length; i += 1) {
          var ch = finalText.charAt(i);
          if (ch === ' ' || i < revealed) {
            out += ch;
          } else {
            out += glyphs.charAt(Math.random() > 0.5 ? 1 : 0);
          }
        }
        element.textContent = out;
        if (progress < 1) {
          window.requestAnimationFrame(tick);
        } else {
          element.textContent = finalText;
        }
      }
      window.requestAnimationFrame(tick);
    }

    /* ---------------------------------------------------------------------
       Intro dialog: ALWAYS shown on fresh load.
       NO Skip button, NO Replay button, NO Escape dismissal.
       --------------------------------------------------------------------- */
    function setupIntro(rain) {
      var intro = document.getElementById('intro');
      var openButton = document.getElementById('intro-open');
      var navbar = document.getElementById('navbar');
      var main = document.getElementById('main-content');
      if (!(intro instanceof HTMLDialogElement) || typeof intro.showModal !== 'function') {
        if (navbar) navbar.classList.remove('hidden-nav');
        return;
      }

      var closeTimer = 0;
      var leaving = false;
      var cursorEl = document.getElementById('cursor');

      function openIntro() {
        if (intro.open) return;
        try {
          intro.showModal();
        } catch (error) {
          if (navbar) navbar.classList.remove('hidden-nav');
          return;
        }
        // Keep custom cursor inside the top-layer dialog while intro is open.
        if (cursorEl && cursorEl.parentNode !== intro) {
          intro.appendChild(cursorEl);
        }
        root.classList.add('intro-lock');
        if (navbar) navbar.classList.add('hidden-nav');
        if (rain) rain.start();

        var helloEl = intro.querySelector('[data-decode="Hello"]');
        var titleEl = intro.querySelector('[data-decode="Mariam Sayed"]');
        runDecodeEffect(helloEl, 'Hello', 550);
        runDecodeEffect(titleEl, 'Mariam Sayed', 950);

        if (openButton) {
          try {
            openButton.focus({ preventScroll: true });
          } catch (error) {
            openButton.focus();
          }
        }
      }

      function finishClose() {
        window.clearTimeout(closeTimer);
        if (rain) rain.stop();
        if (cursorEl && cursorEl.parentNode !== document.body) {
          document.body.appendChild(cursorEl);
        }
        if (intro.open) intro.close();
        intro.classList.remove('is-leaving');
        root.classList.remove('intro-lock');
        if (navbar) navbar.classList.remove('hidden-nav');
        if (main) {
          try {
            main.focus({ preventScroll: true });
          } catch (error) {
            main.focus();
          }
        }
      }

      function openPortfolio() {
        if (!intro.open || leaving) return;
        leaving = true;
        if (reducedMotion.matches) {
          finishClose();
          return;
        }
        intro.classList.add('is-leaving');
        closeTimer = window.setTimeout(finishClose, 900);
      }

      // Explicitly block Escape dismissal (cancel event + keydown guard).
      intro.addEventListener('cancel', function (event) {
        event.preventDefault();
      });
      intro.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
          event.preventDefault();
          event.stopPropagation();
        }
      });

      if (openButton) openButton.addEventListener('click', openPortfolio);

      // Always open on every fresh page load, including under reduced motion.
      openIntro();
    }

    /* ---------------------------------------------------------------------
       Interactive ambient background canvas (constellation + binary glyphs)
       --------------------------------------------------------------------- */
    function createAmbientCanvas() {
      var canvas = document.getElementById('ambient-canvas');
      if (!canvas || typeof canvas.getContext !== 'function') {
        return { refreshTheme: function () {}, setPaused: function () {} };
      }

      var ctx = canvas.getContext('2d');
      if (!ctx) return { refreshTheme: function () {}, setPaused: function () {} };

      var coarsePointer = window.matchMedia('(pointer: coarse)').matches;
      var pausedByUser = false;
      var width = 1;
      var height = 1;
      var particles = [];
      var colors = readColors();
      var pointer = { x: -9999, y: -9999, active: false };
      var rafId = null;
      var lastFrame = 0;

      function readColors() {
        var computed = window.getComputedStyle(root);
        return {
          ink: computed.getPropertyValue('--color-ink').trim() || '#1d1a16',
          accent: computed.getPropertyValue('--color-accent').trim() || '#a63d2a',
          secondary: computed.getPropertyValue('--color-secondary').trim() || '#1f5c58'
        };
      }

      function shouldAnimate() {
        return !pausedByUser && !reducedMotion.matches && !document.hidden;
      }

      function buildParticles() {
        particles = [];
        var area = width * height;
        var count = coarsePointer
          ? Math.max(18, Math.min(Math.floor(area / 26000), 34))
          : Math.max(28, Math.min(Math.floor(area / 18000), 72));

        for (var i = 0; i < count; i += 1) {
          var isGlyph = i % 6 === 0;
          var isAccent = i % 5 === 0;
          particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * (coarsePointer ? 0.22 : 0.35),
            vy: (Math.random() - 0.5) * (coarsePointer ? 0.22 : 0.35),
            r: isAccent ? 2.4 : 1.5,
            glyph: isGlyph ? (Math.random() > 0.5 ? '1' : '0') : '',
            colorKey: isAccent ? 'accent' : i % 3 === 0 ? 'secondary' : 'ink'
          });
        }
      }

      function resize() {
        width = Math.max(1, window.innerWidth);
        height = Math.max(1, window.innerHeight);
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        buildParticles();
      }

      function draw(animatePositions) {
        ctx.clearRect(0, 0, width, height);
        var maxDistSq = coarsePointer ? 9500 : 14500;
        var pointerRadius = 175;
        var pointerActive = pointer.active && !coarsePointer && !reducedMotion.matches;

        for (var i = 0; i < particles.length; i += 1) {
          var p = particles[i];
          if (animatePositions) {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0 || p.x > width) p.vx *= -1;
            if (p.y < 0 || p.y > height) p.vy *= -1;

            if (pointerActive) {
              var dx = p.x - pointer.x;
              var dy = p.y - pointer.y;
              var dSq = dx * dx + dy * dy;
              if (dSq > 1 && dSq < pointerRadius * pointerRadius) {
                var d = Math.sqrt(dSq);
                var push = (1 - d / pointerRadius) * 1.4;
                p.x += (dx / d) * push;
                p.y += (dy / d) * push;
              }
            }
          }

          if (p.glyph) {
            ctx.font = '11px ui-monospace, "SFMono-Regular", Consolas, monospace';
            ctx.fillStyle = colors[p.colorKey];
            ctx.globalAlpha = 0.22;
            ctx.fillText(p.glyph, p.x, p.y);
          } else {
            ctx.fillStyle = colors[p.colorKey];
            ctx.globalAlpha = p.colorKey === 'accent' ? 0.35 : 0.2;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
          }

          for (var j = i + 1; j < particles.length; j += 1) {
            var q = particles[j];
            var lx = p.x - q.x;
            var ly = p.y - q.y;
            var distSq = lx * lx + ly * ly;
            if (distSq < maxDistSq) {
              ctx.strokeStyle = p.colorKey === 'accent' || q.colorKey === 'accent' ? colors.accent : colors.secondary;
              ctx.globalAlpha = (1 - distSq / maxDistSq) * 0.14;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.stroke();
            }
          }
        }
        ctx.globalAlpha = 1;
      }

      function frame(now) {
        rafId = null;
        if (!shouldAnimate()) return;
        if (now - lastFrame >= 33) {
          lastFrame = now;
          draw(true);
        }
        rafId = window.requestAnimationFrame(frame);
      }

      function sync() {
        if (shouldAnimate()) {
          if (rafId === null) {
            lastFrame = 0;
            rafId = window.requestAnimationFrame(frame);
          }
        } else {
          if (rafId !== null) {
            window.cancelAnimationFrame(rafId);
            rafId = null;
          }
          draw(false);
        }
      }

      window.addEventListener('pointermove', function (event) {
        if (coarsePointer || reducedMotion.matches || event.pointerType === 'touch') return;
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        pointer.active = true;
      }, { passive: true });

      root.addEventListener('pointerleave', function () {
        pointer.active = false;
      }, { passive: true });

      window.addEventListener('resize', function () {
        resize();
        sync();
      }, { passive: true });

      document.addEventListener('visibilitychange', sync);
      reducedMotion.addEventListener('change', sync);

      resize();
      sync();

      return {
        refreshTheme: function () {
          colors = readColors();
          if (!shouldAnimate()) draw(false);
        },
        setPaused: function (paused) {
          pausedByUser = Boolean(paused);
          sync();
        }
      };
    }

    function setupFieldToggle(ambient) {
      var toggle = document.getElementById('field-toggle');
      if (!toggle) return;
      var paused = false;

      function sync() {
        if (reducedMotion.matches) {
          toggle.disabled = true;
          toggle.removeAttribute('aria-pressed');
          toggle.textContent = 'Field static';
          return;
        }
        toggle.disabled = false;
        toggle.setAttribute('aria-pressed', String(paused));
        toggle.textContent = paused ? 'Resume field' : 'Pause field';
      }

      toggle.addEventListener('click', function () {
        if (reducedMotion.matches) return;
        paused = !paused;
        ambient.setPaused(paused);
        sync();
      });

      reducedMotion.addEventListener('change', sync);
      sync();
    }

    /* ---------------------------------------------------------------------
       Reference-led Navbar: scroll-dependent horizontal pill <-> vertical
       right-edge rail morph + accessible mobile floating menu
       --------------------------------------------------------------------- */
    function setupNavbarAndScroll() {
      var navbar = document.getElementById('navbar');
      var navContainer = navbar ? navbar.querySelector('.nav-container') : null;
      var mobileBtn = document.getElementById('mobile-menu-btn');
      var navLinksWrap = document.getElementById('nav-links');
      var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link'));
      var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
      var backToTop = document.getElementById('back-to-top');
      var brand = document.getElementById('brand-link');

      var isNavVertical = false;
      var isNavAnimating = false;
      var morphTimer = 0;

      function setMobileOpen(open) {
        if (!navbar || !mobileBtn || !navLinksWrap) return;
        navbar.classList.toggle('nav-open', open);
        mobileBtn.classList.toggle('active', open);
        navLinksWrap.classList.toggle('show', open);
        mobileBtn.setAttribute('aria-expanded', String(open));
        mobileBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      }

      if (mobileBtn && navLinksWrap) {
        mobileBtn.addEventListener('click', function () {
          setMobileOpen(!navLinksWrap.classList.contains('show'));
        });

        document.addEventListener('keydown', function (event) {
          if (event.key === 'Escape' && navLinksWrap.classList.contains('show')) {
            event.preventDefault();
            setMobileOpen(false);
            mobileBtn.focus();
          }
        });
      }

      navLinks.forEach(function (link) {
        link.addEventListener('click', function () {
          if (window.innerWidth <= 992) setMobileOpen(false);
        });
      });

      function resetDesktopStateIfMobile() {
        if (window.innerWidth <= 992 && navbar) {
          window.clearTimeout(morphTimer);
          isNavAnimating = false;
          isNavVertical = false;
          navbar.classList.remove('animate-down', 'animate-up', 'vertical-mode-content', 'vertical-static');
          if (navContainer) navContainer.style.opacity = '1';
        } else if (window.innerWidth > 992) {
          setMobileOpen(false);
        }
      }

      function onScroll() {
        var scroll = window.scrollY || window.pageYOffset || 0;

        // Desktop reference morph logic
        if (window.innerWidth > 992 && navbar && !navbar.classList.contains('hidden-nav')) {
          var shouldBeVertical = scroll > 150;
          if (shouldBeVertical !== isNavVertical && !isNavAnimating) {
            isNavVertical = shouldBeVertical;

            if (reducedMotion.matches) {
              navbar.classList.remove('animate-down', 'animate-up');
              navbar.classList.toggle('vertical-mode-content', shouldBeVertical);
              navbar.classList.toggle('vertical-static', shouldBeVertical);
              if (navContainer) navContainer.style.opacity = '1';
            } else {
              isNavAnimating = true;
              navbar.classList.remove('vertical-static');
              if (navContainer) navContainer.style.opacity = '0';

              window.setTimeout(function () {
                if (shouldBeVertical) {
                  navbar.classList.remove('animate-up');
                  navbar.classList.add('animate-down', 'vertical-mode-content');
                } else {
                  navbar.classList.remove('animate-down');
                  navbar.classList.add('animate-up');
                }

                morphTimer = window.setTimeout(function () {
                  if (!shouldBeVertical) {
                    navbar.classList.remove('vertical-mode-content');
                  }
                  if (navContainer) navContainer.style.opacity = '1';
                  isNavAnimating = false;

                  var currentShouldBeVertical = (window.scrollY || 0) > 150;
                  if (currentShouldBeVertical !== isNavVertical) {
                    onScroll();
                  }
                }, 2000);
              }, 300);
            }
          }
        }

        // Back-to-top button visibility (reference threshold: 300px)
        if (backToTop) {
          backToTop.classList.toggle('is-visible', scroll > 300);
        }

        // Active section highlight
        var current = '';
        sections.forEach(function (section) {
          if (scroll >= section.offsetTop - 250) {
            current = section.id;
          }
        });
        if (sections.length && (scroll + window.innerHeight) >= (root.scrollHeight - 4)) {
          current = sections[sections.length - 1].id;
        }
        navLinks.forEach(function (link) {
          var active = current !== '' && link.dataset.section === current;
          link.classList.toggle('active', active);
          if (active) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      }

      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', function () {
        resetDesktopStateIfMobile();
        onScroll();
      }, { passive: true });

      if (backToTop) {
        backToTop.addEventListener('click', function () {
          window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
          if (brand) {
            try {
              brand.focus({ preventScroll: true });
            } catch (error) {
              brand.focus();
            }
          }
        });
      }

      onScroll();
    }

    /* ---------------------------------------------------------------------
       Custom cursor follower (fine-pointer desktop only, native fallback
       on touch devices and reduced motion)
       --------------------------------------------------------------------- */
    function setupCustomCursor() {
      var cursor = document.getElementById('cursor');
      if (!cursor) return;

      var targetX = -100;
      var targetY = -100;
      var currentX = -100;
      var currentY = -100;
      var rafId = null;
      var enabled = false;

      function updateEnabled() {
        enabled = finePointer.matches && !reducedMotion.matches;
        document.body.classList.toggle('has-custom-cursor', enabled);
        if (!enabled) {
          cursor.classList.remove('is-ready', 'active');
          if (rafId !== null) {
            window.cancelAnimationFrame(rafId);
            rafId = null;
          }
        }
      }

      function tick() {
        if (!enabled) {
          rafId = null;
          return;
        }
        currentX += (targetX - currentX) * 0.22;
        currentY += (targetY - currentY) * 0.22;
        cursor.style.transform = 'translate3d(' + currentX + 'px, ' + currentY + 'px, 0) translate(-50%, -50%)';
        rafId = window.requestAnimationFrame(tick);
      }

      window.addEventListener('pointermove', function (event) {
        if (!enabled || event.pointerType === 'touch') return;
        targetX = event.clientX;
        targetY = event.clientY;
        if (!cursor.classList.contains('is-ready')) {
          currentX = targetX;
          currentY = targetY;
          cursor.classList.add('is-ready');
        }
        if (rafId === null) rafId = window.requestAnimationFrame(tick);
      }, { passive: true });

      document.addEventListener('pointerover', function (event) {
        if (!enabled) return;
        var interactive = event.target.closest('a, button, summary, .skill-pill, .project-card');
        cursor.classList.toggle('active', Boolean(interactive));
      }, { passive: true });

      root.addEventListener('pointerleave', function () {
        cursor.classList.remove('is-ready', 'active');
      }, { passive: true });

      finePointer.addEventListener('change', updateEnabled);
      reducedMotion.addEventListener('change', updateEnabled);
      updateEnabled();
    }

    /* ---------------------------------------------------------------------
       Hero typewriter rotator (confirmed facts only, static under reduced motion)
       --------------------------------------------------------------------- */
    function setupRotator() {
      var target = document.getElementById('rotator-text');
      if (!target) return;

      var phrases = ['Computer Science student', 'Cairo University', 'Open to Internships'];
      var timer = 0;
      var phraseIndex = 0;
      var charIndex = 0;
      var deleting = false;

      function clearTimer() {
        if (timer) {
          window.clearTimeout(timer);
          timer = 0;
        }
      }

      function setStatic() {
        clearTimer();
        target.textContent = phrases[0];
      }

      function step() {
        timer = 0;
        if (reducedMotion.matches) {
          setStatic();
          return;
        }
        var phrase = phrases[phraseIndex];
        if (!deleting) {
          charIndex += 1;
          target.textContent = phrase.slice(0, charIndex);
          if (charIndex >= phrase.length) {
            deleting = true;
            timer = window.setTimeout(step, 1800);
          } else {
            timer = window.setTimeout(step, 68);
          }
          return;
        }
        charIndex -= 1;
        target.textContent = phrase.slice(0, Math.max(0, charIndex));
        if (charIndex <= 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          timer = window.setTimeout(step, 340);
        } else {
          timer = window.setTimeout(step, 34);
        }
      }

      function begin() {
        clearTimer();
        if (reducedMotion.matches) {
          setStatic();
          return;
        }
        var intro = document.getElementById('intro');
        if (intro && intro.open) {
          target.textContent = '';
          intro.addEventListener('close', function onClose() {
            intro.removeEventListener('close', onClose);
            phraseIndex = 0;
            charIndex = 0;
            deleting = false;
            timer = window.setTimeout(step, 500);
          });
          return;
        }
        phraseIndex = 0;
        charIndex = 0;
        deleting = false;
        timer = window.setTimeout(step, 500);
      }

      reducedMotion.addEventListener('change', begin);
      begin();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
