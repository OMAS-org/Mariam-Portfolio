import { requireAdmin } from '@/lib/supabase/auth';
import { AdminSidebar } from '@/components/admin/AdminSidebar';

export const dynamic = 'force-dynamic';

export default async function ProtectedAdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await requireAdmin();

  return (
    <div className="admin-shell">
      <AdminSidebar email={session.email} />
      <main className="admin-main">{children}</main>
    </div>
  );
}
