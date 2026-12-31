'use client';

import { useEffect, useRef } from 'react';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

export function TiltCard({ children, className = '', maxTilt = 7 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointer = window.matchMedia('(pointer: coarse)');
    let rafId: number | null = null;
    let targetX = 0;
    let targetY = 0;
    let hovering = false;

    function applyTransform() {
      rafId = null;
      if (!el) return;
      if (!hovering) {
        el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
        return;
      }
      el.style.transform = `perspective(900px) rotateX(${targetX.toFixed(2)}deg) rotateY(${targetY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`;
    }

    function onPointerMove(e: PointerEvent) {
      if (reducedMotion.matches || coarsePointer.matches || e.pointerType === 'touch' || !el) {
        return;
      }
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = -py * maxTilt * 2;
      targetY = px * maxTilt * 2;
      hovering = true;
      if (rafId === null) rafId = window.requestAnimationFrame(applyTransform);
    }

    function onPointerLeave() {
      hovering = false;
      if (rafId === null) rafId = window.requestAnimationFrame(applyTransform);
    }

    el.addEventListener('pointermove', onPointerMove, { passive: true });
    el.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [maxTilt]);

  return (
    <div ref={ref} className={`tilt-card ${className}`}>
      {children}
    </div>
  );
}
