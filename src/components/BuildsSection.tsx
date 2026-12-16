'use client';

import React, { useState } from 'react';
import { CONTAINER_BUILDS } from '../data/containers';
import { BuildGroup, ContainerBuild } from '../types/container';
import { BuildCard } from './BuildCard';
import { DetailItem, ItemDetailModal } from './ItemDetailModal';

const toDetail = (b: ContainerBuild): DetailItem => ({
  id: b.id,
  title: b.title,
  eyebrow: `${b.group} · ${b.kind}`,
  image: b.image,
  description: b.description,
  priceLabel: b.fromPrice === null ? 'Quote on request' : `From $${b.fromPrice.toLocaleString('en-US')}`,
  priceCaption: b.fromPrice === null ? 'Pricing' : 'Starting Price',
  specs: [
    ['Type', b.kind],
    ...(b.bedrooms ? ([['Bedrooms', b.bedrooms]] as Array<[string, string]>) : []),
    ...(b.sleeps ? ([['Sleeps', String(b.sleeps)]] as Array<[string, string]>) : []),
  ],
  notes: [
    'Starting price varies with options, finishes and delivery location.',
    'Add to your quote and our team will confirm lead time and a landed price.',
  ],
});

const GROUPS: Array<'All' | BuildGroup> = [
  'All',
  '20 ft Homes',
  '40 ft Homes',
  'Multi-Unit Homes',
  'Offices',
  'Commercial',
];

export const BuildsSection: React.FC = () => {
  const [group, setGroup] = useState<'All' | BuildGroup>('All');
  const [selected, setSelected] = useState<ContainerBuild | null>(null);

  const visible = group === 'All' ? CONTAINER_BUILDS : CONTAINER_BUILDS.filter((b) => b.group === group);
  const count = (g: 'All' | BuildGroup) =>
    g === 'All' ? CONTAINER_BUILDS.length : CONTAINER_BUILDS.filter((b) => b.group === g).length;

  return (
    <section id="container-builds" className="py-10 sm:py-14 bg-[#F8FAFC] border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold text-[#ED8936] uppercase tracking-wider mb-2">
          Ready-to-Use Builds
        </p>
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0A2342] text-balance">
          Container Homes, Offices &amp; Commercial Units
        </h2>
        <p className="text-[#4A5568] mt-2 max-w-2xl text-sm sm:text-base leading-relaxed">
          Finished container builds for living, working and doing business. Prices are starting prices and vary with options and delivery. Add any build to your quote request.
        </p>

        <div role="group" aria-label="Filter builds by category" className="mt-6 flex flex-wrap gap-2">
          {GROUPS.map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGroup(g)}
              aria-pressed={group === g}
              className={`px-3.5 py-2 text-xs font-semibold rounded-full border transition-colors cursor-pointer whitespace-nowrap ${
                group === g
                  ? 'bg-[#0A2342] text-white border-[#0A2342]'
                  : 'bg-white text-[#4A5568] border-slate-300 hover:border-[#0A2342] hover:text-[#0A2342]'
              }`}
            >
              {g} <span className="font-mono-tabular opacity-75">({count(g)})</span>
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((build) => (
            <BuildCard key={build.id} build={build} onViewDetails={setSelected} />
          ))}
        </div>
      </div>
      <ItemDetailModal item={selected ? toDetail(selected) : null} onClose={() => setSelected(null)} />
    </section>
  );
};
