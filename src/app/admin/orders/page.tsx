'use client';

import React from 'react';
import Link from 'next/link';
import { Trash2 } from 'lucide-react';
import { useAdmin } from '../../../components/admin/AdminPasscodeContext';
import { useAdminData } from '../../../components/admin/useAdminData';
import { StatusBadge } from '../../../components/admin/StatusBadge';
import type { StoredOrder } from '../../../lib/types';

export default function OrdersPage() {
  const { api } = useAdmin();
  const { data, error, loading, reload } = useAdminData<{ orders: StoredOrder[] }>('/api/admin/orders');

  const remove = async (id: string) => {
    if (!window.confirm(`Delete ${id}? This cannot be undone.`)) return;
    await api(`/api/admin/orders/${id}`, { method: 'DELETE' });
    reload();
  };

  return (
    <div className="space-y-5">
      <h1 className="font-display font-bold text-2xl text-[#0A2342]">Quote requests</h1>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-200">
        {(data?.orders ?? []).map((o) => (
          <div key={o.orderNumber} className="flex items-center gap-3 px-4 py-3">
            <Link href={`/admin/orders/${o.orderNumber}`} className="flex-1 min-w-0 hover:text-[#ED8936]">
              <p className="text-sm font-semibold text-[#0A2342]">
                <span className="font-mono-tabular">{o.orderNumber}</span> · {o.customerName}
              </p>
              <p className="text-xs text-slate-500 truncate">
                {o.items.map((i) => `${i.quantity}× ${i.name}`).join(', ') || 'No items listed'} · {new Date(o.createdAt).toLocaleString()}
              </p>
            </Link>
            <StatusBadge status={o.status} />
            <button type="button" aria-label={`Delete ${o.orderNumber}`} onClick={() => remove(o.orderNumber)} className="p-2 text-slate-400 hover:text-red-600 cursor-pointer">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
        {!loading && (data?.orders ?? []).length === 0 && <p className="px-4 py-8 text-sm text-slate-500">No quote requests yet.</p>}
      </div>
    </div>
  );
}
