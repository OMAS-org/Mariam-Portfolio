'use client';

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  glyph: string;
  colorKey: 'ink' | 'accent' | 'secondary';
}

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const root = document.documentElement;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointer = window.matchMedia('(pointer: coarse)').matches;

    let width = 1;
    let height = 1;
    let particles: Particle[] = [];
    const pointer = { x: -9999, y: -9999, active: false };
    let rafId: number | null = null;
    let lastFrame = 0;

    function readColors() {
      const computed = window.getComputedStyle(root);
      return {
        ink: computed.getPropertyValue('--color-ink').trim() || '#1d1a16',
        accent: computed.getPropertyValue('--color-accent').trim() || '#a63d2a',
        secondary: computed.getPropertyValue('--color-secondary').trim() || '#1f5c58',
      };
    }

    let colors = readColors();

    function shouldAnimate() {
      return !reducedMotion.matches && !document.hidden;
    }

    function buildParticles() {
      particles = [];
      const area = width * height;
      const count = coarsePointer
        ? Math.max(18, Math.min(Math.floor(area / 26000), 34))
        : Math.max(28, Math.min(Math.floor(area / 18000), 72));

      for (let i = 0; i < count; i += 1) {
        const isGlyph = i % 6 === 0;
        const isAccent = i % 5 === 0;
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * (coarsePointer ? 0.22 : 0.35),
          vy: (Math.random() - 0.5) * (coarsePointer ? 0.22 : 0.35),
          r: isAccent ? 2.4 : 1.5,
          glyph: isGlyph ? (Math.random() > 0.5 ? '1' : '0') : '',
          colorKey: isAccent ? 'accent' : i % 3 === 0 ? 'secondary' : 'ink',
        });
      }
    }

    function resize() {
      if (!canvas || !ctx) return;
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildParticles();
    }

    function draw(animatePositions: boolean) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      const maxDistSq = coarsePointer ? 9500 : 14500;
      const pointerRadius = 175;
      const pointerActive = pointer.active && !coarsePointer && !reducedMotion.matches;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (animatePositions) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;

          if (pointerActive) {
            const dx = p.x - pointer.x;
            const dy = p.y - pointer.y;
            const dSq = dx * dx + dy * dy;
            if (dSq > 1 && dSq < pointerRadius * pointerRadius) {
              const d = Math.sqrt(dSq);
              const push = (1 - d / pointerRadius) * 1.4;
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

        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const lx = p.x - q.x;
          const ly = p.y - q.y;
          const distSq = lx * lx + ly * ly;
          if (distSq < maxDistSq) {
            ctx.strokeStyle =
              p.colorKey === 'accent' || q.colorKey === 'accent' ? colors.accent : colors.secondary;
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

    function frame(now: number) {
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

    const themeObserver = new MutationObserver(() => {
      colors = readColors();
      if (!shouldAnimate()) draw(false);
    });
    themeObserver.observe(root, { attributes: true, attributeFilter: ['data-theme'] });

    function onPointerMove(event: PointerEvent) {
      if (coarsePointer || reducedMotion.matches || event.pointerType === 'touch') return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    }

    function onPointerLeave() {
      pointer.active = false;
    }

    function onResize() {
      resize();
      sync();
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    root.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', sync);
    reducedMotion.addEventListener('change', sync);

    resize();
    sync();

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      root.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', sync);
      reducedMotion.removeEventListener('change', sync);
    };
  }, []);

  return <canvas ref={canvasRef} className="ambient-canvas" id="ambient-canvas" aria-hidden="true" />;
}
