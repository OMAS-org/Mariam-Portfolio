'use client';

import { useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, Lock, Monitor, X } from 'lucide-react';

interface AdminLoginModalProps {
  open: boolean;
  onClose: () => void;
  onAuthenticated: () => void;
}

export function AdminLoginModal({
  open,
  onClose,
  onAuthenticated,
}: AdminLoginModalProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isMobileViewport, setIsMobileViewport] = useState(false);
  const emailInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const mq = window.matchMedia('(max-width: 768px)');
    const sync = () => setIsMobileViewport(mq.matches);
    sync();
    mq.addEventListener('change', sync);

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    }

    document.addEventListener('keydown', onKeyDown);
    if (!mq.matches) {
      window.requestAnimationFrame(() => emailInputRef.current?.focus());
    }

    return () => {
      mq.removeEventListener('change', sync);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting || isMobileViewport) return;

    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Authentication failed.');
        return;
      }
      setPassword('');
      onAuthenticated();
      onClose();
    } catch {
      setError('Unable to reach authentication service.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div
      className="admin-modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="admin-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-modal-title"
      >
        <div className="admin-modal__head">
          <div>
            <p className="card-label" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <Lock size={14} aria-hidden="true" />
              Restricted Access
            </p>
            <h2 className="admin-brand__title" id="admin-modal-title" style={{ marginTop: '0.35rem' }}>
              Administrator Sign In
            </h2>
          </div>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={onClose}
            aria-label="Close login modal"
            style={{ minWidth: '44px', paddingInline: '0.65rem' }}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {isMobileViewport ? (
          <div className="admin-alert admin-alert--info" style={{ marginBottom: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.5rem' }}>
              <Monitor size={20} aria-hidden="true" />
              <strong>Desktop Required</strong>
            </div>
            <p>
              The administration dashboard must be opened and accessed on a desktop device.
            </p>
          </div>
        ) : (
          <form className="admin-form" onSubmit={handleSubmit}>
            {error && (
              <div className="admin-alert" role="alert">
                {error}
              </div>
            )}

            <div className="admin-field">
              <label htmlFor="modal-admin-email">Email</label>
              <input
                ref={emailInputRef}
                id="modal-admin-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={submitting}
              />
            </div>

            <div className="admin-field">
              <label htmlFor="modal-admin-password">Password</label>
              <div className="admin-password-wrap">
                <input
                  id="modal-admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={submitting}
                />
                <button
                  type="button"
                  className="admin-password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn--primary" disabled={submitting}>
              {submitting ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
