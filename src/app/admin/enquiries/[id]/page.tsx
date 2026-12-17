'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { useAdminData } from '../../../../components/admin/useAdminData';
import { StatusBadge } from '../../../../components/admin/StatusBadge';
import type { StoredEnquiry } from '../../../../lib/types';

export default function EnquiryDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data, error } = useAdminData<{ enquiry: StoredEnquiry }>(`/api/admin/enquiries/${id}`);
  const e = data?.enquiry;

  if (error) return <p role="alert" className="text-sm text-red-700">{error}</p>;
  if (!e) return <p className="text-sm text-slate-500">Loading…</p>;

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <Link href="/admin/enquiries" className="text-xs text-slate-500 hover:text-[#0A2342]">&larr; All enquiries</Link>
          <h1 className="font-display font-bold text-2xl text-[#0A2342]">{e.name}</h1>
          <p className="text-xs text-slate-500 font-mono-tabular">{e.id} · {e.type}</p>
        </div>
        <StatusBadge status={e.status} />
      </div>
      <section className="bg-white border border-slate-200 rounded-lg p-5 text-sm space-y-1">
        <p><a className="underline text-[#0A2342]" href={`mailto:${e.email}`}>{e.email}</a></p>
        {e.phone && <p><a className="underline text-[#0A2342]" href={`tel:${e.phone}`}>{e.phone}</a></p>}
        <p className="text-slate-500">Received {new Date(e.createdAt).toLocaleString()}</p>
        {e.meta && Object.entries(e.meta).map(([k, v]) => <p key={k} className="text-slate-600">{k}: {v}</p>)}
      </section>
      <section className="bg-white border border-slate-200 rounded-lg p-5 text-sm">
        <h2 className="font-display font-bold text-[#0A2342] mb-2">Message</h2>
        <p className="whitespace-pre-wrap text-slate-700">{e.message}</p>
        <Link href={`/admin/reply-enquiry?id=${e.id}`} className="inline-block mt-4 px-4 py-2.5 bg-[#ED8936] hover:bg-[#dd7824] text-[#0A2342] text-sm font-semibold rounded-md">
          Reply
        </Link>
      </section>
    </div>
  );
}
