'use client';

import React from 'react';
import Link from 'next/link';
import { useAdminData } from '../../components/admin/useAdminData';
import { StatusBadge } from '../../components/admin/StatusBadge';
import type { StoredEnquiry, StoredOrder } from '../../lib/types';

export default function AdminHub() {
  const orders = useAdminData<{ configured: boolean; orders: StoredOrder[] }>('/api/admin/orders');
  const enquiries = useAdminData<{ enquiries: StoredEnquiry[] }>('/api/admin/enquiries');

  const o = orders.data?.orders ?? [];
  const e = enquiries.data?.enquiries ?? [];

  return (
    <div className="space-y-8">
      <h1 className="font-display font-bold text-2xl text-[#0A2342]">Dashboard</h1>

      {orders.data && !orders.data.configured && (
        <p role="status" className="p-4 bg-amber-50 border border-amber-200 text-sm text-amber-900 rounded-md">
          Storage is not connected yet, so new requests are emailed but will not appear here. Connect an Upstash Redis database in Vercel to turn the dashboard on.
        </p>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <Link href="/admin/orders" className="bg-white border border-slate-200 rounded-lg p-5 hover:border-[#0A2342]">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Quote requests</p>
          <p className="font-display font-bold text-4xl text-[#0A2342] mt-1">{o.length}</p>
          <p className="text-xs text-slate-500 mt-1">{o.filter((x) => x.status === 'pending').length} awaiting a reply</p>
        </Link>
        <Link href="/admin/enquiries" className="bg-white border border-slate-200 rounded-lg p-5 hover:border-[#0A2342]">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Enquiries</p>
          <p className="font-display font-bold text-4xl text-[#0A2342] mt-1">{e.length}</p>
          <p className="text-xs text-slate-500 mt-1">{e.filter((x) => x.status === 'new').length} new</p>
        </Link>
      </div>

      <section>
        <h2 className="font-display font-bold text-lg text-[#0A2342] mb-3">Recent quote requests</h2>
        <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-200">
          {o.slice(0, 5).map((x) => (
            <Link key={x.orderNumber} href={`/admin/orders/${x.orderNumber}`} className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-slate-50">
              <span className="text-sm text-[#0A2342]">
                <span className="font-mono-tabular font-semibold">{x.orderNumber}</span> · {x.customerName}
              </span>
              <StatusBadge status={x.status} />
            </Link>
          ))}
          {o.length === 0 && <p className="px-4 py-6 text-sm text-slate-500">Nothing yet.</p>}
        </div>
      </section>

      <section>
        <h2 className="font-display font-bold text-lg text-[#0A2342] mb-3">Recent enquiries</h2>
        <div className="bg-white border border-slate-200 rounded-lg divide-y divide-slate-200">
          {e.slice(0, 5).map((x) => (
            <Link key={x.id} href={`/admin/enquiries/${x.id}`} className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-slate-50">
              <span className="text-sm text-[#0A2342]">
                {x.name} <span className="text-slate-500">· {x.type}</span>
              </span>
              <StatusBadge status={x.status} />
            </Link>
          ))}
          {e.length === 0 && <p className="px-4 py-6 text-sm text-slate-500">Nothing yet.</p>}
        </div>
      </section>
    </div>
  );
}
