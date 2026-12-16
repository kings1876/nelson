'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { ReeferPart } from '../types/container';
import { productPath } from '../data/catalog';
import { useQuote } from '../context/QuoteContext';
import { ResilientImage } from './ResilientImage';

interface PartCardProps {
  part: ReeferPart;
}

export const PartCard: React.FC<PartCardProps> = ({ part }) => {
  const { addToQuote } = useQuote();
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addToQuote({ id: part.id, title: part.title, priceRange: 'Quote on request' }, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <Link
        href={productPath(part.id)}
        aria-label={`View details for ${part.title}`}
        className="block aspect-[4/3] w-full bg-slate-100 overflow-hidden border-b border-slate-200"
      >
        <ResilientImage
          src={part.image}
          alt={`${part.title} - refrigerated container part`}
          fallbackLabel={part.title}
          className="w-full h-full object-cover"
        />
      </Link>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <p className="text-xs text-[#4A5568] font-medium mb-1">{part.category}</p>
          <h3 className="font-display font-bold text-lg text-[#0A2342] leading-snug">
            <Link href={productPath(part.id)} className="hover:text-[#ED8936] transition-colors">
              {part.title}
            </Link>
          </h3>
          <p className="mt-2 text-sm text-[#4A5568] leading-relaxed">{part.description}</p>
        </div>

        <div className="pt-3 border-t border-slate-200 space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs text-[#4A5568]">Price</span>
            <span className="text-sm font-display font-bold text-[#0A2342]">Quote on request</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Link
              href={productPath(part.id)}
              className="px-3 py-2 text-xs font-semibold text-center rounded-md border border-[#0A2342] text-[#0A2342] hover:bg-[#0A2342] hover:text-white transition-colors"
            >
              View Details
            </Link>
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
