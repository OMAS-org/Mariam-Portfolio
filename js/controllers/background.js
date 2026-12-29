/* ==========================================================================
   Mariam Portfolio — Background Interaction Controller
   Lightweight hairline-tick "margin field" canvas: DPR-reset-safe,
   reduced-motion static, fine-pointer only, native cursor preserved.
   ========================================================================== */

export function initBackground(reducedMotion) {
  const canvas = document.getElementById('margin-field');
  if (!canvas || typeof canvas.getContext !== 'function') {
    return { refreshTheme() {} };
  }

  const ctx = canvas.getContext('2d');
  if (!ctx) return { refreshTheme() {} };

  const root = document.documentElement;
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
  const pointer = { x: -9999, y: -9999, active: false };
  let width = 1;
  let height = 1;
  let ticks = [];
  let colors = readColors();
  let rafId = null;
  let lastFrame = 0;

  function readColors() {
    const computed = window.getComputedStyle(root);
    return {
      ink: computed.getPropertyValue('--color-ink').trim() || '#1d1a16',
      accent: computed.getPropertyValue('--color-accent').trim() || '#a63d2a'
    };
  }

  function seededRandom(seed) {
    return () => {
      seed |= 0;
      seed = (seed + 0x6d2b79f5) | 0;
      let val = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      val = (val + Math.imul(val ^ (val >>> 7), 61 | val)) ^ val;
      return ((val ^ (val >>> 14)) >>> 0) / 4294967296;
    };
  }

  function buildTicks() {
    ticks = [];
    const density = coarsePointer ? 32000 : 22000;
    const count = Math.max(12, Math.min(Math.floor((width * height) / density), 56));
    const rand = seededRandom(0x4d415249);

    for (let i = 0; i < count; i += 1) {
      const vertical = rand() < 0.16;
      ticks.push({
        x: 18 + rand() * Math.max(1, width - 36),
        y: 18 + rand() * Math.max(1, height - 36),
        length: vertical ? 5 + rand() * 11 : 7 + rand() * 18,
        vertical,
        alpha: 0.12 + rand() * 0.18,
        phase: rand() * Math.PI * 2,
        drift: 0.4 + rand() * 0.7,
        accent: rand() < 0.1
      });
    }
  }

  function draw(now) {
    ctx.clearRect(0, 0, width, height);
    ctx.lineCap = 'round';
    const allowPointer = pointer.active && !coarsePointer && !reducedMotion.matches;
    const radius = 160;

    ticks.forEach((tick) => {
      let influence = 0;
      if (allowPointer) {
        const dx = tick.x - pointer.x;
        const dy = tick.y - pointer.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < radius) {
          const falloff = 1 - dist / radius;
          influence = falloff * falloff;
        }
      }

      const shimmer = reducedMotion.matches
        ? 0
        : Math.sin(now * 0.0003 * tick.drift + tick.phase) * 0.5 + 0.5;
      const len = tick.length * (1 + influence * 0.9);
      const alpha = Math.min(0.55, tick.alpha + influence * 0.35 + shimmer * 0.04);

      ctx.globalAlpha = alpha;
      ctx.strokeStyle = tick.accent || influence > 0.22 ? colors.accent : colors.ink;
      ctx.lineWidth = tick.accent || influence > 0.35 ? 1.4 : 1;
      ctx.beginPath();
      if (tick.vertical) {
        ctx.moveTo(tick.x, tick.y - len / 2);
        ctx.lineTo(tick.x, tick.y + len / 2);
      } else {
        ctx.moveTo(tick.x - len / 2, tick.y);
        ctx.lineTo(tick.x + len / 2, tick.y);
      }
      ctx.stroke();

      if (tick.accent) {
        ctx.fillStyle = colors.accent;
        ctx.beginPath();
        ctx.arc(tick.vertical ? tick.x : tick.x + len / 2, tick.vertical ? tick.y + len / 2 : tick.y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    ctx.globalAlpha = 1;
  }

  function frame(now) {
    rafId = null;
    if (reducedMotion.matches || document.hidden) return;
    if (now - lastFrame >= 33) {
      lastFrame = now;
      draw(now);
    }
    rafId = window.requestAnimationFrame(frame);
  }

  function sync() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (!reducedMotion.matches && !document.hidden) {
      lastFrame = 0;
      rafId = window.requestAnimationFrame(frame);
    } else {
      draw(window.performance.now());
    }
  }

  function resize() {
    width = Math.max(1, window.innerWidth);
    height = Math.max(1, window.innerHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    // Reset matrix on every resize to avoid cumulative scaling.
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildTicks();
  }

  window.addEventListener('pointermove', (event) => {
    if (coarsePointer || reducedMotion.matches || event.pointerType === 'touch') return;
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = true;
  }, { passive: true });
  root.addEventListener('pointerleave', () => { pointer.active = false; }, { passive: true });
  window.addEventListener('resize', () => { resize(); sync(); }, { passive: true });
  document.addEventListener('visibilitychange', sync);
  reducedMotion.addEventListener('change', sync);

  resize();
  sync();

  return {
    refreshTheme() {
      colors = readColors();
      if (reducedMotion.matches || document.hidden) draw(window.performance.now());
    }
  };
}
