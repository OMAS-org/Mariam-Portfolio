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
            Central CMS for Mariam Sayed&apos;s portfolio — projects, certificates, skills, branding, media, and analytics.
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
          <div className="admin-stat__label">Certificates</div>
          <div className="admin-stat__value">{bundle.certificates.length}</div>
        </div>
        <div className="admin-stat">
          <div className="admin-stat__label">Page Views (30d)</div>
          <div className="admin-stat__value">{analytics.totalPageViews}</div>
        </div>
        <div className="admin-stat">
          <div className="admin-stat__label">Supabase Status</div>
          <div className="admin-stat__value">
            {bundle.supabaseConnected ? 'Connected' : 'Local Fallback'}
          </div>
        </div>
      </div>

      <div className="admin-panel">
        <h2 className="admin-panel__title">CMS Modules</h2>
        <div className="frame-editor__tabs">
          <Link href="/admin/projects" className="btn btn--ghost">
            Projects &amp; Framing
          </Link>
          <Link href="/admin/certificates" className="btn btn--ghost">
            Certificates
          </Link>
          <Link href="/admin/content" className="btn btn--ghost">
            General, Hero, About, Skills &amp; Timeline
          </Link>
          <Link href="/admin/appearance" className="btn btn--ghost">
            Branding, Intro, Nav &amp; SEO
          </Link>
          <Link href="/admin/media" className="btn btn--ghost">
            Media Library
          </Link>
          <Link href="/admin/analytics" className="btn btn--ghost">
            Analytics
          </Link>
        </div>
      </div>
    </div>
  );
}
