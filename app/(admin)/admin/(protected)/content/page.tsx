import { ContentManager } from '@/components/admin/ContentManager';
import { getPublicPortfolioBundle } from '@/lib/data/portfolio';

export const dynamic = 'force-dynamic';

export default async function AdminContentPage() {
  const bundle = await getPublicPortfolioBundle();

  return (
    <div>
      <header className="admin-header">
        <div>
          <h1 className="admin-title">Portfolio Content</h1>
          <p className="admin-subtitle">
            Edit Hero, About, Skills carousels, Social links, and Portrait framing.
          </p>
        </div>
      </header>
      <ContentManager
        initialContent={bundle.content}
        initialFramingByKey={bundle.framingByKey}
      />
    </div>
  );
}
