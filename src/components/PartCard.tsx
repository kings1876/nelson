'use client';

import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { ReeferPart } from '../types/container';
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
      <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden border-b border-slate-200">
        <ResilientImage
          src={part.image}
          alt={`${part.title} - refrigerated container part`}
          fallbackLabel={part.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <p className="text-xs text-[#4A5568] font-medium mb-1">{part.category}</p>
          <h3 className="font-display font-bold text-lg text-[#0A2342] leading-snug">{part.title}</h3>
          <p className="mt-2 text-sm text-[#4A5568] leading-relaxed">{part.description}</p>
        </div>

        <div className="pt-3 border-t border-slate-200 space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs text-[#4A5568]">Price</span>
            <span className="text-sm font-display font-bold text-[#0A2342]">Quote on request</span>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className={`w-full px-3 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 ${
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
    </article>
  );
};
