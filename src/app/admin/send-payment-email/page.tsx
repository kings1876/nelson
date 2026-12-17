'use client';

import React, { Suspense, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useAdmin } from '../../../components/admin/AdminPasscodeContext';
import { useAdminData } from '../../../components/admin/useAdminData';
import { REPLY } from '../../../data/contact';
import { findMethod, money, parsePaymentDetail, paymentTermsLines } from '../../../lib/payment';
import { waMessageText, waPaymentDetailsLink, waPaymentDetailsMessage } from '../../../lib/whatsapp';
import type { StoredOrder } from '../../../lib/types';

function Composer() {
  const id = useSearchParams().get('id') || '';
  const { api } = useAdmin();
  const { data, error } = useAdminData<{ order: StoredOrder }>(`/api/admin/orders/${id}`);
  const order = data?.order;

  const [methodId, setMethodId] = useState(REPLY.paymentMethods[0].id);
  const [amount, setAmount] = useState('');
  const [detail, setDetail] = useState('');
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!order) return;
    if (order.amountDue !== null) setAmount(String(order.amountDue));
    if (order.paymentDetails) {
      setMethodId(order.paymentDetails.methodId);
      setDetail(order.paymentDetails.fields.map((f) => `${f.label}: ${f.value}`).join('\n'));
    }
  }, [order]);

  const fields = useMemo(() => parsePaymentDetail(detail), [detail]);
  const preview = order ? { ...order, amountDue: amount === '' ? null : Number(amount) } : null;

  if (!id) return <p className="text-sm text-slate-500">Open a quote request first, then choose “Send quote &amp; payment details”.</p>;
  if (error) return <p role="alert" className="text-sm text-red-700">{error}</p>;
  if (!order || !preview) return <p className="text-sm text-slate-500">Loading…</p>;

  const waMessage = waMessageText(waPaymentDetailsMessage(preview, methodId, fields)).replace(/^\*[^*]+\*\n\n/, '');

  const send = async () => {
    setSending(true);
    setResult('');
    const res = await api('/api/admin/send-payment-email', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ orderNumber: order.orderNumber, methodId, amountDue: amount, detail }),
    });
    const json = await res.json().catch(() => ({}));
    setSending(false);
    if (!res.ok) setResult(`Could not send: ${json.error || res.status}`);
    else if (json.emailed) setResult('Sent. The customer has the email and the order is marked "Payment sent".');
    else setResult('Details saved, but the email could not be sent (mail is not configured yet). Use the WhatsApp message below.');
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <Link href={`/admin/orders/${order.orderNumber}`} className="text-xs text-slate-500 hover:text-[#0A2342]">&larr; Back to {order.orderNumber}</Link>
        <h1 className="font-display font-bold text-2xl text-[#0A2342]">Send quote &amp; payment details</h1>
        <p className="text-sm text-slate-500">To {order.customerName} · {order.customerEmail}</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="pm" className="block text-xs font-semibold text-[#0A2342] mb-1">Payment method</label>
          <select id="pm" value={methodId} onChange={(e) => setMethodId(e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white">
            {REPLY.paymentMethods.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="amt" className="block text-xs font-semibold text-[#0A2342] mb-1">Amount due (USD, landed price)</label>
          <input id="amt" inputMode="decimal" value={amount} onChange={(e) => setAmount(e.target.value.replace(/[^\d.]/g, ''))} placeholder="e.g. 3450" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md" />
        </div>
      </div>

      <div>
        <label htmlFor="detail" className="block text-xs font-semibold text-[#0A2342] mb-1">Payment details — paste once, one “Label: value” per line</label>
        <textarea
          id="detail"
          rows={7}
          value={detail}
          onChange={(e) => setDetail(e.target.value)}
          placeholder={'Account name: US Container Solutions\nRouting number: 000000000\nAccount number: 000000000000\nReference: ' + order.orderNumber}
          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md font-mono-tabular"
        />
      </div>

      <section className="bg-white border border-slate-200 rounded-lg p-5 text-sm">
        <h2 className="font-display font-bold text-[#0A2342] mb-2">What the customer will see</h2>
        <p className="text-slate-600">{findMethod(methodId).opening}</p>
        <p className="mt-2">Amount due: <strong>{money(preview.amountDue)}</strong></p>
        <dl className="mt-2 divide-y divide-slate-200 border border-slate-200 rounded-md">
          {fields.map((f, i) => (
            <div key={i} className="flex justify-between gap-4 px-3 py-2"><dt className="text-slate-500">{f.label}</dt><dd className="font-mono-tabular text-[#0A2342] text-right break-all">{f.value}</dd></div>
          ))}
          {fields.length === 0 && <p className="px-3 py-3 text-slate-400">Paste the payment details above to see them here.</p>}
        </dl>
        <ul className="mt-3 text-slate-600 list-disc pl-5">
          {paymentTermsLines(order.orderNumber).map((l) => <li key={l}>{l}</li>)}
        </ul>
      </section>

      <div className="flex flex-wrap items-center gap-3">
        <button type="button" disabled={sending || fields.length === 0} onClick={send} className="px-5 py-2.5 bg-[#ED8936] hover:bg-[#dd7824] disabled:opacity-50 text-[#0A2342] text-sm font-semibold rounded-md cursor-pointer">
          {sending ? 'Sending…' : 'Send email'}
        </button>
        {result && <p role="status" className="text-sm text-slate-700">{result}</p>}
      </div>

      {fields.length > 0 && (
        <section className="bg-white border border-slate-200 rounded-lg p-5 text-sm space-y-3">
          <h2 className="font-display font-bold text-[#0A2342]">Also send by WhatsApp</h2>
          <pre className="whitespace-pre-wrap text-xs bg-slate-50 border border-slate-200 rounded-md p-3 text-slate-700">{waMessage}</pre>
          <div className="flex flex-wrap gap-3">
            <a href={waPaymentDetailsLink(preview, methodId, fields)} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-md">
              Open in WhatsApp
            </a>
            <button
              type="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(waMessage);
                  setCopied(true);
                  window.setTimeout(() => setCopied(false), 2000);
                } catch {}
              }}
              className="px-4 py-2 border border-slate-300 text-xs font-semibold rounded-md cursor-pointer"
            >
              {copied ? 'Copied' : 'Copy message'}
            </button>
          </div>
        </section>
      )}
    </div>
  );
}

export default function SendPaymentEmailPage() {
  return (
    <Suspense fallback={<p className="text-sm text-slate-500">Loading…</p>}>
      <Composer />
    </Suspense>
  );
}
