'use client';

import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { ContainerProduct } from '../types/container';
import Link from 'next/link';
import { productPath } from '../data/catalog';
import { useQuote } from '../context/QuoteContext';
import { ResilientImage } from './ResilientImage';

interface ContainerCardProps {
  container: ContainerProduct;
  priority?: boolean;
}

export const ContainerCard: React.FC<ContainerCardProps> = ({ container, priority = false }) => {
  const { addToQuote } = useQuote();
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addToQuote(container, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <Link
        href={productPath(container.id)}
        aria-label={`View details for ${container.title}`}
        className="block aspect-[4/3] w-full bg-slate-100 overflow-hidden border-b border-slate-200"
      >
        <ResilientImage
          src={container.image}
          alt={`${container.size} ${container.condition.toLowerCase()} ${container.type.toLowerCase()} shipping container for sale: ${container.title}`}
          fallbackLabel={container.title}
          className="w-full h-full object-cover"
          priority={priority}
        />
      </Link>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <p className="text-xs text-[#4A5568] font-medium mb-1">
            {container.size} · {container.condition} · {container.type}
          </p>
          <h3 className="font-display font-bold text-lg text-[#0A2342] leading-snug">
            <Link href={productPath(container.id)} className="hover:text-[#ED8936] transition-colors">
              {container.title}
            </Link>
          </h3>

          <dl className="mt-3 pt-3 border-t border-slate-100 space-y-1.5 text-xs">
            <div className="flex items-center justify-between gap-2">
              <dt className="text-[#4A5568]">Dimensions</dt>
              <dd className="font-mono-tabular font-medium text-[#0A2342]">
                {container.dimensionsExt}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-2">
              <dt className="text-[#4A5568]">Weight Capacity</dt>
              <dd className="font-mono-tabular font-medium text-[#0A2342]">
                {container.weightCapacity}
              </dd>
            </div>
          </dl>
        </div>

        <div className="pt-3 border-t border-slate-200 space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs text-[#4A5568]">Estimated Price</span>
            <span className="text-base font-display font-bold text-[#0A2342] font-mono-tabular">
              {container.priceRange}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <Link
              href={productPath(container.id)}
              className="px-3 py-2 text-xs font-semibold border border-slate-300 text-[#0A2342] hover:border-[#0A2342] hover:bg-slate-50 rounded-md transition-colors whitespace-nowrap text-center"
            >
              View Details
            </Link>
            <button
              type="button"
              onClick={handleAdd}
              className={`px-3 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-1.5 ${
                justAdded
                  ? 'bg-[#0A2342] text-white'
                  : 'bg-[#ED8936] hover:bg-[#dd7824] text-[#0A2342]'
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
