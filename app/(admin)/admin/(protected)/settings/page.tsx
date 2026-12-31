import { isServiceRoleConfigured, isSupabaseConfigured } from '@/lib/supabase/env';

export const dynamic = 'force-dynamic';

export default function AdminSettingsPage() {
  const publicConfigured = isSupabaseConfigured();
  const serviceConfigured = isServiceRoleConfigured();

  return (
    <div>
      <header className="admin-header">
        <div>
          <h1 className="admin-title">Settings &amp; Configuration</h1>
          <p className="admin-subtitle">
            Runtime environment status (secrets are never displayed).
          </p>
        </div>
      </header>

      <div className="admin-panel">
        <h2 className="admin-panel__title">Environment Readiness</h2>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Check</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>NEXT_PUBLIC_SUPABASE_URL &amp; NEXT_PUBLIC_SUPABASE_ANON_KEY</td>
                <td>{publicConfigured ? 'Configured' : 'Missing'}</td>
              </tr>
              <tr>
                <td>SUPABASE_SERVICE_ROLE_KEY (server-only)</td>
                <td>{serviceConfigured ? 'Configured' : 'Missing'}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="admin-panel">
        <h2 className="admin-panel__title">First-Time Admin Setup</h2>
        <p className="admin-subtitle">
          1. Run <code>supabase/migrations/001_initial_schema.sql</code> and{' '}
          <code>supabase/migrations/002_cms_and_certificates.sql</code> in your Supabase SQL Editor.
          <br />
          2. Create Mariam&apos;s user in Supabase Authentication &rarr; Users (no public signup is enabled).
          <br />
          3. Insert her <code>user_id</code> and <code>email</code> into <code>public.admin_users</code> with <code>role = &apos;owner&apos;</code> and <code>is_active = true</code>.
        </p>
      </div>
    </div>
  );
}
