'use client';

import { useState } from 'react';
import type { AnalyticsOverview } from '@/lib/analytics/queries';
import { AnalyticsCharts } from '@/components/analytics/AnalyticsCharts';

interface AnalyticsClientViewProps {
  initialOverview: AnalyticsOverview;
}

export function AnalyticsClientView({ initialOverview }: AnalyticsClientViewProps) {
  const [days, setDays] = useState<7 | 30 | 90>(30);
  const [overview, setOverview] = useState<AnalyticsOverview>(initialOverview);
  const [loading, setLoading] = useState(false);

  async function handleFilterChange(nextDays: 7 | 30 | 90) {
    setDays(nextDays);
    setLoading(true);
    try {
      const res = await fetch(`/api/analytics?days=${nextDays}`);
      if (res.ok) {
        const data = (await res.json()) as AnalyticsOverview;
        setOverview(data);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="admin-form">
      <div className="frame-editor__tabs" role="group" aria-label="Date range filter">
        {([7, 30, 90] as const).map((d) => (
          <button
            key={d}
            type="button"
            className={`btn ${days === d ? 'btn--primary' : 'btn--ghost'}`}
            disabled={loading}
            onClick={() => void handleFilterChange(d)}
          >
            Last {d} days
          </button>
        ))}
      </div>

      <div className="admin-grid">
        <div className="admin-stat">
          <div className="admin-stat__label">Page Views</div>
          <div className="admin-stat__value">{overview.totalPageViews}</div>
        </div>
        <div className="admin-stat">
          <div className="admin-stat__label">Section Views</div>
          <div className="admin-stat__value">{overview.totalSectionViews}</div>
        </div>
        <div className="admin-stat">
          <div className="admin-stat__label">Project Clicks</div>
          <div className="admin-stat__value">{overview.totalProjectClicks}</div>
        </div>
        <div className="admin-stat">
          <div className="admin-stat__label">Social Clicks</div>
          <div className="admin-stat__value">{overview.totalSocialClicks}</div>
        </div>
        <div className="admin-stat">
          <div className="admin-stat__label">Certificate Clicks</div>
          <div className="admin-stat__value">{overview.totalCertificateClicks}</div>
        </div>
      </div>

      <AnalyticsCharts overview={overview} />
    </div>
  );
}
