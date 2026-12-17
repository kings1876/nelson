'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Trash2 } from 'lucide-react';
import { useAdmin } from '../../../components/admin/AdminPasscodeContext';
import { useAdminData } from '../../../components/admin/useAdminData';
import { StatusBadge } from '../../../components/admin/StatusBadge';
import type { StoredEnquiry } from '../../../lib/types';

const FILTERS = ['all', 'contact', 'finance', 'new', 'replied'] as const;

export default function EnquiriesPage() {
  const { api } = useAdmin();
  const { data, error, loading, reload } = useAdminData<{ enquiries: StoredEnquiry[] }>('/api/admin/enquiries');
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('all');

  const rows = (data?.enquiries ?? []).filter(
    (e) => filter === 'all' || e.type === filter || e.status === filter
  );

  const remove = async (id: string) => {
    if (!window.confirm(`Delete ${id}? This cannot be undone.`)) return;
    await api(`/api/admin/enquiries/${id}`, { method: 'DELETE' });
    reload();
  };

  return (
    <div className="space-y-5">
      <h1 className="font-display font-bold text-2xl text-[#0A2342]">Enquiries</h1>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter enquiries">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-full border cursor-pointer capitalize ${
              filter === f ? 'bg-[#0A2342] text-white border-[#0A2342]' : 'bg-white text-slate-600 border-slate-300'
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-200">
        {rows.map((e) => (
          <div key={e.id} className="flex items-center gap-3 px-4 py-3">
            <Link href={`/admin/enquiries/${e.id}`} className="flex-1 min-w-0 hover:text-[#ED8936]">
              <p className="text-sm font-semibold text-[#0A2342]">{e.name} <span className="font-normal text-slate-500">· {e.type}</span></p>
              <p className="text-xs text-slate-500 truncate">{e.message} · {new Date(e.createdAt).toLocaleString()}</p>
            </Link>
            <StatusBadge status={e.status} />
            <button type="button" aria-label={`Delete ${e.id}`} onClick={() => remove(e.id)} className="p-2 text-slate-400 hover:text-red-600 cursor-pointer">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
        {!loading && rows.length === 0 && <p className="px-4 py-8 text-sm text-slate-500">No enquiries to show.</p>}
      </div>
    </div>
  );
}
