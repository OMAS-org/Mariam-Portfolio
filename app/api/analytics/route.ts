import { NextResponse } from 'next/server';
import { getAnalyticsOverview } from '@/lib/analytics/queries';
import { getAdminSession } from '@/lib/supabase/auth';
import { isSupabaseConfigured } from '@/lib/supabase/env';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { analyticsEventSchema } from '@/lib/validation/schemas';

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ recorded: false, reason: 'supabase_unconfigured' }, { status: 202 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }

  const parsed = analyticsEventSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid analytics event' }, { status: 400 });
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ recorded: false }, { status: 202 });
  }

  const { error } = await supabase.from('analytics_events').insert(parsed.data);
  if (error) {
    return NextResponse.json({ error: 'Failed to store event' }, { status: 500 });
  }

  return NextResponse.json({ recorded: true }, { status: 201 });
}

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const rawDays = Number(searchParams.get('days') || '30');
  const days = rawDays === 7 || rawDays === 90 ? rawDays : 30;

  const overview = await getAnalyticsOverview(days);
  return NextResponse.json(overview);
}
