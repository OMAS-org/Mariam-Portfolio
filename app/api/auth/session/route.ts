import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/supabase/auth';
import { isSupabaseConfigured } from '@/lib/supabase/env';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function GET() {
  const session = await getAdminSession();
  return NextResponse.json({ isAdmin: Boolean(session) });
}

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: 'Supabase is not configured.' },
      { status: 503 }
    );
  }

  let body: { email?: unknown; password?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }

  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const password = typeof body.password === 'string' ? body.password : '';

  if (!email || !password) {
    return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: 'Supabase client unavailable.' }, { status: 503 });
  }

  const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (authError || !authData.user) {
    const rawMsg = authError?.message || 'Invalid email or password.';
    const friendly =
      rawMsg.includes('Unexpected token') || rawMsg.includes('429')
        ? 'Authentication service is temporarily busy. Please try again in a moment.'
        : rawMsg;
    return NextResponse.json({ error: friendly }, { status: 401 });
  }

  const { data: adminRow, error: adminError } = await supabase
    .from('admin_users')
    .select('id, role, is_active')
    .eq('user_id', authData.user.id)
    .eq('is_active', true)
    .maybeSingle();

  if (adminError || !adminRow) {
    await supabase.auth.signOut();
    return NextResponse.json(
      { error: 'This account is not authorized for administrator access.' },
      { status: 403 }
    );
  }

  return NextResponse.json({ isAdmin: true });
}

export async function DELETE() {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
  }
  return NextResponse.json({ isAdmin: false });
}
