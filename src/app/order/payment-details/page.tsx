'use client';

import React, { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CopyField } from '../../../components/CopyField';
import { PHONE_DISPLAY, PHONE_TEL } from '../../../data/contact';
import { money, paymentTermsLines } from '../../../lib/payment';
import type { PaymentField } from '../../../lib/types';

interface Details {
  orderNumber: string;
  amountDue: number | null;
  methodLabel: string;
  opening: string;
  fields: PaymentField[];
}

function Content() {
  const id = useSearchParams().get('id') || '';
  const [details, setDetails] = useState<Details | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'missing'>('loading');

  useEffect(() => {
    if (!id) {
      setState('missing');
      return;
    }
    fetch(`/api/order/payment-details?id=${encodeURIComponent(id)}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((j: Details) => {
        setDetails(j);
        setState('ready');
      })
      .catch(() => setState('missing'));
  }, [id]);

  if (state === 'loading') return <p className="text-sm text-slate-500">Loading…</p>;
  if (state === 'missing' || !details) {
    return (
      <div className="space-y-3">
        <h1 className="font-display font-bold text-2xl text-[#0A2342]">Payment details not found</h1>
        <p className="text-sm text-[#4A5568]">
          We could not find payment details for this link yet. If you were expecting them, call us on{' '}
          <a href={PHONE_TEL} className="underline">{PHONE_DISPLAY}</a>.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-[#ED8936] uppercase tracking-wider">Order {details.orderNumber}</p>
        <h1 className="font-display font-bold text-3xl text-[#0A2342]">Payment details</h1>
      </div>
      <div className="bg-white border border-slate-200 rounded-lg p-5">
        <p className="text-xs text-slate-500">Amount due</p>
        <p className="font-display font-bold text-3xl text-[#0A2342] font-mono-tabular">{money(details.amountDue)}</p>
        <p className="text-sm text-[#4A5568] mt-2">{details.opening}</p>
      </div>
      <div className="space-y-2">
        {details.fields.map((f, i) => (
          <CopyField key={i} label={f.label} value={f.value} />
        ))}
      </div>
      <ul className="text-sm text-[#4A5568] list-disc pl-5 space-y-1">
        {paymentTermsLines(details.orderNumber).map((l) => (
          <li key={l}>{l}</li>
        ))}
      </ul>
      <Link
        href={`/order/confirm-payment?id=${encodeURIComponent(details.orderNumber)}`}
        className="inline-block px-5 py-3 bg-[#ED8936] hover:bg-[#dd7824] text-[#0A2342] text-sm font-semibold rounded-md"
      >
        I have paid — send confirmation
      </Link>
    </div>
  );
}

export default function PaymentDetailsPage() {
  return (
    <Suspense fallback={<p className="text-sm text-slate-500">Loading…</p>}>
      <Content />
    </Suspense>
  );
}
