'use client';

import { useState } from 'react';
import type { ImageFramingConfig, ProjectRecord, ProjectVariant } from '@/types/database';
import { FrameEditor } from '@/components/framing/FrameEditor';

interface ProjectsManagerProps {
  initialProjects: ProjectRecord[];
  initialFramingByKey: Record<string, ImageFramingConfig>;
}

interface ProjectFormState {
  id?: string;
  title: string;
  summary: string;
  variant: ProjectVariant;
  category: string;
  role: string;
  year: string;
  stackText: string;
  image_url: string;
  image_alt: string;
  repository_url: string;
  live_demo_url: string;
  external_url: string;
  download_url: string;
  download_label: string;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
}

const EMPTY_FORM: ProjectFormState = {
  title: '',
  summary: '',
  variant: 'standard',
  category: '',
  role: '',
  year: '',
  stackText: '',
  image_url: '',
  image_alt: '',
  repository_url: '',
  live_demo_url: '',
  external_url: '',
  download_url: '',
  download_label: '',
  is_featured: false,
  is_published: false,
  sort_order: 0,
};

function toFormState(p: ProjectRecord): ProjectFormState {
  return {
    id: p.id,
    title: p.title,
    summary: p.summary,
    variant: p.variant,
    category: p.category ?? '',
    role: p.role ?? '',
    year: p.year ?? '',
    stackText: p.stack.join(', '),
    image_url: p.image_url ?? '',
    image_alt: p.image_alt ?? '',
    repository_url: p.repository_url ?? '',
    live_demo_url: p.live_demo_url ?? '',
    external_url: p.external_url ?? '',
    download_url: p.download_url ?? '',
    download_label: p.download_label ?? '',
    is_featured: p.is_featured,
    is_published: p.is_published,
    sort_order: p.sort_order,
  };
}

export function ProjectsManager({
  initialProjects,
  initialFramingByKey,
}: ProjectsManagerProps) {
  const [projects, setProjects] = useState<ProjectRecord[]>(initialProjects);
  const [framingByKey, setFramingByKey] = useState(initialFramingByKey);
  const [form, setForm] = useState<ProjectFormState>(EMPTY_FORM);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  async function handleImageUpload(file: File) {
    setUploading(true);
    setFeedback(null);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('folder', 'projects');
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');
      setForm((prev) => ({ ...prev, image_url: data.publicUrl }));
      setFeedback('Image uploaded to Supabase Storage.');
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Upload error');
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    const payload = {
      title: form.title,
      summary: form.summary,
      variant: form.variant,
      category: form.category || null,
      role: form.role || null,
      year: form.year || null,
      stack: form.stackText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      image_url: form.image_url || null,
      image_alt: form.image_alt || null,
      repository_url: form.repository_url || null,
      live_demo_url: form.live_demo_url || null,
      external_url: form.external_url || null,
      download_url: form.download_url || null,
      download_label: form.download_label || null,
      is_featured: form.is_featured,
      is_published: form.is_published,
      sort_order: Number(form.sort_order) || 0,
    };

    try {
      const isEdit = Boolean(form.id);
      const res = await fetch(
        isEdit ? `/api/admin/projects/${form.id}` : '/api/admin/projects',
        {
          method: isEdit ? 'PATCH' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save project');

      const saved = data.project as ProjectRecord;
      setProjects((prev) =>
        isEdit ? prev.map((item) => (item.id === saved.id ? saved : item)) : [saved, ...prev]
      );
      setForm(toFormState(saved));
      setFeedback(isEdit ? 'Project updated.' : 'Project created.');
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Error saving project');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/projects/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Delete failed');
      setProjects((prev) => prev.filter((p) => p.id !== id));
      if (form.id === id) setForm(EMPTY_FORM);
      setConfirmDeleteId(null);
      setFeedback('Project deleted.');
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Error deleting project');
    }
  }

  return (
    <div className="admin-form">
      {feedback && <div className="admin-alert admin-alert--info">{feedback}</div>}

      <div className="admin-panel">
        <div className="admin-header">
          <h2 className="admin-panel__title">
            {form.id ? `Edit Project: ${form.title}` : 'Add New Project'}
          </h2>
          {form.id && (
            <button type="button" className="btn btn--ghost" onClick={() => setForm(EMPTY_FORM)}>
              + New Project
            </button>
          )}
        </div>

        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="admin-form-row">
            <div className="admin-field">
              <label htmlFor="proj-title">Title *</label>
              <input
                id="proj-title"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label htmlFor="proj-variant">Layout Variant</label>
              <select
                id="proj-variant"
                value={form.variant}
                onChange={(e) =>
                  setForm({ ...form, variant: e.target.value as ProjectVariant })
                }
              >
                <option value="featured">Featured</option>
                <option value="standard">Standard</option>
                <option value="archive">Archive</option>
              </select>
            </div>
            <div className="admin-field">
              <label htmlFor="proj-order">Sort Order</label>
              <input
                id="proj-order"
                type="number"
                min={0}
                value={form.sort_order}
                onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })}
              />
            </div>
          </div>

          <div className="admin-field">
            <label htmlFor="proj-summary">Short Summary (Accessibility &amp; Metadata)</label>
            <textarea
              id="proj-summary"
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
            />
          </div>

          <div className="admin-form-row">
            <div className="admin-field">
              <label htmlFor="proj-role">Role</label>
              <input
                id="proj-role"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label htmlFor="proj-year">Year</label>
              <input
                id="proj-year"
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label htmlFor="proj-stack">Technologies (comma-separated)</label>
              <input
                id="proj-stack"
                placeholder="TypeScript, Next.js, Supabase"
                value={form.stackText}
                onChange={(e) => setForm({ ...form, stackText: e.target.value })}
              />
            </div>
          </div>

          <div className="admin-form-row">
            <div className="admin-field">
              <label htmlFor="proj-repo">Repository URL</label>
              <input
                id="proj-repo"
                type="url"
                placeholder="https://github.com/..."
                value={form.repository_url}
                onChange={(e) => setForm({ ...form, repository_url: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label htmlFor="proj-demo">Live Demo URL</label>
              <input
                id="proj-demo"
                type="url"
                placeholder="https://..."
                value={form.live_demo_url}
                onChange={(e) => setForm({ ...form, live_demo_url: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label htmlFor="proj-download">Download URL</label>
              <input
                id="proj-download"
                placeholder="https://... or /assets/..."
                value={form.download_url}
                onChange={(e) => setForm({ ...form, download_url: e.target.value })}
              />
            </div>
          </div>

          <div className="admin-form-row">
            <div className="admin-field">
              <label htmlFor="proj-img-file">Upload Image (Supabase Storage)</label>
              <input
                id="proj-img-file"
                type="file"
                accept="image/webp,image/png,image/jpeg"
                disabled={uploading}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) void handleImageUpload(file);
                }}
              />
            </div>
            <div className="admin-field">
              <label htmlFor="proj-img-url">Image URL</label>
              <input
                id="proj-img-url"
                value={form.image_url}
                onChange={(e) => setForm({ ...form, image_url: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label htmlFor="proj-img-alt">Image Alt Text</label>
              <input
                id="proj-img-alt"
                value={form.image_alt}
                onChange={(e) => setForm({ ...form, image_alt: e.target.value })}
              />
            </div>
          </div>

          <div className="frame-editor__controls">
            <label>
              <input
                type="checkbox"
                checked={form.is_featured}
                onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
              />{' '}
              Featured
            </label>
            <label>
              <input
                type="checkbox"
                checked={form.is_published}
                onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
              />{' '}
              Published
            </label>
            <button type="submit" className="btn btn--primary" disabled={saving || uploading}>
              {saving ? 'Saving...' : form.id ? 'Update Project' : 'Create Project'}
            </button>
          </div>
        </form>
      </div>

      {form.id && form.image_url && (
        <div className="admin-panel">
          <h3 className="admin-panel__title">Project Image Framing ({form.title})</h3>
          <FrameEditor
            targetKey={`project:${form.id}`}
            imageUrl={form.image_url}
            desktopFrame={{ width: 480, height: 300 }}
            mobileFrame={{ width: 320, height: 200 }}
            initialConfig={framingByKey[`project:${form.id}`] ?? null}
            onSaved={(cfg) =>
              setFramingByKey((prev) => ({ ...prev, [cfg.target_key]: cfg }))
            }
          />
        </div>
      )}

      <div className="admin-panel">
        <h3 className="admin-panel__title">All Projects ({projects.length})</h3>
        {projects.length === 0 ? (
          <p className="admin-subtitle">No projects in database yet.</p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Variant</th>
                  <th>Order</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((p) => (
                  <tr key={p.id}>
                    <td>{p.title}</td>
                    <td>{p.variant}</td>
                    <td>{p.sort_order}</td>
                    <td>
                      <span
                        className={`admin-badge${p.is_published ? ' admin-badge--published' : ''}`}
                      >
                        {p.is_published ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td>
                      <div className="frame-editor__tabs">
                        <button
                          type="button"
                          className="btn btn--ghost"
                          onClick={() => setForm(toFormState(p))}
                        >
                          Edit
                        </button>
                        {confirmDeleteId === p.id ? (
                          <>
                            <button
                              type="button"
                              className="btn btn--primary"
                              onClick={() => void handleDelete(p.id)}
                            >
                              Confirm Delete
                            </button>
                            <button
                              type="button"
                              className="btn btn--ghost"
                              onClick={() => setConfirmDeleteId(null)}
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            className="btn btn--ghost"
                            onClick={() => setConfirmDeleteId(p.id)}
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
