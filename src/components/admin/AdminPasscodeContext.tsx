'use client';

import { createContext, useContext } from 'react';

interface AdminCtx {
  passcode: string;
  signOut: () => void;
  // fetch against the admin API with the passcode header attached
  api: (path: string, init?: RequestInit) => Promise<Response>;
}

export const AdminPasscodeContext = createContext<AdminCtx | null>(null);

export function useAdmin(): AdminCtx {
  const ctx = useContext(AdminPasscodeContext);
  if (!ctx) throw new Error('useAdmin must be used inside the admin layout');
  return ctx;
}
