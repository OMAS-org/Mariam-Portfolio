'use client';

import { useEffect } from 'react';

function detectDeviceType(): 'desktop' | 'tablet' | 'mobile' {
  if (typeof window === 'undefined') return 'desktop';
  const w = window.innerWidth;
  if (w < 640) return 'mobile';
  if (w < 1024) return 'tablet';
  return 'desktop';
}

export function trackPortfolioEvent(payload: {
  event_type: 'page_view' | 'section_view' | 'project_click' | 'social_click' | 'certificate_click';
  path?: string;
  section_id?: string | null;
  target_label?: string | null;
  project_id?: string | null;
}) {
  if (typeof window === 'undefined') return;
  try {
    const body = JSON.stringify({
      event_type: payload.event_type,
      path: payload.path ?? window.location.pathname,
      section_id: payload.section_id ?? null,
      target_label: payload.target_label ?? null,
      project_id: payload.project_id ?? null,
      device_type: detectDeviceType(),
    });
    if (navigator.sendBeacon) {
      navigator.sendBeacon('/api/analytics', new Blob([body], { type: 'application/json' }));
    } else {
      void fetch('/api/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        keepalive: true,
      });
    }
  } catch {
    /* Never block UX on analytics failures */
  }
}

export function AnalyticsTracker() {
  useEffect(() => {
    trackPortfolioEvent({ event_type: 'page_view', path: window.location.pathname });

    const seenSections = new Set<string>();
    const sections = Array.from(document.querySelectorAll('main section[id]'));
    if (!sections.length || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            if (id && !seenSections.has(id)) {
              seenSections.add(id);
              trackPortfolioEvent({ event_type: 'section_view', section_id: id });
            }
          }
        }
      },
      { threshold: 0.35 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return null;
}
