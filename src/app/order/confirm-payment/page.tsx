'use client';

import React, { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import { waPaymentConfirmationLink } from '../../../lib/whatsapp';

function Content() {
  const id = useSearchParams().get('id') || '';
  const [file, setFile] = useState<File | null>(null);
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!file) return setError('Please choose a screenshot or photo of your payment confirmation.');
    if (file.size > 4 * 1024 * 1024) return setError('That file is over 4 MB. Please choose a smaller image.');
    setBusy(true);
    const body = new FormData();
    body.set('id', id);
    body.set('note', note);
    body.set('screenshot', file);
    const res = await fetch('/api/order/confirm-payment', { method: 'POST', body }).catch(() => null);
    setBusy(false);
    if (res?.ok) setDone(true);
    else setError('Upload failed. Please try again, or send the screenshot on WhatsApp instead.');
  };

  if (!id) return <p className="text-sm text-[#4A5568]">This link is missing its order number. Please use the link from your email.</p>;

  if (done) {
    return (
      <div className="text-center space-y-3 py-8">
        <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
        <h1 className="font-display font-bold text-2xl text-[#0A2342]">Thank you</h1>
        <p className="text-sm text-[#4A5568]">We received your payment confirmation for {id} and will schedule delivery once it clears.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      <div>
        <p className="text-xs font-semibold text-[#ED8936] uppercase tracking-wider">Order {id}</p>
        <h1 className="font-display font-bold text-3xl text-[#0A2342]">Confirm your payment</h1>
        <p className="text-sm text-[#4A5568] mt-2">Upload a screenshot or photo of your payment confirmation (JPG, PNG, WebP or HEIC, up to 4 MB).</p>
      </div>
      <div>
        <label htmlFor="shot" className="block text-xs font-semibold text-[#0A2342] mb-1">Payment screenshot *</label>
        <input id="shot" type="file" accept="image/jpeg,image/png,image/webp,image/heic" onChange={(e) => setFile(e.target.files?.[0] ?? null)} className="block w-full text-sm" />
      </div>
      <div>
        <label htmlFor="note" className="block text-xs font-semibold text-[#0A2342] mb-1">Note (optional)</label>
        <textarea id="note" rows={3} value={note} onChange={(e) => setNote(e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md" />
      </div>
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <div className="flex flex-wrap items-center gap-3">
        <button type="submit" disabled={busy} className="px-5 py-3 bg-[#ED8936] hover:bg-[#dd7824] disabled:opacity-50 text-[#0A2342] text-sm font-semibold rounded-md cursor-pointer">
          {busy ? 'Uploading…' : 'Send confirmation'}
        </button>
        <a href={waPaymentConfirmationLink(id)} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#0A2342] underline">
          Or tell us on WhatsApp
        </a>
      </div>
    </form>
  );
}

export default function ConfirmPaymentPage() {
  return (
    <Suspense fallback={<p className="text-sm text-slate-500">Loading…</p>}>
      <Content />
    </Suspense>
  );
}
