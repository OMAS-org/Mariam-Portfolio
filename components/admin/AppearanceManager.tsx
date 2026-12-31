'use client';

import { useState } from 'react';
import type { PortfolioContentData } from '@/types/database';

interface AppearanceManagerProps {
  initialContent: PortfolioContentData;
}

function hexToRgb(hex: string): [number, number, number] | null {
  const clean = hex.replace('#', '').trim();
  if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
  return [
    parseInt(clean.slice(0, 2), 16),
    parseInt(clean.slice(2, 4), 16),
    parseInt(clean.slice(4, 6), 16),
  ];
}

function relativeLuminance(rgb: [number, number, number]): number {
  const [r, g, b] = rgb.map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(hexA: string, hexB: string): number | null {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  if (!a || !b) return null;
  const l1 = relativeLuminance(a);
  const l2 = relativeLuminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

export function AppearanceManager({ initialContent }: AppearanceManagerProps) {
  const [content, setContent] = useState<PortfolioContentData>(initialContent);
  const [saving, setSaving] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const lightContrast = contrastRatio(content.branding.primary_color, '#f6f7fb');
  const darkContrast = contrastRatio(content.branding.secondary_color, '#18112b');

  async function saveSection(key: 'branding' | 'intro' | 'navigation' | 'seo') {
    setSaving(key);
    setFeedback(null);
    try {
      const res = await fetch('/api/admin/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ section_key: key, data: content[key] }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save');
      setFeedback(`Saved "${key}" configuration.`);
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(null);
    }
  }

  return (
    <div className="admin-form">
      {feedback && <div className="admin-alert admin-alert--info">{feedback}</div>}

      {/* Branding & Appearance */}
      <section className="admin-panel">
        <h2 className="admin-panel__title">Branding &amp; Appearance</h2>
        <div className="admin-form">
          <div className="admin-form-row">
            <div className="admin-field">
              <label htmlFor="brand-logo">Logo Asset URL</label>
              <input
                id="brand-logo"
                value={content.branding.logo_url}
                onChange={(e) =>
                  setContent({
                    ...content,
                    branding: { ...content.branding, logo_url: e.target.value },
                  })
                }
              />
            </div>
            <div className="admin-field">
              <label htmlFor="brand-theme">Default Theme</label>
              <select
                id="brand-theme"
                value={content.branding.default_theme}
                onChange={(e) =>
                  setContent({
                    ...content,
                    branding: {
                      ...content.branding,
                      default_theme: e.target.value as 'light' | 'dark',
                    },
                  })
                }
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
              </select>
            </div>
          </div>

          <div className="admin-form-row">
            <div className="admin-field">
              <label htmlFor="brand-primary">
                Primary Accent Hex{' '}
                {lightContrast !== null && `(${lightContrast.toFixed(2)}:1 on Light)`}
              </label>
              <input
                id="brand-primary"
                value={content.branding.primary_color}
                onChange={(e) =>
                  setContent({
                    ...content,
                    branding: { ...content.branding, primary_color: e.target.value },
                  })
                }
              />
            </div>
            <div className="admin-field">
              <label htmlFor="brand-secondary">
                Secondary / Dark Accent Hex{' '}
                {darkContrast !== null && `(${darkContrast.toFixed(2)}:1 on Dark)`}
              </label>
              <input
                id="brand-secondary"
                value={content.branding.secondary_color}
                onChange={(e) =>
                  setContent({
                    ...content,
                    branding: { ...content.branding, secondary_color: e.target.value },
                  })
                }
              />
            </div>
          </div>

          {(lightContrast !== null && lightContrast < 4.5) ||
          (darkContrast !== null && darkContrast < 4.5) ? (
            <div className="admin-alert">
              Warning: WCAG 2.2 AA recommends at least 4.5:1 contrast for text/accent pairs.
            </div>
          ) : null}

          <button
            type="button"
            className="btn btn--primary"
            disabled={saving === 'branding'}
            onClick={() => void saveSection('branding')}
          >
            {saving === 'branding' ? 'Saving...' : 'Save Branding'}
          </button>
        </div>
      </section>

      {/* Intro Management */}
      <section className="admin-panel">
        <h2 className="admin-panel__title">Intro Management</h2>
        <div className="admin-form">
          <div className="admin-form-row">
            <div className="admin-field">
              <label htmlFor="intro-welcome">Welcome Label</label>
              <input
                id="intro-welcome"
                value={content.intro.welcome_label}
                onChange={(e) =>
                  setContent({
                    ...content,
                    intro: { ...content.intro, welcome_label: e.target.value },
                  })
                }
              />
            </div>
            <div className="admin-field">
              <label htmlFor="intro-headline">Discovery Headline</label>
              <input
                id="intro-headline"
                value={content.intro.headline}
                onChange={(e) =>
                  setContent({
                    ...content,
                    intro: { ...content.intro, headline: e.target.value },
                  })
                }
              />
            </div>
            <div className="admin-field">
              <label htmlFor="intro-cta">Enter Button Label</label>
              <input
                id="intro-cta"
                value={content.intro.cta_label}
                onChange={(e) =>
                  setContent({
                    ...content,
                    intro: { ...content.intro, cta_label: e.target.value },
                  })
                }
              />
            </div>
          </div>

          <div className="admin-field">
            <label htmlFor="intro-invite">Invitation Message</label>
            <textarea
              id="intro-invite"
              value={content.intro.invitation_text}
              onChange={(e) =>
                setContent({
                  ...content,
                  intro: { ...content.intro, invitation_text: e.target.value },
                })
              }
            />
          </div>

          <div className="frame-editor__controls">
            <label>
              <input
                type="checkbox"
                checked={content.intro.enabled}
                onChange={(e) =>
                  setContent({
                    ...content,
                    intro: { ...content.intro, enabled: e.target.checked },
                  })
                }
              />{' '}
              Show Intro on Fresh Page Load (No Skip / No Replay preserved)
            </label>
            <button
              type="button"
              className="btn btn--primary"
              disabled={saving === 'intro'}
              onClick={() => void saveSection('intro')}
            >
              {saving === 'intro' ? 'Saving...' : 'Save Intro Settings'}
            </button>
          </div>
        </div>
      </section>

      {/* Navigation Management */}
      <section className="admin-panel">
        <h2 className="admin-panel__title">Navigation Management</h2>
        <div className="admin-form">
          {content.navigation.items.map((item, idx) => (
            <div key={item.id} className="admin-form-row">
              <div className="admin-field">
                <label htmlFor={`nav-label-${item.id}`}>Section: {item.id}</label>
                <input
                  id={`nav-label-${item.id}`}
                  value={item.label}
                  onChange={(e) => {
                    const next = [...content.navigation.items];
                    next[idx] = { ...item, label: e.target.value };
                    setContent({ ...content, navigation: { items: next } });
                  }}
                />
              </div>
              <div className="frame-editor__controls">
                <label>
                  <input
                    type="checkbox"
                    checked={item.visible}
                    onChange={(e) => {
                      const next = [...content.navigation.items];
                      next[idx] = { ...item, visible: e.target.checked };
                      setContent({ ...content, navigation: { items: next } });
                    }}
                  />{' '}
                  Visible in Navbar
                </label>
              </div>
            </div>
          ))}
          <button
            type="button"
            className="btn btn--primary"
            disabled={saving === 'navigation'}
            onClick={() => void saveSection('navigation')}
          >
            {saving === 'navigation' ? 'Saving...' : 'Save Navigation'}
          </button>
        </div>
      </section>

      {/* SEO Management */}
      <section className="admin-panel">
        <h2 className="admin-panel__title">SEO &amp; Social Sharing</h2>
        <div className="admin-form">
          <div className="admin-field">
            <label htmlFor="seo-title">Open Graph Title</label>
            <input
              id="seo-title"
              value={content.seo.og_title}
              onChange={(e) =>
                setContent({ ...content, seo: { ...content.seo, og_title: e.target.value } })
              }
            />
          </div>
          <div className="admin-field">
            <label htmlFor="seo-desc">Open Graph Description</label>
            <textarea
              id="seo-desc"
              value={content.seo.og_description}
              onChange={(e) =>
                setContent({
                  ...content,
                  seo: { ...content.seo, og_description: e.target.value },
                })
              }
            />
          </div>
          <div className="admin-field">
            <label htmlFor="seo-img">Open Graph Image URL</label>
            <input
              id="seo-img"
              value={content.seo.og_image_url ?? ''}
              onChange={(e) =>
                setContent({
                  ...content,
                  seo: { ...content.seo, og_image_url: e.target.value || null },
                })
              }
            />
          </div>
          <button
            type="button"
            className="btn btn--primary"
            disabled={saving === 'seo'}
            onClick={() => void saveSection('seo')}
          >
            {saving === 'seo' ? 'Saving...' : 'Save SEO Settings'}
          </button>
        </div>
      </section>
    </div>
  );
}
