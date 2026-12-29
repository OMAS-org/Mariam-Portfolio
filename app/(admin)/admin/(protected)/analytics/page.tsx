import { AnalyticsClientView } from '@/components/admin/AnalyticsClientView';
import { getAnalyticsOverview } from '@/lib/analytics/queries';

export const dynamic = 'force-dynamic';

export default async function AdminAnalyticsPage() {
  const overview = await getAnalyticsOverview(30);

  return (
    <div>
      <header className="admin-header">
        <div>
          <h1 className="admin-title">Analytics</h1>
          <p className="admin-subtitle">
            Privacy-conscious traffic and interaction metrics collected from production visitors.
          </p>
        </div>
      </header>
      <AnalyticsClientView initialOverview={overview} />
    </div>
  );
}
