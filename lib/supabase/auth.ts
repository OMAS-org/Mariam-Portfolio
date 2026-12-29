import { redirect } from 'next/navigation';
import type { AdminUserRecord } from '@/types/database';
import { createSupabaseServerClient } from './server';
import { isSupabaseConfigured } from './env';

export interface AdminSession {
  userId: string;
  email: string;
  admin: AdminUserRecord;
}

export async function getAdminSession(): Promise<AdminSession | null> {
  if (!isSupabaseConfigured()) return null;

  const supabase = await createSupabaseServerClient();
  if (!supabase) return null;

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) return null;

  const { data: adminRow, error: adminError } = await supabase
    .from('admin_users')
    .select('id, user_id, email, role, is_active, created_at')
    .eq('user_id', user.id)
    .eq('is_active', true)
    .maybeSingle();

  if (adminError || !adminRow) return null;

  return {
    userId: user.id,
    email: user.email ?? adminRow.email,
    admin: adminRow as AdminUserRecord,
  };
}

export async function requireAdmin(): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) {
    redirect('/admin/login');
  }
  return session;
}
