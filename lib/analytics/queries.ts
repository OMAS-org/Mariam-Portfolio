import type { AnalyticsDailyAggregate, AnalyticsEventRecord } from '@/types/database';
import { isSupabaseConfigured } from '@/lib/supabase/env';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export interface AnalyticsOverview {
  totalPageViews: number;
  totalSectionViews: number;
  totalProjectClicks: number;
  totalSocialClicks: number;
  totalCertificateClicks: number;
  daily: AnalyticsDailyAggregate[];
  byDevice: Array<{ name: string; value: number }>;
  topTargets: Array<{ target: string; clicks: number }>;
  recentEvents: AnalyticsEventRecord[];
}

const EMPTY_OVERVIEW: AnalyticsOverview = {
  totalPageViews: 0,
  totalSectionViews: 0,
  totalProjectClicks: 0,
  totalSocialClicks: 0,
  totalCertificateClicks: 0,
  daily: [],
  byDevice: [],
  topTargets: [],
  recentEvents: [],
};

export async function getAnalyticsOverview(days: 7 | 30 | 90 = 30): Promise<AnalyticsOverview> {
  if (!isSupabaseConfigured()) return EMPTY_OVERVIEW;

  const supabase = await createSupabaseServerClient();
  if (!supabase) return EMPTY_OVERVIEW;

  const since = new Date();
  since.setDate(since.getDate() - days);

  const { data: events, error } = await supabase
    .from('analytics_events')
    .select('*')
    .gte('created_at', since.toISOString())
    .order('created_at', { ascending: false })
    .limit(2000);

  if (error || !events || events.length === 0) {
    return EMPTY_OVERVIEW;
  }

  const typed = events as AnalyticsEventRecord[];
  const dayMap = new Map<string, AnalyticsDailyAggregate>();
  const deviceMap = new Map<string, number>();
  const targetMap = new Map<string, number>();

  let totalPageViews = 0;
  let totalSectionViews = 0;
  let totalProjectClicks = 0;
  let totalSocialClicks = 0;
  let totalCertificateClicks = 0;

  for (const ev of typed) {
    const day = ev.created_at.slice(0, 10);
    const agg = dayMap.get(day) ?? {
      day,
      page_views: 0,
      section_views: 0,
      project_clicks: 0,
      social_clicks: 0,
      certificate_clicks: 0,
    };

    if (ev.event_type === 'page_view') {
      totalPageViews += 1;
      agg.page_views += 1;
    } else if (ev.event_type === 'section_view') {
      totalSectionViews += 1;
      agg.section_views += 1;
    } else if (ev.event_type === 'project_click') {
      totalProjectClicks += 1;
      agg.project_clicks += 1;
    } else if (ev.event_type === 'social_click') {
      totalSocialClicks += 1;
      agg.social_clicks += 1;
    } else if (ev.event_type === 'certificate_click') {
      totalCertificateClicks += 1;
      agg.certificate_clicks += 1;
    }

    dayMap.set(day, agg);
    deviceMap.set(ev.device_type, (deviceMap.get(ev.device_type) ?? 0) + 1);

    if (
      ev.target_label &&
      (ev.event_type === 'project_click' ||
        ev.event_type === 'social_click' ||
        ev.event_type === 'certificate_click')
    ) {
      targetMap.set(ev.target_label, (targetMap.get(ev.target_label) ?? 0) + 1);
    }
  }

  const daily = Array.from(dayMap.values()).sort((a, b) => a.day.localeCompare(b.day));
  const byDevice = Array.from(deviceMap.entries()).map(([name, value]) => ({ name, value }));
  const topTargets = Array.from(targetMap.entries())
    .map(([target, clicks]) => ({ target, clicks }))
    .sort((a, b) => b.clicks - a.clicks)
    .slice(0, 8);

  return {
    totalPageViews,
    totalSectionViews,
    totalProjectClicks,
    totalSocialClicks,
    totalCertificateClicks,
    daily,
    byDevice,
    topTargets,
    recentEvents: typed.slice(0, 20),
  };
}
