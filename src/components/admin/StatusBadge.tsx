import React from 'react';

const STYLES: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-800',
  'payment-sent': 'bg-blue-100 text-blue-800',
  'payment-confirmed': 'bg-emerald-100 text-emerald-800',
  new: 'bg-amber-100 text-amber-800',
  replied: 'bg-emerald-100 text-emerald-800',
};

const LABELS: Record<string, string> = {
  pending: 'Pending',
  'payment-sent': 'Payment sent',
  'payment-confirmed': 'Payment confirmed',
  new: 'New',
  replied: 'Replied',
};

export const StatusBadge: React.FC<{ status: string }> = ({ status }) => (
  <span className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-semibold ${STYLES[status] ?? 'bg-slate-100 text-slate-700'}`}>
    {LABELS[status] ?? status}
  </span>
);
