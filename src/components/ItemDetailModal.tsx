'use client';

import React, { useEffect } from 'react';
import { Check, X } from 'lucide-react';
import { useQuote } from '../context/QuoteContext';
import { ResilientImage } from './ResilientImage';

export interface DetailItem {
  id: string;
  title: string;
  eyebrow: string;
  image: string;
  description: string;
  priceLabel: string;
  priceCaption: string;
  specs: Array<[string, string]>;
  notes: string[];
}

interface ItemDetailModalProps {
  item: DetailItem | null;
  onClose: () => void;
}

export const ItemDetailModal: React.FC<ItemDetailModalProps> = ({ item, onClose }) => {
  const { addToQuote, openQuoteModal } = useQuote();

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="item-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A2342]/75 backdrop-blur-xs"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-3xl rounded-lg shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col"
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div>
            <p className="text-xs text-[#4A5568] font-medium">{item.eyebrow}</p>
            <h2 id="item-modal-title" className="font-display font-bold text-xl text-[#0A2342]">
              {item.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="p-2 rounded-md text-[#4A5568] hover:text-[#0A2342] hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="aspect-[4/3] w-full rounded-md overflow-hidden border border-slate-200 bg-slate-100">
              <ResilientImage
                src={item.image}
                alt={item.title}
                fallbackLabel={item.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
              <p className="text-xs text-[#4A5568] mb-1">{item.priceCaption}</p>
              <p className="text-2xl font-display font-bold text-[#0A2342] font-mono-tabular">
                {item.priceLabel}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between space-y-5">
            <div>
              <p className="text-sm text-[#4A5568] leading-relaxed">{item.description}</p>

              {item.specs.length > 0 && (
                <>
                  <h3 className="text-sm font-semibold text-[#0A2342] mt-5 mb-3">Specifications</h3>
                  <dl className="divide-y divide-slate-200 border border-slate-200 rounded-md text-xs">
                    {item.specs.map(([label, value]) => (
                      <div key={label} className="flex justify-between gap-4 px-3 py-2.5">
                        <dt className="text-[#4A5568]">{label}</dt>
                        <dd className="font-medium text-[#0A2342] text-right">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </>
              )}

              {item.notes.length > 0 && (
                <ul className="mt-5 space-y-2">
                  {item.notes.map((n) => (
                    <li key={n} className="flex items-start gap-2 text-xs text-[#4A5568] leading-relaxed">
                      <Check className="w-4 h-4 text-[#ED8936] shrink-0 mt-0.5" />
                      <span>{n}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  addToQuote({ id: item.id, title: item.title, priceRange: item.priceLabel }, 1);
                  onClose();
                }}
                className="flex-1 px-4 py-2.5 bg-[#ED8936] hover:bg-[#dd7824] text-[#0A2342] text-sm font-semibold rounded-md transition-colors cursor-pointer"
              >
                Add to Quote
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  openQuoteModal(item.title);
                }}
                className="px-4 py-2.5 border border-[#0A2342] text-[#0A2342] hover:bg-[#0A2342] hover:text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
              >
                Quick Quote
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
