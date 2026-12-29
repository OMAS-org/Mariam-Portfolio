'use client';

import { useState } from 'react';
import type { ImageFramingConfig, PortfolioContentData } from '@/types/database';
import { FrameEditor } from '@/components/framing/FrameEditor';

interface ContentManagerProps {
  initialContent: PortfolioContentData;
  initialFramingByKey: Record<string, ImageFramingConfig>;
}

export function ContentManager({
  initialContent,
  initialFramingByKey,
}: ContentManagerProps) {
  const [content, setContent] = useState<PortfolioContentData>(initialContent);
  const [framingByKey, setFramingByKey] = useState(initialFramingByKey);
  const [savingSection, setSavingSection] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  async function saveSection<K extends keyof PortfolioContentData>(sectionKey: K) {
    setSavingSection(sectionKey);
    setFeedback(null);
    try {
      const res = await fetch('/api/admin/content', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          section_key: sectionKey,
          data: content[sectionKey],
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save section');
      setFeedback(`Saved "${sectionKey}" section.`);
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Save error');
    } finally {
      setSavingSection(null);
    }
  }

  async function uploadFile(file: File, folder: 'profile' | 'documents'): Promise<string> {
    const fd = new FormData();
    fd.append('file', file);
    fd.append('folder', folder);
    const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Upload failed');
    return data.publicUrl as string;
  }

  return (
    <div className="admin-form">
      {feedback && <div className="admin-alert admin-alert--info">{feedback}</div>}

      {/* Hero Content */}
      <section className="admin-panel">
        <h2 className="admin-panel__title">Hero Section</h2>
        <div className="admin-form">
          <div className="admin-form-row">
            <div className="admin-field">
              <label htmlFor="hero-headline">Headline</label>
              <input
                id="hero-headline"
                value={content.hero.headline}
                onChange={(e) =>
                  setContent({ ...content, hero: { ...content.hero, headline: e.target.value } })
                }
              />
            </div>
            <div className="admin-field">
              <label htmlFor="hero-badge">Status Badge</label>
              <input
                id="hero-badge"
                value={content.hero.status_badge}
                onChange={(e) =>
                  setContent({
                    ...content,
                    hero: { ...content.hero, status_badge: e.target.value },
                  })
                }
              />
            </div>
          </div>

          <div className="admin-field">
            <label htmlFor="hero-identity">Supporting Identity Line</label>
            <input
              id="hero-identity"
              value={content.hero.identity_line}
              onChange={(e) =>
                setContent({
                  ...content,
                  hero: { ...content.hero, identity_line: e.target.value },
                })
              }
            />
          </div>

          <div className="admin-form-row">
            <div className="admin-field">
              <label htmlFor="hero-portrait-upload">Upload Portrait Photo</label>
              <input
                id="hero-portrait-upload"
                type="file"
                accept="image/webp,image/png,image/jpeg"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  try {
                    const url = await uploadFile(f, 'profile');
                    setContent((prev) => ({
                      ...prev,
                      hero: { ...prev.hero, portrait_url: url },
                    }));
                    setFeedback('Portrait uploaded. Adjust framing below and save Hero.');
                  } catch (err) {
                    setFeedback(err instanceof Error ? err.message : 'Upload failed');
                  }
                }}
              />
            </div>
            <div className="admin-field">
              <label htmlFor="hero-portrait-alt">Portrait Alt Text</label>
              <input
                id="hero-portrait-alt"
                value={content.hero.portrait_alt ?? ''}
                onChange={(e) =>
                  setContent({
                    ...content,
                    hero: { ...content.hero, portrait_alt: e.target.value || null },
                  })
                }
              />
            </div>
          </div>

          <div className="admin-form-row">
            <div className="admin-field">
              <label htmlFor="hero-cv-upload">Upload CV PDF (Private until approved)</label>
              <input
                id="hero-cv-upload"
                type="file"
                accept="application/pdf"
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  try {
                    const url = await uploadFile(f, 'documents');
                    setContent((prev) => ({
                      ...prev,
                      hero: { ...prev.hero, cv_url: url },
                    }));
                    setFeedback('CV uploaded. Check public approval if ready to publish.');
                  } catch (err) {
                    setFeedback(err instanceof Error ? err.message : 'Upload failed');
                  }
                }}
              />
            </div>
            <div className="admin-field">
              <label>
                <input
                  type="checkbox"
                  checked={content.hero.cv_public_approved}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      hero: { ...content.hero, cv_public_approved: e.target.checked },
                    })
                  }
                />{' '}
                Approve CV for public Download CV button
              </label>
            </div>
          </div>

          <button
            type="button"
            className="btn btn--primary"
            disabled={savingSection === 'hero'}
            onClick={() => void saveSection('hero')}
          >
            {savingSection === 'hero' ? 'Saving...' : 'Save Hero Section'}
          </button>
        </div>

        {content.hero.portrait_url && (
          <div style={{ marginTop: '1.5rem' }}>
            <h3 className="admin-panel__title">Hero Portrait Framing (4:5)</h3>
            <FrameEditor
              targetKey="hero:portrait"
              imageUrl={content.hero.portrait_url}
              desktopFrame={{ width: 320, height: 400 }}
              mobileFrame={{ width: 260, height: 325 }}
              initialConfig={framingByKey['hero:portrait'] ?? null}
              onSaved={(cfg) =>
                setFramingByKey((prev) => ({ ...prev, [cfg.target_key]: cfg }))
              }
            />
          </div>
        )}
      </section>

      {/* About Content */}
      <section className="admin-panel">
        <h2 className="admin-panel__title">About Section</h2>
        <div className="admin-form">
          <div className="admin-field">
            <label htmlFor="about-lead">Lead Statement</label>
            <input
              id="about-lead"
              value={content.about.lead_statement}
              onChange={(e) =>
                setContent({
                  ...content,
                  about: { ...content.about, lead_statement: e.target.value },
                })
              }
            />
          </div>
          <div className="admin-form-row">
            <div className="admin-field">
              <label htmlFor="about-year">Academic Year / Focus</label>
              <input
                id="about-year"
                value={content.about.academic_year ?? ''}
                onChange={(e) =>
                  setContent({
                    ...content,
                    about: { ...content.about, academic_year: e.target.value || null },
                  })
                }
              />
            </div>
            <div className="admin-field">
              <label htmlFor="about-langs">Spoken Languages</label>
              <input
                id="about-langs"
                value={content.about.languages ?? ''}
                onChange={(e) =>
                  setContent({
                    ...content,
                    about: { ...content.about, languages: e.target.value || null },
                  })
                }
              />
            </div>
          </div>
          <div className="admin-field">
            <label htmlFor="about-intro">Personal Introduction</label>
            <textarea
              id="about-intro"
              value={content.about.introduction}
              onChange={(e) =>
                setContent({
                  ...content,
                  about: { ...content.about, introduction: e.target.value },
                })
              }
            />
          </div>
          <div className="admin-field">
            <label htmlFor="about-interests">Areas of Interest &amp; Focus</label>
            <textarea
              id="about-interests"
              value={content.about.interests_and_goals}
              onChange={(e) =>
                setContent({
                  ...content,
                  about: { ...content.about, interests_and_goals: e.target.value },
                })
              }
            />
          </div>
          <button
            type="button"
            className="btn btn--primary"
            disabled={savingSection === 'about'}
            onClick={() => void saveSection('about')}
          >
            {savingSection === 'about' ? 'Saving...' : 'Save About Section'}
          </button>
        </div>
      </section>

      {/* Skills Carousels */}
      <section className="admin-panel">
        <h2 className="admin-panel__title">Skills Carousels</h2>
        <div className="admin-form">
          {content.skills.groups.map((group, idx) => (
            <div key={group.id} className="admin-form-row">
              <div className="admin-field">
                <label htmlFor={`skill-title-${group.id}`}>Group {idx + 1} Title</label>
                <input
                  id={`skill-title-${group.id}`}
                  value={group.title}
                  onChange={(e) => {
                    const next = [...content.skills.groups];
                    next[idx] = { ...group, title: e.target.value };
                    setContent({ ...content, skills: { groups: next } });
                  }}
                />
              </div>
              <div className="admin-field">
                <label htmlFor={`skill-items-${group.id}`}>
                  Skills (comma-separated)
                </label>
                <input
                  id={`skill-items-${group.id}`}
                  value={group.items.join(', ')}
                  onChange={(e) => {
                    const next = [...content.skills.groups];
                    next[idx] = {
                      ...group,
                      items: e.target.value
                        .split(',')
                        .map((s) => s.trim())
                        .filter(Boolean),
                    };
                    setContent({ ...content, skills: { groups: next } });
                  }}
                />
              </div>
            </div>
          ))}
          <button
            type="button"
            className="btn btn--primary"
            disabled={savingSection === 'skills'}
            onClick={() => void saveSection('skills')}
          >
            {savingSection === 'skills' ? 'Saving...' : 'Save Skills'}
          </button>
        </div>
      </section>

      {/* Social Links & Direct Contact */}
      <section className="admin-panel">
        <h2 className="admin-panel__title">Social Links &amp; Direct Contact</h2>
        <div className="admin-form">
          <div className="admin-form-row">
            <div className="admin-field">
              <label htmlFor="soc-linkedin">LinkedIn URL</label>
              <input
                id="soc-linkedin"
                type="url"
                value={content.social_links.linkedin_url ?? ''}
                onChange={(e) =>
                  setContent({
                    ...content,
                    social_links: {
                      ...content.social_links,
                      linkedin_url: e.target.value || null,
                    },
                  })
                }
              />
            </div>
            <div className="admin-field">
              <label htmlFor="soc-github">GitHub URL</label>
              <input
                id="soc-github"
                type="url"
                value={content.social_links.github_url ?? ''}
                onChange={(e) =>
                  setContent({
                    ...content,
                    social_links: {
                      ...content.social_links,
                      github_url: e.target.value || null,
                    },
                  })
                }
              />
            </div>
            <div className="admin-field">
              <label htmlFor="soc-linktree">Linktree URL</label>
              <input
                id="soc-linktree"
                type="url"
                value={content.social_links.linktree_url ?? ''}
                onChange={(e) =>
                  setContent({
                    ...content,
                    social_links: {
                      ...content.social_links,
                      linktree_url: e.target.value || null,
                    },
                  })
                }
              />
            </div>
          </div>
          <div className="admin-form-row">
            <div className="admin-field">
              <label htmlFor="soc-email">Public Email</label>
              <input
                id="soc-email"
                type="email"
                value={content.social_links.email ?? ''}
                onChange={(e) =>
                  setContent({
                    ...content,
                    social_links: {
                      ...content.social_links,
                      email: e.target.value || null,
                    },
                  })
                }
              />
            </div>
            <div className="admin-field">
              <label htmlFor="soc-prompt">Contact Prompt</label>
              <input
                id="soc-prompt"
                value={content.social_links.contact_prompt}
                onChange={(e) =>
                  setContent({
                    ...content,
                    social_links: {
                      ...content.social_links,
                      contact_prompt: e.target.value,
                    },
                  })
                }
              />
            </div>
          </div>
          <button
            type="button"
            className="btn btn--primary"
            disabled={savingSection === 'social_links'}
            onClick={() => void saveSection('social_links')}
          >
            {savingSection === 'social_links' ? 'Saving...' : 'Save Social & Contact'}
          </button>
        </div>
      </section>
    </div>
  );
}
