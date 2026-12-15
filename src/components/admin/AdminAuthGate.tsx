import { ArrowLeft, Lock } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { loginAdmin, setupAdminPassword } from '../../lib/api';
import type { AuthStatus } from '../../types/portfolio';
import { TopographicBg } from '../TopographicBg';

interface AdminAuthGateProps {
  authStatus: AuthStatus;
  onAuthenticated: () => void;
  onBackToSite: () => void;
}

export function AdminAuthGate({
  authStatus,
  onAuthenticated,
  onBackToSite,
}: AdminAuthGateProps) {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const isSetup = authStatus.needsSetup;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!password.trim()) {
      setError('Please enter a password.');
      return;
    }

    if (isSetup) {
      if (password.length < 8) {
        setError('Password must be at least 8 characters.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Passwords do not match.');
        return;
      }
    }

    setSubmitting(true);
    try {
      if (isSetup) {
        await setupAdminPassword(password);
      } else {
        await loginAdmin(password);
      }
      setPassword('');
      setConfirmPassword('');
      onAuthenticated();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-cream px-6 py-12 text-sage-900">
      <TopographicBg tone="light" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -left-16 h-72 w-72 rounded-full bg-sage-200/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -bottom-16 h-80 w-80 rounded-full bg-blush-100/70 blur-3xl"
      />

      <div className="relative z-10 w-full max-w-md">
        <button
          type="button"
          onClick={onBackToSite}
          className="mb-6 inline-flex min-h-10 cursor-pointer items-center gap-2 text-sm font-bold text-sage-600 transition-colors hover:text-sage-800"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to portfolio
        </button>

        <div className="rounded-[2rem] border-2 border-sage-100 bg-white/90 p-8 shadow-cute-lg backdrop-blur-sm">
          <div className="flex h-12 w-12 -rotate-3 items-center justify-center rounded-2xl border-2 border-sage-200 bg-sage-100 text-sage-600">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>

          <h1 className="mt-5 font-display text-2xl font-bold tracking-tight text-sage-800">
            {isSetup ? 'Set Up Admin Password' : 'Admin Sign In'}
            <span aria-hidden="true" className="ml-1.5 text-sage-400">
              ✿
            </span>
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-sage-600">
            {isSetup
              ? 'No ADMIN_PASSWORD environment variable is set yet. Choose an admin password to protect this dashboard.'
              : 'Enter your admin password to manage profile details, skills, projects, certificates, and contact links.'}
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            <div>
              <label
                htmlFor="admin-password"
                className="block text-sm font-bold text-sage-700"
              >
                {isSetup ? 'New Password' : 'Password'}
              </label>
              <input
                id="admin-password"
                name="password"
                type="password"
                autoComplete={isSetup ? 'new-password' : 'current-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={isSetup ? 8 : 1}
                className="mt-1.5 w-full rounded-xl border-2 border-sage-200 bg-sage-50/60 px-3.5 py-2.5 text-sm text-sage-900 placeholder:text-sage-400 focus:border-sage-500 focus:bg-white focus:outline-none"
                placeholder={isSetup ? 'At least 8 characters' : 'Enter admin password'}
              />
            </div>

            {isSetup && (
              <div>
                <label
                  htmlFor="admin-confirm-password"
                  className="block text-sm font-bold text-sage-700"
                >
                  Confirm Password
                </label>
                <input
                  id="admin-confirm-password"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="mt-1.5 w-full rounded-xl border-2 border-sage-200 bg-sage-50/60 px-3.5 py-2.5 text-sm text-sage-900 placeholder:text-sage-400 focus:border-sage-500 focus:bg-white focus:outline-none"
                  placeholder="Re-enter password"
                />
              </div>
            )}

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="flex min-h-11 w-full cursor-pointer items-center justify-center rounded-full bg-sage-600 px-4 py-2.5 text-sm font-bold text-white shadow-[0_6px_18px_rgba(102,124,85,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-sage-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting
                ? isSetup
                  ? 'Creating password...'
                  : 'Signing in...'
                : isSetup
                  ? 'Save Password & Sign In'
                  : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
