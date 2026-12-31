'use client';

import { useState } from 'react';
import type { CertificateRecord } from '@/types/database';

interface CertificatesManagerProps {
  initialCertificates: CertificateRecord[];
}

interface CertFormState {
  id?: string;
  title: string;
  issuer: string;
  category: string;
  issue_date: string;
  description: string;
  file_url: string;
  preview_url: string;
  verification_url: string;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
}

const EMPTY_CERT: CertFormState = {
  title: '',
  issuer: '',
  category: 'Software Testing & QA',
  issue_date: '',
  description: '',
  file_url: '',
  preview_url: '',
  verification_url: '',
  is_featured: false,
  is_published: true,
  sort_order: 0,
};

function toForm(c: CertificateRecord): CertFormState {
  return {
    id: c.id,
    title: c.title,
    issuer: c.issuer,
    category: c.category,
    issue_date: c.issue_date ?? '',
    description: c.description ?? '',
    file_url: c.file_url,
    preview_url: c.preview_url ?? '',
    verification_url: c.verification_url ?? '',
    is_featured: c.is_featured,
    is_published: c.is_published,
    sort_order: c.sort_order,
  };
}

export function CertificatesManager({ initialCertificates }: CertificatesManagerProps) {
  const [certs, setCerts] = useState<CertificateRecord[]>(initialCertificates);
  const [form, setForm] = useState<CertFormState>(EMPTY_CERT);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  async function handleFileUpload(file: File, target: 'file_url' | 'preview_url') {
    setUploading(true);
    setFeedback(null);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('folder', 'certificates');
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');

      setForm((prev) => ({
        ...prev,
        [target]: data.publicUrl,
        ...(target === 'file_url' && file.type.startsWith('image/') && !prev.preview_url
          ? { preview_url: data.publicUrl }
          : {}),
      }));
      setFeedback('Certificate file uploaded to Supabase Storage.');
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
      issuer: form.issuer,
      category: form.category,
      issue_date: form.issue_date || null,
      description: form.description || null,
      file_url: form.file_url,
      preview_url: form.preview_url || null,
      verification_url: form.verification_url || null,
      is_featured: form.is_featured,
      is_published: form.is_published,
      sort_order: Number(form.sort_order) || 0,
    };

    try {
      const isEdit = Boolean(form.id);
      const res = await fetch(
        isEdit ? `/api/admin/certificates/${form.id}` : '/api/admin/certificates',
        {
          method: isEdit ? 'PATCH' : 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save certificate');

      const saved = data.certificate as CertificateRecord;
      setCerts((prev) =>
        isEdit ? prev.map((c) => (c.id === saved.id ? saved : c)) : [saved, ...prev]
      );
      setForm(toForm(saved));
      setFeedback(isEdit ? 'Certificate updated.' : 'Certificate created.');
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Error saving certificate');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/certificates/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Delete failed');
      setCerts((prev) => prev.filter((c) => c.id !== id));
      if (form.id === id) setForm(EMPTY_CERT);
      setConfirmDeleteId(null);
      setFeedback('Certificate deleted.');
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Error deleting certificate');
    }
  }

  return (
    <div className="admin-form">
      {feedback && <div className="admin-alert admin-alert--info">{feedback}</div>}

      <div className="admin-panel">
        <div className="admin-header">
          <h2 className="admin-panel__title">
            {form.id ? `Edit Certificate: ${form.title}` : 'Add Certificate'}
          </h2>
          {form.id && (
            <button type="button" className="btn btn--ghost" onClick={() => setForm(EMPTY_CERT)}>
              + New Certificate
            </button>
          )}
        </div>

        <form className="admin-form" onSubmit={handleSubmit}>
          <div className="admin-form-row">
            <div className="admin-field">
              <label htmlFor="cert-title">Title *</label>
              <input
                id="cert-title"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label htmlFor="cert-issuer">Issuer *</label>
              <input
                id="cert-issuer"
                required
                value={form.issuer}
                onChange={(e) => setForm({ ...form, issuer: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label htmlFor="cert-category">Category *</label>
              <input
                id="cert-category"
                required
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              />
            </div>
          </div>

          <div className="admin-form-row">
            <div className="admin-field">
              <label htmlFor="cert-date">Verified Issue Date (optional)</label>
              <input
                id="cert-date"
                placeholder="YYYY-MM-DD"
                value={form.issue_date}
                onChange={(e) => setForm({ ...form, issue_date: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label htmlFor="cert-verify">Verification URL (optional)</label>
              <input
                id="cert-verify"
                type="url"
                placeholder="https://coursera.org/verify/..."
                value={form.verification_url}
                onChange={(e) => setForm({ ...form, verification_url: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label htmlFor="cert-order">Display Order</label>
              <input
                id="cert-order"
                type="number"
                min={0}
                value={form.sort_order}
                onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })}
              />
            </div>
          </div>

          <div className="admin-field">
            <label htmlFor="cert-desc">Description (optional)</label>
            <textarea
              id="cert-desc"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <div className="admin-form-row">
            <div className="admin-field">
              <label htmlFor="cert-file-upload">Upload Certificate (PNG/JPG/WebP/PDF)</label>
              <input
                id="cert-file-upload"
                type="file"
                accept="image/webp,image/png,image/jpeg,application/pdf"
                disabled={uploading}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) void handleFileUpload(file, 'file_url');
                }}
              />
            </div>
            <div className="admin-field">
              <label htmlFor="cert-file-url">File URL *</label>
              <input
                id="cert-file-url"
                required
                value={form.file_url}
                onChange={(e) => setForm({ ...form, file_url: e.target.value })}
              />
            </div>
            <div className="admin-field">
              <label htmlFor="cert-preview-url">Preview Image URL (optional)</label>
              <input
                id="cert-preview-url"
                value={form.preview_url}
                onChange={(e) => setForm({ ...form, preview_url: e.target.value })}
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
              Featured on Homepage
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
              {saving ? 'Saving...' : form.id ? 'Update Certificate' : 'Create Certificate'}
            </button>
          </div>
        </form>
      </div>

      <div className="admin-panel">
        <h3 className="admin-panel__title">Certificates ({certs.length})</h3>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Issuer</th>
                <th>Category</th>
                <th>Featured</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {certs.map((c) => (
                <tr key={c.id}>
                  <td>{c.title}</td>
                  <td>{c.issuer}</td>
                  <td>{c.category}</td>
                  <td>{c.is_featured ? 'Yes' : 'No'}</td>
                  <td>
                    <span
                      className={`admin-badge${c.is_published ? ' admin-badge--published' : ''}`}
                    >
                      {c.is_published ? 'Published' : 'Draft'}
                    </span>
                  </td>
                  <td>
                    <div className="frame-editor__tabs">
                      <button
                        type="button"
                        className="btn btn--ghost"
                        onClick={() => setForm(toForm(c))}
                      >
                        Edit
                      </button>
                      {confirmDeleteId === c.id ? (
                        <>
                          <button
                            type="button"
                            className="btn btn--primary"
                            onClick={() => void handleDelete(c.id)}
                          >
                            Confirm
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
                          onClick={() => setConfirmDeleteId(c.id)}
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
      </div>
    </div>
  );
}
