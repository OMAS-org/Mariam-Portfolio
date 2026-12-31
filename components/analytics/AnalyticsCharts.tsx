'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { AnalyticsOverview } from '@/lib/analytics/queries';

interface AnalyticsChartsProps {
  overview: AnalyticsOverview;
}

export function AnalyticsCharts({ overview }: AnalyticsChartsProps) {
  if (overview.daily.length === 0) {
    return (
      <div className="admin-panel">
        <h2 className="admin-panel__title">Traffic &amp; Engagement</h2>
        <p className="admin-subtitle">
          No analytics events have been recorded yet. Real data will appear here automatically once the production portfolio receives visitors.
        </p>
      </div>
    );
  }

  return (
    <div className="admin-form">
      <div className="admin-panel">
        <h2 className="admin-panel__title">Daily Views &amp; Interactions</h2>
        <div className="admin-chart-box">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={overview.daily}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-rule)" />
              <XAxis dataKey="day" stroke="var(--color-muted)" fontSize={12} />
              <YAxis stroke="var(--color-muted)" fontSize={12} allowDecimals={false} />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="page_views"
                name="Page Views"
                stroke="var(--color-accent)"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="project_clicks"
                name="Project Clicks"
                stroke="var(--color-secondary)"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="social_clicks"
                name="Social Clicks"
                stroke="var(--color-ink)"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="certificate_clicks"
                name="Certificate Clicks"
                stroke="var(--brand-bright)"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="admin-panel">
        <h2 className="admin-panel__title">Device Breakdown</h2>
        <div className="admin-chart-box">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={overview.byDevice}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-rule)" />
              <XAxis dataKey="name" stroke="var(--color-muted)" fontSize={12} />
              <YAxis stroke="var(--color-muted)" fontSize={12} allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="value" name="Events" fill="var(--color-accent)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
