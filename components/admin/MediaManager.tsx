'use client';

import { useState } from 'react';
import type { MediaAssetRecord } from '@/types/database';
import type { AssetFolder } from '@/lib/supabase/storage';

interface MediaManagerProps {
  initialAssets: MediaAssetRecord[];
}

export function MediaManager({ initialAssets }: MediaManagerProps) {
  const [assets, setAssets] = useState<MediaAssetRecord[]>(initialAssets);
  const [folder, setFolder] = useState<AssetFolder>('projects');
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const totalBytes = assets.reduce((sum, a) => sum + (a.size_bytes || 0), 0);

  async function handleUpload(file: File) {
    setUploading(true);
    setFeedback(null);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('folder', folder);
      const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');

      const listRes = await fetch('/api/admin/media');
      if (listRes.ok) {
        const listData = await listRes.json();
        setAssets(listData.assets ?? []);
      }
      setFeedback(`Uploaded to ${data.path}`);
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(storagePath: string) {
    setFeedback(null);
    try {
      const res = await fetch(`/api/admin/media?path=${encodeURIComponent(storagePath)}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Delete failed');
      setAssets((prev) => prev.filter((a) => a.storage_path !== storagePath));
      setFeedback('Asset removed from Supabase Storage.');
    } catch (err) {
      setFeedback(err instanceof Error ? err.message : 'Delete failed');
    }
  }

  return (
    <div className="admin-form">
      {feedback && <div className="admin-alert admin-alert--info">{feedback}</div>}

      <div className="admin-grid">
        <div className="admin-stat">
          <div className="admin-stat__label">Managed Files</div>
          <div className="admin-stat__value">{assets.length}</div>
        </div>
        <div className="admin-stat">
          <div className="admin-stat__label">Storage Used</div>
          <div className="admin-stat__value">{(totalBytes / (1024 * 1024)).toFixed(2)} MB</div>
        </div>
      </div>

      <div className="admin-panel">
        <h2 className="admin-panel__title">Upload Asset</h2>
        <div className="admin-form-row">
          <div className="admin-field">
            <label htmlFor="media-folder">Target Folder</label>
            <select
              id="media-folder"
              value={folder}
              onChange={(e) => setFolder(e.target.value as AssetFolder)}
            >
              <option value="projects">projects</option>
              <option value="profile">profile</option>
              <option value="certificates">certificates</option>
              <option value="documents">documents</option>
              <option value="branding">branding</option>
              <option value="logos">logos</option>
              <option value="other">other</option>
            </select>
          </div>
          <div className="admin-field">
            <label htmlFor="media-file">Select Image or PDF (max 10 MB)</label>
            <input
              id="media-file"
              type="file"
              accept="image/webp,image/png,image/jpeg,image/svg+xml,application/pdf"
              disabled={uploading}
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void handleUpload(file);
              }}
            />
          </div>
        </div>
      </div>

      <div className="admin-panel">
        <h3 className="admin-panel__title">Uploaded Media ({assets.length})</h3>
        {assets.length === 0 ? (
          <p className="admin-subtitle">
            No Supabase Storage uploads recorded yet. Local static assets remain in <code>public/assets/</code>.
          </p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Preview</th>
                  <th>File</th>
                  <th>Folder</th>
                  <th>Size</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {assets.map((asset) => (
                  <tr key={asset.id}>
                    <td>
                      {asset.mime_type.startsWith('image/') ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={asset.public_url}
                          alt={asset.file_name}
                          style={{ width: '56px', height: '40px', objectFit: 'cover' }}
                        />
                      ) : (
                        <span>PDF</span>
                      )}
                    </td>
                    <td>{asset.file_name}</td>
                    <td>{asset.folder}</td>
                    <td>{(asset.size_bytes / 1024).toFixed(1)} KB</td>
                    <td>
                      <div className="frame-editor__tabs">
                        <button
                          type="button"
                          className="btn btn--ghost"
                          onClick={() => {
                            void navigator.clipboard?.writeText(asset.public_url);
                            setFeedback(`Copied URL: ${asset.public_url}`);
                          }}
                        >
                          Copy URL
                        </button>
                        <button
                          type="button"
                          className="btn btn--ghost"
                          onClick={() => void handleDelete(asset.storage_path)}
                        >
                          Delete
                        </button>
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
