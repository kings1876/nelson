'use client';

import React, { use } from 'react';
import Link from 'next/link';
import { useAdminData } from '../../../../components/admin/useAdminData';
import { StatusBadge } from '../../../../components/admin/StatusBadge';
import { money } from '../../../../lib/payment';
import type { StoredOrder } from '../../../../lib/types';

export default function OrderDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data, error } = useAdminData<{ order: StoredOrder }>(`/api/admin/orders/${id}`);
  const o = data?.order;

  if (error) return <p role="alert" className="text-sm text-red-700">{error}</p>;
  if (!o) return <p className="text-sm text-slate-500">Loading…</p>;

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <Link href="/admin/orders" className="text-xs text-slate-500 hover:text-[#0A2342]">&larr; All quote requests</Link>
          <h1 className="font-display font-bold text-2xl text-[#0A2342] font-mono-tabular">{o.orderNumber}</h1>
        </div>
        <StatusBadge status={o.status} />
      </div>

      <section className="bg-white border border-slate-200 rounded-lg p-5 space-y-1 text-sm">
        <h2 className="font-display font-bold text-[#0A2342] mb-2">Customer</h2>
        <p>{o.customerName}{o.company ? ` · ${o.company}` : ''}</p>
        <p><a className="text-[#0A2342] underline" href={`mailto:${o.customerEmail}`}>{o.customerEmail}</a></p>
        <p><a className="text-[#0A2342] underline" href={`tel:${o.customerPhone}`}>{o.customerPhone}</a></p>
        <p className="text-slate-500">Delivery zip: {o.zipCode || 'n/a'}</p>
        <p className="text-slate-500">Received {new Date(o.createdAt).toLocaleString()}</p>
      </section>

      <section className="bg-white border border-slate-200 rounded-lg p-5 text-sm">
        <h2 className="font-display font-bold text-[#0A2342] mb-2">Units requested</h2>
        <ul className="divide-y divide-slate-200">
          {o.items.map((i, n) => (
            <li key={n} className="py-2 flex justify-between gap-3">
              <span>{i.quantity} × {i.name}</span>
              <span className="text-slate-500">{i.priceRange}</span>
            </li>
          ))}
        </ul>
        {o.meta && Object.entries(o.meta).map(([k, v]) => <p key={k} className="mt-3 text-slate-600">{k}: {v}</p>)}
        {o.notes && <p className="mt-3 whitespace-pre-wrap text-slate-600">{o.notes}</p>}
      </section>

      <section className="bg-white border border-slate-200 rounded-lg p-5 text-sm space-y-2">
        <h2 className="font-display font-bold text-[#0A2342]">Payment</h2>
        <p>Amount due: <strong>{money(o.amountDue)}</strong></p>
        {o.paymentDetails && (
          <p className="text-slate-500">Details sent {new Date(o.paymentDetails.sentAt).toLocaleString()}</p>
        )}
        {o.status === 'payment-confirmed' && (
          <p className="text-emerald-700">The customer has uploaded a payment confirmation. Check the shop inbox for the screenshot.</p>
        )}
        <Link
          href={`/admin/send-payment-email?id=${o.orderNumber}`}
          className="inline-block mt-2 px-4 py-2.5 bg-[#ED8936] hover:bg-[#dd7824] text-[#0A2342] text-sm font-semibold rounded-md"
        >
          {o.paymentDetails ? 'Resend quote & payment details' : 'Send quote & payment details'}
        </Link>
      </section>
    </div>
  );
}
