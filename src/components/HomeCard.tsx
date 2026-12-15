'use client';

import React, { useState } from 'react';
import { Check, ExternalLink } from 'lucide-react';
import { ContainerHome } from '../types/container';
import { useQuote } from '../context/QuoteContext';
import { ResilientImage } from './ResilientImage';

interface HomeCardProps {
  home: ContainerHome;
}

const formatPrice = (n: number) => `$${n.toLocaleString('en-US')}`;

export const HomeCard: React.FC<HomeCardProps> = ({ home }) => {
  const { addToQuote } = useQuote();
  const [justAdded, setJustAdded] = useState(false);

  const priceLabel = home.fromPrice === null ? 'Quote on request' : `From ${formatPrice(home.fromPrice)}`;

  const handleAdd = () => {
    addToQuote({ id: home.id, title: home.title, priceRange: priceLabel }, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  const meta = [home.kind, home.bedrooms, home.sleeps ? `Sleeps ${home.sleeps}` : null].filter(Boolean).join(' · ');

  return (
    <article className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="aspect-[4/3] w-full bg-slate-100 overflow-hidden border-b border-slate-200">
        <ResilientImage
          src={home.image}
          alt={`${home.title} - ${home.kind}`}
          fallbackLabel={home.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <p className="text-xs text-[#4A5568] font-medium mb-1">{meta}</p>
          <h3 className="font-display font-bold text-lg text-[#0A2342] leading-snug">{home.title}</h3>
          <p className="mt-2 text-sm text-[#4A5568] leading-relaxed">{home.description}</p>
        </div>

        <div className="pt-3 border-t border-slate-200 space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs text-[#4A5568]">Starting Price</span>
            <span className="text-base font-display font-bold text-[#0A2342] font-mono-tabular">
              {home.fromPrice === null ? 'Quote on request' : formatPrice(home.fromPrice)}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href={home.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 text-xs font-semibold border border-slate-300 text-[#0A2342] hover:border-[#0A2342] hover:bg-slate-50 rounded-md transition-colors whitespace-nowrap inline-flex items-center justify-center gap-1.5"
            >
              <span>Full Details</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={handleAdd}
              className={`px-3 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-1.5 ${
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
