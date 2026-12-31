'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Monitor } from 'lucide-react';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';
import { isSupabaseConfigured } from '@/lib/supabase/env';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const configured = isSupabaseConfigured();

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 768px)');
    const sync = () => setIsMobileViewport(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setError('Supabase environment variables are not configured yet.');
      return;
    }

    setLoading(true);
    try {
      const { error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (authError) {
        setError(authError.message);
        return;
      }
      router.push('/admin/dashboard');
      router.refresh();
    } catch {
      setError('Unable to sign in right now.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="admin-login-wrap">
      <div className="admin-login-card">
        <div className="admin-brand">
          <span className="admin-brand__sub">Protected Area</span>
          <h1 className="admin-brand__title">Admin Sign In</h1>
        </div>

        {!configured && (
          <div className="admin-alert" style={{ marginTop: '1rem' }}>
            Supabase is not configured yet. Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and{' '}
            <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to <code>.env.local</code>.
          </div>
        )}

        {error && (
          <div className="admin-alert" style={{ marginTop: '1rem' }} role="alert">
            {error}
          </div>
        )}

        {isMobileViewport ? (
          <div className="admin-alert admin-alert--info" style={{ marginTop: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <Monitor size={18} aria-hidden="true" />
              <strong>Desktop Required</strong>
            </div>
            <p>
              The administration dashboard must be opened and accessed on a desktop device.
            </p>
            <div style={{ marginTop: '1rem' }}>
              <Link href="/" className="btn btn--ghost">
                Back to Portfolio
              </Link>
            </div>
          </div>
        ) : (
          <form className="admin-form" style={{ marginTop: '1.5rem' }} onSubmit={handleSubmit}>
            <div className="admin-field">
              <label htmlFor="admin-email">Email</label>
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="admin-field">
              <label htmlFor="admin-password">Password</label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn--primary" disabled={loading || !configured}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
            <Link href="/" className="btn btn--ghost">
              Back to Portfolio
            </Link>
          </form>
        )}
      </div>
    </main>
  );
}
