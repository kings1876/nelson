'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Lock } from 'lucide-react';
import { AdminPasscodeContext } from './AdminPasscodeContext';
import { SITE_NAME } from '../../data/contact';

const KEY = 'uscs-admin-passcode';
const NAV = [
  { href: '/admin', label: 'Dashboard' },
  { href: '/admin/orders', label: 'Quote Requests' },
  { href: '/admin/enquiries', label: 'Enquiries' },
];

function readStored() {
  try {
    return localStorage.getItem(KEY) || '';
  } catch {
    return '';
  }
}

export const AdminShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const [passcode, setPasscode] = useState('');
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<'checking' | 'locked' | 'open'>('checking');
  const [error, setError] = useState('');

  const verify = useCallback(async (code: string) => {
    if (!code) return false;
    const res = await fetch('/api/admin/orders', { headers: { 'x-admin-passcode': code }, cache: 'no-store' });
    if (res.status === 503) {
      setError('The admin passcode has not been configured on the server yet.');
      return false;
    }
    return res.ok;
  }, []);

  useEffect(() => {
    const stored = readStored();
    (async () => {
      if (stored && (await verify(stored))) {
        setPasscode(stored);
        setStatus('open');
      } else {
        setStatus('locked');
      }
    })();
  }, [verify]);

  const signOut = useCallback(() => {
    try {
      localStorage.removeItem(KEY);
    } catch {}
    setPasscode('');
    setInput('');
    setStatus('locked');
  }, []);

  const api = useCallback(
    (path: string, init: RequestInit = {}) =>
      fetch(path, {
        ...init,
        cache: 'no-store',
        headers: { ...(init.headers || {}), 'x-admin-passcode': passcode },
      }),
    [passcode]
  );

  const ctx = useMemo(() => ({ passcode, signOut, api }), [passcode, signOut, api]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (await verify(input)) {
      try {
        localStorage.setItem(KEY, input);
      } catch {}
      setPasscode(input);
      setStatus('open');
    } else {
      setError((prev) => prev || 'Incorrect passcode.');
    }
  };

  if (status === 'checking') {
    return <div className="min-h-[60vh] flex items-center justify-center text-sm text-[#4A5568]">Loading…</div>;
  }

  if (status === 'locked') {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-4 py-16">
        <form onSubmit={submit} className="w-full max-w-sm bg-white border border-slate-200 rounded-lg p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#0A2342]">
            <Lock className="w-5 h-5 text-[#ED8936]" />
            <h1 className="font-display font-bold text-xl">Admin sign in</h1>
          </div>
          <label htmlFor="admin-passcode" className="block text-xs font-semibold text-[#0A2342]">
            Passcode
          </label>
          <input
            id="admin-passcode"
            type="password"
            autoComplete="current-password"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0A2342]"
          />
          {error && (
            <p role="alert" className="text-xs text-red-700">
              {error}
            </p>
          )}
          <button
            type="submit"
            className="w-full px-4 py-2.5 bg-[#ED8936] hover:bg-[#dd7824] text-[#0A2342] text-sm font-semibold rounded-md cursor-pointer"
          >
            Sign in
          </button>
        </form>
      </div>
    );
  }

  return (
    <AdminPasscodeContext.Provider value={ctx}>
      <div className="bg-[#0A2342] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between gap-4 text-sm">
          <nav className="flex items-center gap-5 overflow-x-auto" aria-label="Admin">
            <Link href="/admin" className="font-display font-bold whitespace-nowrap">
              {SITE_NAME} Admin
            </Link>
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={`whitespace-nowrap ${
                  (n.href === '/admin' ? pathname === '/admin' : pathname.startsWith(n.href))
                    ? 'text-[#ED8936] font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <button type="button" onClick={signOut} className="text-xs text-slate-300 hover:text-white cursor-pointer whitespace-nowrap">
            Sign out
          </button>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">{children}</div>
    </AdminPasscodeContext.Provider>
  );
};
