'use client';

import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export const CopyField: React.FC<{ label: string; value: string }> = ({ label, value }) => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the value is still visible to select manually */
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="w-full flex items-center justify-between gap-4 text-left px-4 py-3 bg-white border border-slate-200 rounded-md hover:border-[#0A2342] transition-colors cursor-pointer"
    >
      <span className="min-w-0">
        <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">{label}</span>
        <span className="block text-sm font-mono-tabular text-[#0A2342] break-all">{value}</span>
      </span>
      <span className={`shrink-0 inline-flex items-center gap-1 text-xs font-semibold ${copied ? 'text-emerald-600' : 'text-[#B45309]'}`}>
        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
        {copied ? 'Copied' : 'Copy'}
      </span>
    </button>
  );
};
