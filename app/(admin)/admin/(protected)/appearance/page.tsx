import { AppearanceManager } from '@/components/admin/AppearanceManager';
import { getPublicPortfolioBundle } from '@/lib/data/portfolio';

export const dynamic = 'force-dynamic';

export default async function AdminAppearancePage() {
  const bundle = await getPublicPortfolioBundle();

  return (
    <div>
      <header className="admin-header">
        <div>
          <h1 className="admin-title">Branding, Intro, Navigation &amp; SEO</h1>
          <p className="admin-subtitle">
            Manage brand colors with WCAG contrast feedback, intro copy, navigation visibility, and SEO metadata.
          </p>
        </div>
      </header>
      <AppearanceManager initialContent={bundle.content} />
    </div>
  );
}
