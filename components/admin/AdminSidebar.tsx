'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';

interface AdminSidebarProps {
  email: string;
}

const NAV_ITEMS = [
  { href: '/admin/dashboard', label: 'Overview' },
  { href: '/admin/projects', label: 'Projects' },
  { href: '/admin/content', label: 'Content' },
  { href: '/admin/analytics', label: 'Analytics' },
  { href: '/admin/settings', label: 'Settings' },
];

export function AdminSidebar({ email }: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.push('/admin/login');
    router.refresh();
  }

  return (
    <aside className="admin-sidebar" aria-label="Admin navigation">
      <div className="admin-brand">
        <span className="admin-brand__sub">Admin Dashboard</span>
        <span className="admin-brand__title">Mariam Sayed</span>
      </div>

      <nav className="admin-nav">
        {NAV_ITEMS.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`admin-nav__link${active ? ' is-active' : ''}`}
              aria-current={active ? 'page' : undefined}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="admin-sidebar__foot">
        <span className="admin-user-email">{email}</span>
        <Link href="/" className="btn btn--ghost">
          View Public Site
        </Link>
        <button type="button" className="btn btn--primary" onClick={handleLogout}>
          Sign Out
        </button>
      </div>
    </aside>
  );
}
