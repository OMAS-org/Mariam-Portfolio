'use client';

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  currentAlpha: number;
  isStar: boolean;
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

    let width = 1;
    let height = 1;
    let particles: Particle[] = [];
    const mouse = { x: -1000, y: -1000, pressed: false };
    const offset = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let rafId: number | null = null;
    let resizeTimer = 0;

    function getPalette() {
      const isDark = root.dataset.theme === 'dark';
      return isDark
        ? {
            primaryRgb: '172, 117, 255', // #AC75FF
            hexGlow: '#D9BFFF',
            strokeRgb: '182, 166, 220',
          }
        : {
            primaryRgb: '116, 68, 227', // #7444E3
            hexGlow: '#4922AE',
            strokeRgb: '90, 82, 115',
          };
    }

    let palette = getPalette();

    function shouldAnimate() {
      return !reducedMotion.matches && !document.hidden;
    }

    function createParticle(): Particle {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 0.3 + 0.1;
      const alpha = Math.random() * 0.5 + 0.1;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 2 + 1,
        alpha,
        currentAlpha: alpha,
        isStar: Math.random() > 0.9,
      };
    }

    function resize() {
      if (!canvas || !ctx) return;
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    }

    function initParticles() {
      resize();
      particles = [];
      const numParticles = Math.min(Math.floor((width * height) / 10000), 100);
      for (let i = 0; i < numParticles; i += 1) {
        particles.push(createParticle());
      }
    }

    function drawConnections(ox: number, oy: number) {
      if (!ctx) return;
      ctx.shadowBlur = 0;
      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 12000) {
            const opacity = 1 - distSq / 12000;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(${palette.strokeRgb}, ${opacity * 0.16})`;
            ctx.lineWidth = 1;
            ctx.moveTo(particles[i].x + ox, particles[i].y + oy);
            ctx.lineTo(particles[j].x + ox, particles[j].y + oy);
            ctx.stroke();
          }
        }
      }
    }

    function drawFrame(stepParticles: boolean) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      offset.x += (offset.targetX - offset.x) * 0.05;
      offset.y += (offset.targetY - offset.y) * 0.05;
      const ox = offset.x * 0.15;
      const oy = offset.y * 0.15;

      if (stepParticles) {
        for (let i = 0; i < particles.length; i += 1) {
          const p = particles[i];
          p.x += p.vx;
          p.y += p.vy;

          const dx = p.x - (mouse.x - ox);
          const dy = p.y - (mouse.y - oy);
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist > 0.001 && dist < 200) {
            const force = (200 - dist) / 200;
            p.x += (dx / dist) * force * 1.5;
            p.y += (dy / dist) * force * 1.5;
            p.currentAlpha = Math.min(p.alpha + force * 0.5, 1);
          } else {
            p.currentAlpha = p.alpha;
          }

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }
      }

      drawConnections(ox, oy);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        ctx.beginPath();
        ctx.arc(p.x + ox, p.y + oy, p.isStar ? p.size * 1.5 : p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${palette.primaryRgb}, ${p.currentAlpha})`;
        if (p.isStar) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = palette.hexGlow;
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    }

    function animate() {
      rafId = null;
      if (!shouldAnimate()) return;
      drawFrame(true);
      rafId = window.requestAnimationFrame(animate);
    }

    function sync() {
      if (shouldAnimate()) {
        if (rafId === null) {
          rafId = window.requestAnimationFrame(animate);
        }
      } else {
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
        drawFrame(false);
      }
    }

    const themeObserver = new MutationObserver(() => {
      palette = getPalette();
      if (!shouldAnimate()) drawFrame(false);
    });
    themeObserver.observe(root, { attributes: true, attributeFilter: ['data-theme'] });

    function onMouseMove(e: MouseEvent) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (mouse.pressed && !reducedMotion.matches) {
        offset.targetX += e.movementX * 0.2;
        offset.targetY += e.movementY * 0.2;
      }
    }

    function onMouseDown() {
      mouse.pressed = true;
    }

    function onMouseUp() {
      mouse.pressed = false;
    }

    function onTouchStart(e: TouchEvent) {
      if (e.touches.length > 0) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
        mouse.pressed = true;
      }
    }

    function onTouchMove(e: TouchEvent) {
      if (e.touches.length > 0) {
        mouse.x = e.touches[0].clientX;
        mouse.y = e.touches[0].clientY;
      }
    }

    function onTouchEnd() {
      mouse.pressed = false;
      mouse.x = -1000;
      mouse.y = -1000;
    }

    function onResize() {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        initParticles();
        sync();
      }, 200);
    }

    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mousedown', onMouseDown, { passive: true });
    document.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('touchstart', onTouchStart, { passive: true });
    document.addEventListener('touchmove', onTouchMove, { passive: true });
    document.addEventListener('touchend', onTouchEnd, { passive: true });
    document.addEventListener('visibilitychange', sync);
    reducedMotion.addEventListener('change', sync);

    initParticles();
    sync();

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.clearTimeout(resizeTimer);
      themeObserver.disconnect();
      window.removeEventListener('resize', onResize);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('touchstart', onTouchStart);
      document.removeEventListener('touchmove', onTouchMove);
      document.removeEventListener('touchend', onTouchEnd);
      document.removeEventListener('visibilitychange', sync);
      reducedMotion.removeEventListener('change', sync);
    };
  }, []);

  return <canvas ref={canvasRef} className="ambient-canvas" id="ambient-canvas" aria-hidden="true" />;
}
