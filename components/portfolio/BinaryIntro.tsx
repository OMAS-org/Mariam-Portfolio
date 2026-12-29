'use client';

import { useEffect, useRef, useState } from 'react';

interface BinaryIntroProps {
  onOpened: () => void;
}

export function BinaryIntro({ onOpened }: BinaryIntroProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const rainRef = useRef<HTMLCanvasElement | null>(null);
  const openBtnRef = useRef<HTMLButtonElement | null>(null);
  const [helloText, setHelloText] = useState('Hello');
  const [titleText, setTitleText] = useState('Mariam Sayed');
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    const canvas = rainRef.current;
    if (!dialog || typeof dialog.showModal !== 'function') {
      onOpened();
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const root = document.documentElement;
    const cursorEl = document.getElementById('cursor');

    if (!dialog.open) {
      try {
        dialog.showModal();
      } catch {
        onOpened();
        return;
      }
    }

    if (cursorEl && cursorEl.parentNode !== dialog) {
      dialog.appendChild(cursorEl);
    }
    root.classList.add('intro-lock');

    if (openBtnRef.current) {
      try {
        openBtnRef.current.focus({ preventScroll: true });
      } catch {
        openBtnRef.current.focus();
      }
    }

    // Binary rain setup
    const ctx = canvas?.getContext('2d') ?? null;
    let rafId: number | null = null;
    let width = 1;
    let height = 1;
    let fontSize = 16;
    let columns = 0;
    let drops: number[] = [];
    let speeds: number[] = [];
    let lastFrame = 0;
    let active = true;

    const computed = window.getComputedStyle(root);
    const isDark = root.dataset.theme === 'dark';
    const colors = [
      computed.getPropertyValue('--color-accent').trim() || '#a63d2a',
      computed.getPropertyValue('--color-secondary').trim() || '#1f5c58',
      computed.getPropertyValue('--color-ink').trim() || '#1d1a16',
    ];
    const fadeFill = isDark ? 'rgba(23, 21, 18, 0.12)' : 'rgba(244, 239, 229, 0.14)';

    function resizeRain() {
      if (!canvas || !ctx) return;
      width = Math.max(1, window.innerWidth);
      height = Math.max(1, window.innerHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      fontSize = width < 480 ? 13 : 16;
      columns = Math.ceil(width / fontSize);
      drops = Array.from({ length: columns }, () => Math.random() * -40);
      speeds = Array.from({ length: columns }, () => 0.28 + Math.random() * 0.45);
    }

    function drawStaticRain() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      ctx.font = `${fontSize}px ui-monospace, "SFMono-Regular", Consolas, monospace`;
      const rows = Math.ceil(height / fontSize);
      for (let i = 0; i < columns; i += 2) {
        for (let r = 0; r < rows; r += 3) {
          const bit = (i + r) % 2 === 0 ? '0' : '1';
          ctx.fillStyle = (i + r) % 5 === 0 ? colors[0] : colors[1];
          ctx.globalAlpha = 0.16;
          ctx.fillText(bit, i * fontSize, r * fontSize);
        }
      }
      ctx.globalAlpha = 1;
    }

    function stepRain(now: number) {
      if (!active || !ctx || reducedMotion.matches) {
        rafId = null;
        return;
      }
      if (now - lastFrame >= 45) {
        lastFrame = now;
        ctx.fillStyle = fadeFill;
        ctx.fillRect(0, 0, width, height);
        ctx.font = `${fontSize}px ui-monospace, "SFMono-Regular", Consolas, monospace`;

        for (let i = 0; i < columns; i += 1) {
          const bit = Math.random() > 0.5 ? '1' : '0';
          const y = drops[i] * fontSize;
          const tint = i % 5 === 0 ? colors[0] : i % 3 === 0 ? colors[1] : colors[2];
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
      rafId = window.requestAnimationFrame(stepRain);
    }

    resizeRain();
    if (reducedMotion.matches) {
      drawStaticRain();
    } else {
      rafId = window.requestAnimationFrame(stepRain);
    }

    // Binary decode effect for Hello and Mariam Sayed
    if (!reducedMotion.matches) {
      const start = window.performance.now();
      const decode = (target: string, duration: number, setter: (v: string) => void) => {
        const tick = (now: number) => {
          if (!active) return;
          const progress = Math.min(1, (now - start) / duration);
          const revealed = Math.floor(progress * target.length);
          let out = '';
          for (let i = 0; i < target.length; i += 1) {
            const ch = target.charAt(i);
            out += ch === ' ' || i < revealed ? ch : Math.random() > 0.5 ? '1' : '0';
          }
          setter(out);
          if (progress < 1) {
            window.requestAnimationFrame(tick);
          } else {
            setter(target);
          }
        };
        window.requestAnimationFrame(tick);
      };
      decode('Hello', 550, setHelloText);
      decode('Mariam Sayed', 950, setTitleText);
    }

    function onCancel(event: Event) {
      event.preventDefault();
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
      }
    }

    function onResize() {
      resizeRain();
      if (reducedMotion.matches) drawStaticRain();
    }

    dialog.addEventListener('cancel', onCancel);
    dialog.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      active = false;
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      dialog.removeEventListener('cancel', onCancel);
      dialog.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      root.classList.remove('intro-lock');
    };
  }, [onOpened]);

  function handleOpenPortfolio() {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open || leaving) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finish = () => {
      const cursorEl = document.getElementById('cursor');
      if (cursorEl && cursorEl.parentNode !== document.body) {
        document.body.appendChild(cursorEl);
      }
      if (dialog.open) dialog.close();
      document.documentElement.classList.remove('intro-lock');
      setLeaving(false);
      onOpened();
      const main = document.getElementById('main-content');
      if (main) {
        try {
          main.focus({ preventScroll: true });
        } catch {
          main.focus();
        }
      }
    };

    if (reducedMotion.matches) {
      finish();
      return;
    }

    setLeaving(true);
    window.setTimeout(finish, 900);
  }

  return (
    <dialog
      ref={dialogRef}
      className={`intro${leaving ? ' is-leaving' : ''}`}
      id="intro"
      aria-labelledby="intro-title"
      aria-describedby="intro-sub"
    >
      <canvas ref={rainRef} className="intro__rain" id="binary-rain" aria-hidden="true" />
      <div className="intro__vignette" aria-hidden="true" />
      <div className="intro__frame">
        <div className="intro__top">
          <span className="intro__brand">
            <svg className="mark" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
              <use href="#mark-mariam" />
            </svg>
            <span>01001101 · Mariam Sayed</span>
          </span>
          <span className="intro__meta">FCAI · Cairo University</span>
        </div>

        <div className="intro__center">
          <p className="intro__hello">{helloText}</p>
          <h2 className="intro__title" id="intro-title">
            {titleText}
          </h2>
          <p className="intro__binary-line" aria-hidden="true">
            01001000 01100101 01101100 01101100 01101111 · 01001101 01100001 01110010 01101001 01100001 01101101
          </p>

          <button
            ref={openBtnRef}
            className="intro__open"
            id="intro-open"
            type="button"
            onClick={handleOpenPortfolio}
            aria-label="Open the portfolio of Mariam Sayed"
          >
            <span className="intro__open-ring" aria-hidden="true" />
            <span className="intro__open-text">Open the portfolio</span>
            <svg
              className="icon icon--sm"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              <use href="#icon-arrow-right" />
            </svg>
          </button>
        </div>

        <div className="intro__bottom">
          <span className="intro__note" id="intro-sub">
            Computer Science Portfolio · Cairo University
          </span>
          <span className="intro__meta">Press Enter or click to open</span>
        </div>
      </div>
    </dialog>
  );
}
