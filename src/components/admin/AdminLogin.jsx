import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, KeyRound, Lock, ShieldCheck } from 'lucide-react';
import { ADMIN_CREDENTIALS } from '../../services/storage';

export function AdminLogin({ shopName, onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = onLogin(username, password);
    if (!res.ok) {
      setError(res.error || 'Invalid credentials');
    } else {
      setError('');
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-center bg-[#EFECE6] px-4 py-12">
      <div className="mx-auto w-full max-w-md">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-xs font-semibold text-stone-600 hover:text-[#15803D]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to {shopName}</span>
        </Link>

        <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-card">
          <div className="bg-[#14532D] px-6 py-5 text-white">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#15803D] text-white">
                <Lock className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h1 className="text-lg font-extrabold tracking-tight">
                  Admin Management Portal
                </h1>
                <p className="text-xs text-slate-300">{shopName}</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 p-6">
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-800"
              >
                {error}
              </div>
            )}

            <div>
              <label
                htmlFor="admin-username"
                className="block text-xs font-bold uppercase tracking-wider text-slate-600"
              >
                Username
              </label>
              <input
                id="admin-username"
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-600"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-bold uppercase tracking-wider text-slate-600"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-600"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700"
            >
              <KeyRound className="h-4 w-4" aria-hidden="true" />
              <span>Sign In to Dashboard</span>
            </button>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3.5 text-xs text-emerald-950">
              <div className="flex items-center gap-1.5 font-bold text-emerald-800">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Demo Credentials</span>
              </div>
              <p className="mt-1">
                Username:{' '}
                <code className="tabular-mono rounded bg-white px-1.5 py-0.5 font-semibold text-slate-900">
                  {ADMIN_CREDENTIALS.username}
                </code>{' '}
                &bull; Password:{' '}
                <code className="tabular-mono rounded bg-white px-1.5 py-0.5 font-semibold text-slate-900">
                  {ADMIN_CREDENTIALS.password}
                </code>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
