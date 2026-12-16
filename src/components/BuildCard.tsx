'use client';

import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { ContainerBuild } from '../types/container';
import { useQuote } from '../context/QuoteContext';
import { ResilientImage } from './ResilientImage';

interface BuildCardProps {
  build: ContainerBuild;
  onViewDetails: (build: ContainerBuild) => void;
}

const formatPrice = (n: number) => `$${n.toLocaleString('en-US')}`;

export const BuildCard: React.FC<BuildCardProps> = ({ build, onViewDetails }) => {
  const { addToQuote } = useQuote();
  const [justAdded, setJustAdded] = useState(false);

  const priceLabel = build.fromPrice === null ? 'Quote on request' : `From ${formatPrice(build.fromPrice)}`;

  const handleAdd = () => {
    addToQuote({ id: build.id, title: build.title, priceRange: priceLabel }, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  const meta = [build.kind, build.bedrooms, build.sleeps ? `Sleeps ${build.sleeps}` : null]
    .filter(Boolean)
    .join(' · ');

  return (
    <article className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <button
        type="button"
        onClick={() => onViewDetails(build)}
        aria-label={`View details for ${build.title}`}
        className="block aspect-[4/3] w-full bg-slate-100 overflow-hidden border-b border-slate-200 cursor-pointer"
      >
        <ResilientImage
          src={build.image}
          alt={`${build.title} - ${build.kind}`}
          fallbackLabel={build.title}
          className="w-full h-full object-cover"
        />
      </button>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <p className="text-xs text-[#4A5568] font-medium mb-1">{meta}</p>
          <h3 className="font-display font-bold text-lg text-[#0A2342] leading-snug">
            <button
              type="button"
              onClick={() => onViewDetails(build)}
              className="text-left hover:text-[#ED8936] transition-colors cursor-pointer"
            >
              {build.title}
            </button>
          </h3>
          <p className="mt-2 text-sm text-[#4A5568] leading-relaxed">{build.description}</p>
        </div>

        <div className="pt-3 border-t border-slate-200 space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs text-[#4A5568]">{build.fromPrice === null ? 'Price' : 'Starting Price'}</span>
            <span className="text-base font-display font-bold text-[#0A2342] font-mono-tabular">
              {build.fromPrice === null ? 'Quote on request' : formatPrice(build.fromPrice)}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onViewDetails(build)}
              className="px-3 py-2 text-xs font-semibold rounded-md border border-[#0A2342] text-[#0A2342] hover:bg-[#0A2342] hover:text-white transition-colors cursor-pointer"
            >
              View Details
            </button>
            <button
              type="button"
              onClick={handleAdd}
              className={`px-3 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                justAdded ? 'bg-[#0A2342] text-white' : 'bg-[#ED8936] hover:bg-[#dd7824] text-[#0A2342]'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Added</span>
                </>
              ) : (
                <span>Add to Quote</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
