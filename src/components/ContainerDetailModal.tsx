'use client';

import React from 'react';
import { Check, X } from 'lucide-react';
import { ContainerProduct } from '../types/container';
import { useQuote } from '../context/QuoteContext';
import { ResilientImage } from './ResilientImage';

interface ContainerDetailModalProps {
  container: ContainerProduct | null;
  onClose: () => void;
}

export const ContainerDetailModal: React.FC<ContainerDetailModalProps> = ({
  container,
  onClose,
}) => {
  const { addToQuote, openQuoteModal } = useQuote();

  if (!container) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A2342]/75 backdrop-blur-xs"
    >
      <div className="bg-white w-full max-w-3xl rounded-lg shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div>
            <p className="text-xs text-[#4A5568] font-medium">
              {container.size} · {container.condition} · {container.type}
            </p>
            <h2 id="detail-modal-title" className="font-display font-bold text-xl text-[#0A2342]">
              {container.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close specifications modal"
            className="p-2 rounded-md text-[#4A5568] hover:text-[#0A2342] hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="aspect-[4/3] w-full rounded-md overflow-hidden border border-slate-200 bg-slate-100">
              <ResilientImage
                src={container.image}
                alt={container.title}
                fallbackLabel={container.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
              <p className="text-xs text-[#4A5568] mb-1">Estimated Yard Price Range</p>
              <p className="text-2xl font-display font-bold text-[#0A2342] font-mono-tabular">
                {container.priceRange}
              </p>
              <p className="text-xs text-[#4A5568] mt-1">{container.gradeSummary}</p>
            </div>
          </div>

          <div className="flex flex-col justify-between space-y-5">
            <div>
              <h3 className="text-sm font-semibold text-[#0A2342] mb-3">
                Technical Specifications
              </h3>
              <dl className="divide-y divide-slate-200 border border-slate-200 rounded-md text-xs">
                <div className="flex justify-between px-3 py-2.5">
                  <dt className="text-[#4A5568]">Exterior Dimensions</dt>
                  <dd className="font-mono-tabular font-medium text-[#0A2342]">{container.dimensionsExt}</dd>
                </div>
                <div className="flex justify-between px-3 py-2.5">
                  <dt className="text-[#4A5568]">Interior Dimensions</dt>
                  <dd className="font-mono-tabular font-medium text-[#0A2342]">{container.dimensionsInt}</dd>
                </div>
                <div className="flex justify-between px-3 py-2.5">
                  <dt className="text-[#4A5568]">Max Payload Capacity</dt>
                  <dd className="font-mono-tabular font-medium text-[#0A2342]">{container.weightCapacity}</dd>
                </div>
                <div className="flex justify-between px-3 py-2.5">
                  <dt className="text-[#4A5568]">Empty Tare Weight</dt>
                  <dd className="font-mono-tabular font-medium text-[#0A2342]">{container.tareWeight}</dd>
                </div>
                <div className="flex justify-between px-3 py-2.5">
                  <dt className="text-[#4A5568]">Cubic Volume</dt>
                  <dd className="font-mono-tabular font-medium text-[#0A2342]">{container.cubicCapacity}</dd>
                </div>
                <div className="flex justify-between px-3 py-2.5">
                  <dt className="text-[#4A5568]">Flooring</dt>
                  <dd className="font-medium text-[#0A2342] text-right">{container.flooring}</dd>
                </div>
              </dl>

              <h3 className="text-sm font-semibold text-[#0A2342] mt-5 mb-2.5">
                Key Structural Features
              </h3>
              <ul className="space-y-2">
                {container.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-xs text-[#4A5568] leading-relaxed">
                    <Check className="w-4 h-4 text-[#ED8936] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  addToQuote(container);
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
                  openQuoteModal(container.title);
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
