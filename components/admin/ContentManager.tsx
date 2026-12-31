'use client';

import { useState } from 'react';
import type { ImageFramingConfig, PortfolioContentData, TimelineEntry } from '@/types/database';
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

  function moveSkillGroup(index: number, delta: -1 | 1) {
    const next = [...content.skills.groups];
    const target = index + delta;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setContent({ ...content, skills: { ...content.skills, groups: next } });
  }

  function moveTimelineEntry(index: number, delta: -1 | 1) {
    const next = [...content.timeline.entries];
    const target = index + delta;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setContent({ ...content, timeline: { ...content.timeline, entries: next } });
  }

  return (
    <div className="admin-form">
      {feedback && <div className="admin-alert admin-alert--info">{feedback}</div>}

      {/* 1. General Settings */}
      <section className="admin-panel">
        <h2 className="admin-panel__title">General Settings</h2>
        <div className="admin-form">
          <div className="admin-form-row">
            <div className="admin-field">
              <label htmlFor="gen-display">Public Display Name</label>
              <input
                id="gen-display"
                value={content.general.display_name}
                onChange={(e) =>
                  setContent({
                    ...content,
                    general: { ...content.general, display_name: e.target.value },
                  })
                }
              />
            </div>
            <div className="admin-field">
              <label htmlFor="gen-title">Browser Site Title</label>
              <input
                id="gen-title"
                value={content.general.site_title}
                onChange={(e) =>
                  setContent({
                    ...content,
                    general: { ...content.general, site_title: e.target.value },
                  })
                }
              />
            </div>
          </div>
          <div className="admin-field">
            <label htmlFor="gen-desc">Site Meta Description</label>
            <textarea
              id="gen-desc"
              value={content.general.site_description}
              onChange={(e) =>
                setContent({
                  ...content,
                  general: { ...content.general, site_description: e.target.value },
                })
              }
            />
          </div>
          <div className="frame-editor__controls">
            <label>
              <input
                type="checkbox"
                checked={content.general.robots_index}
                onChange={(e) =>
                  setContent({
                    ...content,
                    general: { ...content.general, robots_index: e.target.checked },
                  })
                }
              />{' '}
              Allow search engine indexing
            </label>
            <button
              type="button"
              className="btn btn--primary"
              disabled={savingSection === 'general'}
              onClick={() => void saveSection('general')}
            >
              {savingSection === 'general' ? 'Saving...' : 'Save General Settings'}
            </button>
          </div>
        </div>
      </section>

      {/* 2. Hero Content */}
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
            <div className="admin-field">
              <label htmlFor="hero-cta">Primary CTA Label</label>
              <input
                id="hero-cta"
                value={content.hero.primary_cta_label}
                onChange={(e) =>
                  setContent({
                    ...content,
                    hero: { ...content.hero, primary_cta_label: e.target.value },
                  })
                }
              />
            </div>
          </div>

          <div className="admin-field">
            <label htmlFor="hero-rotator">Rotating Text (comma-separated)</label>
            <input
              id="hero-rotator"
              value={content.hero.rotator_phrases.join(', ')}
              onChange={(e) =>
                setContent({
                  ...content,
                  hero: {
                    ...content.hero,
                    rotator_phrases: e.target.value
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean),
                  },
                })
              }
            />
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
            <div className="frame-editor__controls">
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
                Approve CV for public download
              </label>
              <label>
                <input
                  type="checkbox"
                  checked={content.hero.visible}
                  onChange={(e) =>
                    setContent({
                      ...content,
                      hero: { ...content.hero, visible: e.target.checked },
                    })
                  }
                />{' '}
                Section visible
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
              desktopFrame={{ width: 400, height: 500 }}
              mobileFrame={{ width: 352, height: 440 }}
              initialConfig={framingByKey['hero:portrait'] ?? null}
              onSaved={(cfg) =>
                setFramingByKey((prev) => ({ ...prev, [cfg.target_key]: cfg }))
              }
            />
          </div>
        )}
      </section>

      {/* 3. About Content */}
      <section className="admin-panel">
        <h2 className="admin-panel__title">About Section</h2>
        <div className="admin-form">
          <div className="admin-form-row">
            <div className="admin-field">
              <label htmlFor="about-title-input">Section Title</label>
              <input
                id="about-title-input"
                value={content.about.section_title}
                onChange={(e) =>
                  setContent({
                    ...content,
                    about: { ...content.about, section_title: e.target.value },
                  })
                }
              />
            </div>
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
          <div className="frame-editor__controls">
            <label>
              <input
                type="checkbox"
                checked={content.about.visible}
                onChange={(e) =>
                  setContent({
                    ...content,
                    about: { ...content.about, visible: e.target.checked },
                  })
                }
              />{' '}
              Section visible
            </label>
            <button
              type="button"
              className="btn btn--primary"
              disabled={savingSection === 'about'}
              onClick={() => void saveSection('about')}
            >
              {savingSection === 'about' ? 'Saving...' : 'Save About Section'}
            </button>
          </div>
        </div>
      </section>

      {/* 4. Skills Carousels (CRUD + Reorder + Visibility) */}
      <section className="admin-panel">
        <div className="admin-header">
          <h2 className="admin-panel__title">Skills Carousels</h2>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() =>
              setContent({
                ...content,
                skills: {
                  ...content.skills,
                  groups: [
                    ...content.skills.groups,
                    {
                      id: `group-${Date.now()}`,
                      title: 'New Skill Group',
                      direction: content.skills.groups.length % 2 === 0 ? 'left' : 'right',
                      visible: true,
                      items: [],
                    },
                  ],
                },
              })
            }
          >
            + Add Skill Group
          </button>
        </div>

        <div className="admin-form">
          {content.skills.groups.map((group, idx) => (
            <div key={group.id} className="admin-stat">
              <div className="admin-form-row">
                <div className="admin-field">
                  <label htmlFor={`skill-title-${group.id}`}>Group {idx + 1} Title</label>
                  <input
                    id={`skill-title-${group.id}`}
                    value={group.title}
                    onChange={(e) => {
                      const next = [...content.skills.groups];
                      next[idx] = { ...group, title: e.target.value };
                      setContent({ ...content, skills: { ...content.skills, groups: next } });
                    }}
                  />
                </div>
                <div className="admin-field">
                  <label htmlFor={`skill-items-${group.id}`}>Skills (comma-separated)</label>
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
                      setContent({ ...content, skills: { ...content.skills, groups: next } });
                    }}
                  />
                </div>
              </div>
              <div className="frame-editor__controls" style={{ marginTop: '0.75rem' }}>
                <label>
                  <input
                    type="checkbox"
                    checked={group.visible !== false}
                    onChange={(e) => {
                      const next = [...content.skills.groups];
                      next[idx] = { ...group, visible: e.target.checked };
                      setContent({ ...content, skills: { ...content.skills, groups: next } });
                    }}
                  />{' '}
                  Visible
                </label>
                <button type="button" className="btn btn--ghost" onClick={() => moveSkillGroup(idx, -1)}>
                  Move Up
                </button>
                <button type="button" className="btn btn--ghost" onClick={() => moveSkillGroup(idx, 1)}>
                  Move Down
                </button>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => {
                    const next = content.skills.groups.filter((_, i) => i !== idx);
                    setContent({ ...content, skills: { ...content.skills, groups: next } });
                  }}
                >
                  Delete Group
                </button>
              </div>
            </div>
          ))}
          <div className="frame-editor__controls">
            <label>
              <input
                type="checkbox"
                checked={content.skills.visible}
                onChange={(e) =>
                  setContent({
                    ...content,
                    skills: { ...content.skills, visible: e.target.checked },
                  })
                }
              />{' '}
              Skills section visible
            </label>
            <button
              type="button"
              className="btn btn--primary"
              disabled={savingSection === 'skills'}
              onClick={() => void saveSection('skills')}
            >
              {savingSection === 'skills' ? 'Saving...' : 'Save Skills'}
            </button>
          </div>
        </div>
      </section>

      {/* 5. Experience & Education Timeline */}
      <section className="admin-panel">
        <div className="admin-header">
          <h2 className="admin-panel__title">Experience &amp; Education</h2>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => {
              const blank: TimelineEntry = {
                id: `entry-${Date.now()}`,
                type: 'experience',
                date_range: '2026',
                role: 'Role / Degree',
                organization: 'Organization',
                bullets: [],
                visible: true,
              };
              setContent({
                ...content,
                timeline: {
                  ...content.timeline,
                  entries: [...content.timeline.entries, blank],
                },
              });
            }}
          >
            + Add Entry
          </button>
        </div>

        <div className="admin-form">
          {content.timeline.entries.map((entry, idx) => (
            <div key={entry.id} className="admin-stat">
              <div className="admin-form-row">
                <div className="admin-field">
                  <label>Role / Degree</label>
                  <input
                    value={entry.role}
                    onChange={(e) => {
                      const next = [...content.timeline.entries];
                      next[idx] = { ...entry, role: e.target.value };
                      setContent({ ...content, timeline: { ...content.timeline, entries: next } });
                    }}
                  />
                </div>
                <div className="admin-field">
                  <label>Organization</label>
                  <input
                    value={entry.organization}
                    onChange={(e) => {
                      const next = [...content.timeline.entries];
                      next[idx] = { ...entry, organization: e.target.value };
                      setContent({ ...content, timeline: { ...content.timeline, entries: next } });
                    }}
                  />
                </div>
                <div className="admin-field">
                  <label>Date Range</label>
                  <input
                    value={entry.date_range}
                    onChange={(e) => {
                      const next = [...content.timeline.entries];
                      next[idx] = { ...entry, date_range: e.target.value };
                      setContent({ ...content, timeline: { ...content.timeline, entries: next } });
                    }}
                  />
                </div>
              </div>
              <div className="admin-form-row" style={{ marginTop: '0.75rem' }}>
                <div className="admin-field">
                  <label>Verification / External Link (optional)</label>
                  <input
                    value={entry.link ?? ''}
                    onChange={(e) => {
                      const next = [...content.timeline.entries];
                      next[idx] = { ...entry, link: e.target.value || undefined };
                      setContent({ ...content, timeline: { ...content.timeline, entries: next } });
                    }}
                  />
                </div>
              </div>
              <div className="frame-editor__controls" style={{ marginTop: '0.75rem' }}>
                <label>
                  <input
                    type="checkbox"
                    checked={entry.visible !== false}
                    onChange={(e) => {
                      const next = [...content.timeline.entries];
                      next[idx] = { ...entry, visible: e.target.checked };
                      setContent({ ...content, timeline: { ...content.timeline, entries: next } });
                    }}
                  />{' '}
                  Visible
                </label>
                <button type="button" className="btn btn--ghost" onClick={() => moveTimelineEntry(idx, -1)}>
                  Up
                </button>
                <button type="button" className="btn btn--ghost" onClick={() => moveTimelineEntry(idx, 1)}>
                  Down
                </button>
                <button
                  type="button"
                  className="btn btn--ghost"
                  onClick={() => {
                    const next = content.timeline.entries.filter((_, i) => i !== idx);
                    setContent({ ...content, timeline: { ...content.timeline, entries: next } });
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
          <div className="frame-editor__controls">
            <label>
              <input
                type="checkbox"
                checked={content.timeline.enabled}
                onChange={(e) =>
                  setContent({
                    ...content,
                    timeline: { ...content.timeline, enabled: e.target.checked },
                  })
                }
              />{' '}
              Timeline section enabled
            </label>
            <button
              type="button"
              className="btn btn--primary"
              disabled={savingSection === 'timeline'}
              onClick={() => void saveSection('timeline')}
            >
              {savingSection === 'timeline' ? 'Saving...' : 'Save Timeline'}
            </button>
          </div>
        </div>
      </section>

      {/* 6. Social Links & Direct Contact */}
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
