'use client';

import { useEffect } from 'react';

export function CustomCursor() {
  useEffect(() => {
    const cursor = document.getElementById('cursor');
    if (!cursor) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId: number | null = null;
    let enabled = false;

    function updateEnabled() {
      enabled = finePointer.matches && !reducedMotion.matches;
      document.body.classList.toggle('has-custom-cursor', enabled);
      if (!enabled && cursor) {
        cursor.classList.remove('is-ready', 'active');
        if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      }
    }

    function tick() {
      if (!enabled || !cursor) {
        rafId = null;
        return;
      }
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      cursor.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      rafId = window.requestAnimationFrame(tick);
    }

    function onPointerMove(event: PointerEvent) {
      if (!enabled || event.pointerType === 'touch' || !cursor) return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!cursor.classList.contains('is-ready')) {
        currentX = targetX;
        currentY = targetY;
        cursor.classList.add('is-ready');
      }
      if (rafId === null) rafId = window.requestAnimationFrame(tick);
    }

    function onPointerOver(event: PointerEvent) {
      if (!enabled || !cursor) return;
      const target = event.target as HTMLElement | null;
      const interactive = target?.closest('a, button, summary, .skill-pill, .project-card');
      cursor.classList.toggle('active', Boolean(interactive));
    }

    function onPointerLeave() {
      cursor?.classList.remove('is-ready', 'active');
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerover', onPointerOver, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave, { passive: true });
    finePointer.addEventListener('change', updateEnabled);
    reducedMotion.addEventListener('change', updateEnabled);

    updateEnabled();

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerover', onPointerOver);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
      finePointer.removeEventListener('change', updateEnabled);
      reducedMotion.removeEventListener('change', updateEnabled);
      document.body.classList.remove('has-custom-cursor');
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return <div className="cursor-follower" id="cursor" aria-hidden="true" />;
}
