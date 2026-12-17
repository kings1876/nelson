'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useAdmin } from '../../../components/admin/AdminPasscodeContext';
import { useAdminData } from '../../../components/admin/useAdminData';
import type { StoredEnquiry } from '../../../lib/types';

function Composer() {
  const id = useSearchParams().get('id') || '';
  const { api } = useAdmin();
  const { data, error } = useAdminData<{ enquiry: StoredEnquiry }>(`/api/admin/enquiries/${id}`);
  const enquiry = data?.enquiry;
  const [reply, setReply] = useState('');
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState('');

  if (!id) return <p className="text-sm text-slate-500">Open an enquiry first, then choose Reply.</p>;
  if (error) return <p role="alert" className="text-sm text-red-700">{error}</p>;
  if (!enquiry) return <p className="text-sm text-slate-500">Loading…</p>;

  const send = async () => {
    setSending(true);
    setResult('');
    const res = await api('/api/admin/reply-enquiry', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id: enquiry.id, reply }),
    });
    setSending(false);
    setResult(res.ok ? 'Reply sent. The enquiry is marked as replied.' : 'The reply could not be sent. Check that email is configured.');
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <Link href={`/admin/enquiries/${enquiry.id}`} className="text-xs text-slate-500 hover:text-[#0A2342]">&larr; Back to enquiry</Link>
        <h1 className="font-display font-bold text-2xl text-[#0A2342]">Reply to {enquiry.name}</h1>
        <p className="text-sm text-slate-500">{enquiry.email}</p>
      </div>
      <blockquote className="bg-white border-l-4 border-[#ED8936] rounded-r-md px-4 py-3 text-sm text-slate-600 whitespace-pre-wrap">{enquiry.message}</blockquote>
      <div>
        <label htmlFor="reply" className="block text-xs font-semibold text-[#0A2342] mb-1">Your reply</label>
        <textarea id="reply" rows={9} value={reply} onChange={(e) => setReply(e.target.value)} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md" />
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" disabled={sending || !reply.trim()} onClick={send} className="px-5 py-2.5 bg-[#ED8936] hover:bg-[#dd7824] disabled:opacity-50 text-[#0A2342] text-sm font-semibold rounded-md cursor-pointer">
          {sending ? 'Sending…' : 'Send reply'}
        </button>
        {result && <p role="status" className="text-sm text-slate-700">{result}</p>}
      </div>
    </div>
  );
}

export default function ReplyEnquiryPage() {
  return (
    <Suspense fallback={<p className="text-sm text-slate-500">Loading…</p>}>
      <Composer />
    </Suspense>
  );
}
