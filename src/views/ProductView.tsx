'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, ChevronRight } from 'lucide-react';
import { CatalogItem, productPath } from '../data/catalog';
import { useQuote } from '../context/QuoteContext';
import { ResilientImage } from '../components/ResilientImage';

interface ProductViewProps {
  item: CatalogItem;
  related: CatalogItem[];
}

export const ProductView: React.FC<ProductViewProps> = ({ item, related }) => {
  const { addToQuote, openQuoteModal } = useQuote();
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addToQuote({ id: item.id, title: item.title, priceRange: item.priceLabel }, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <>
      <section className="bg-[#0A2342] text-white py-8 sm:py-10 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-300 mb-3 flex-wrap">
            <Link href="/inventory" className="hover:text-white">
              Inventory
            </Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white">{item.title}</span>
          </nav>
          <p className="text-xs font-semibold text-[#B45309] uppercase tracking-wider mb-2">{item.eyebrow}</p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-balance">{item.h1}</h1>
        </div>
      </section>

      <section className="py-10 sm:py-14 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <div className="space-y-4 lg:sticky lg:top-24">
            <div className="aspect-[4/3] w-full rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
              <ResilientImage
                src={item.image}
                alt={item.imageAlt}
                fallbackLabel={item.title}
                className="w-full h-full object-cover"
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
              />
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-[#4A5568] leading-relaxed">{item.description}</p>

            <div className="p-5 bg-white border border-slate-200 rounded-lg">
              <p className="text-xs text-[#4A5568] mb-1">{item.priceCaption}</p>
              <p className="text-3xl font-display font-bold text-[#0A2342] font-mono-tabular">{item.priceLabel}</p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleAdd}
                  className={`flex-1 min-w-40 px-4 py-2.5 text-sm font-semibold rounded-md transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5 ${
                    justAdded ? 'bg-[#0A2342] text-white' : 'bg-[#ED8936] hover:bg-[#dd7824] text-[#0A2342]'
                  }`}
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added to Quote</span>
                    </>
                  ) : (
                    <span>Add to Quote</span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => openQuoteModal(item.title)}
                  className="px-4 py-2.5 border border-[#0A2342] text-[#0A2342] hover:bg-[#0A2342] hover:text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
                >
                  Quick Quote
                </button>
              </div>
            </div>

            {item.specs.length > 0 && (
              <div>
                <h2 className="font-display font-bold text-lg text-[#0A2342] mb-3">{item.title} specifications</h2>
                <dl className="divide-y divide-slate-200 border border-slate-200 rounded-lg bg-white text-sm">
                  {item.specs.map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-4 px-4 py-3">
                      <dt className="text-[#4A5568]">{label}</dt>
                      <dd className="font-medium text-[#0A2342] text-right">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {item.notes.length > 0 && (
              <div>
                <h2 className="font-display font-bold text-lg text-[#0A2342] mb-3">{item.notesHeading}</h2>
                <ul className="space-y-2">
                  {item.notes.map((n) => (
                    <li key={n} className="flex items-start gap-2 text-sm text-[#4A5568] leading-relaxed">
                      <Check className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
                      <span>{n}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-10 sm:py-14 bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display font-bold text-2xl text-[#0A2342]">You May Also Like</h2>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={productPath(r.id)}
                  className="group bg-white border border-slate-200 rounded-lg overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className="aspect-[4/3] bg-slate-100 overflow-hidden border-b border-slate-200">
                    <ResilientImage
                      src={r.image}
                      alt={r.imageAlt}
                      fallbackLabel={r.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-[#4A5568] mb-1">{r.eyebrow}</p>
                    <p className="font-display font-bold text-[#0A2342] group-hover:text-[#ED8936] transition-colors">
                      {r.title}
                    </p>
                    <p className="mt-1 text-sm font-mono-tabular text-[#0A2342]">{r.priceLabel}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};
