'use client';

import { useCallback, useEffect, useState } from 'react';
import { useAdmin } from './AdminPasscodeContext';

export function useAdminData<T>(path: string) {
  const { api } = useAdmin();
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const reload = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api(path);
      if (!res.ok) throw new Error(res.status === 404 ? 'Not found.' : 'Could not load data.');
      setData((await res.json()) as T);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not load data.');
    } finally {
      setLoading(false);
    }
  }, [api, path]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { data, error, loading, reload };
}
