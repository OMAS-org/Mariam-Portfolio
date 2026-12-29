import Link from 'next/link';
import { getAnalyticsOverview } from '@/lib/analytics/queries';
import { getPublicPortfolioBundle } from '@/lib/data/portfolio';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardPage() {
  const [bundle, analytics] = await Promise.all([
    getPublicPortfolioBundle(),
    getAnalyticsOverview(30),
  ]);

  return (
    <div>
      <header className="admin-header">
        <div>
          <h1 className="admin-title">Overview</h1>
          <p className="admin-subtitle">
            Manage Mariam Sayed&apos;s portfolio projects, content, image framing, and real visitor analytics.
          </p>
        </div>
        <Link href="/admin/projects" className="btn btn--primary">
          Manage Projects
        </Link>
      </header>

      <div className="admin-grid">
        <div className="admin-stat">
          <div className="admin-stat__label">Published Projects</div>
          <div className="admin-stat__value">{bundle.projects.length}</div>
        </div>
        <div className="admin-stat">
          <div className="admin-stat__label">Page Views (30d)</div>
          <div className="admin-stat__value">{analytics.totalPageViews}</div>
        </div>
        <div className="admin-stat">
          <div className="admin-stat__label">Project Clicks (30d)</div>
          <div className="admin-stat__value">{analytics.totalProjectClicks}</div>
        </div>
        <div className="admin-stat">
          <div className="admin-stat__label">Supabase Status</div>
          <div className="admin-stat__value">
            {bundle.supabaseConnected ? 'Connected' : 'Pending'}
          </div>
        </div>
      </div>

      <div className="admin-panel">
        <h2 className="admin-panel__title">Quick Actions</h2>
        <div className="frame-editor__tabs">
          <Link href="/admin/projects" className="btn btn--ghost">
            Projects &amp; Framing
          </Link>
          <Link href="/admin/content" className="btn btn--ghost">
            Edit Hero, About &amp; Skills
          </Link>
          <Link href="/admin/analytics" className="btn btn--ghost">
            View Analytics
          </Link>
          <Link href="/admin/settings" className="btn btn--ghost">
            Environment &amp; Setup
          </Link>
        </div>
      </div>
    </div>
  );
}
