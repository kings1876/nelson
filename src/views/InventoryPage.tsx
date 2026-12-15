'use client';

import React, { useMemo, useState } from 'react';
import { Filter, RotateCcw, Search } from 'lucide-react';
import { CONTAINERS, CONTAINER_HOMES, REEFER_PARTS } from '../data/containers';
import {
  ContainerCondition,
  ContainerProduct,
  ContainerSize,
  ContainerType,
} from '../types/container';
import { ContainerCard } from '../components/ContainerCard';
import { PartCard } from '../components/PartCard';
import { HomeCard } from '../components/HomeCard';
import { ContainerDetailModal } from '../components/ContainerDetailModal';

const SIZE_OPTIONS: Array<'All' | ContainerSize> = ['All', '20ft', '40ft'];
const CONDITION_OPTIONS: Array<'All' | ContainerCondition> = ['All', 'New', 'Used', 'One-Trip'];
const TYPE_OPTIONS: Array<'All' | ContainerType> = ['All', 'Dry Van', 'Refrigerated', 'Open Top'];

export const InventoryPage: React.FC = () => {
  const [sizeFilter, setSizeFilter] = useState<'All' | ContainerSize>('All');
  const [conditionFilter, setConditionFilter] = useState<'All' | ContainerCondition>('All');
  const [typeFilter, setTypeFilter] = useState<'All' | ContainerType>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedContainer, setSelectedContainer] = useState<ContainerProduct | null>(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filteredContainers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return CONTAINERS.filter((item) => {
      if (sizeFilter !== 'All' && item.size !== sizeFilter) return false;
      if (conditionFilter !== 'All' && item.condition !== conditionFilter) return false;
      if (typeFilter !== 'All' && item.type !== typeFilter) return false;
      if (
        query &&
        !item.title.toLowerCase().includes(query) &&
        !item.gradeSummary.toLowerCase().includes(query)
      ) {
        return false;
      }
      return true;
    });
  }, [sizeFilter, conditionFilter, typeFilter, searchQuery]);

  const resetFilters = () => {
    setSizeFilter('All');
    setConditionFilter('All');
    setTypeFilter('All');
    setSearchQuery('');
  };

  const hasActiveFilters =
    sizeFilter !== 'All' ||
    conditionFilter !== 'All' ||
    typeFilter !== 'All' ||
    searchQuery.trim() !== '';

  return (
    <>

      {/* Page Header */}
      <section className="bg-[#0A2342] text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#ED8936] uppercase tracking-wider mb-2">
            National Yard Catalog
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-balance">
            Shipping Container Inventory
          </h1>
          <p className="text-slate-300 mt-2 max-w-2xl text-sm sm:text-base leading-relaxed">
            Filter available ISO containers by footprint, condition grade, and structural type. Request a landed delivery quote directly from your nearest regional port depot.
          </p>
        </div>
      </section>

      {/* Catalog Layout */}
      <section className="py-10 sm:py-14 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Mobile Filter Toggle */}
          <div className="lg:hidden mb-6 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-300 rounded-md text-sm font-semibold text-[#0A2342] cursor-pointer"
            >
              <Filter className="w-4 h-4 text-[#ED8936]" />
              <span>{mobileFiltersOpen ? 'Hide Filters' : 'Filter Containers'}</span>
            </button>
            <span className="text-xs font-mono-tabular text-[#4A5568]">
              {filteredContainers.length} {filteredContainers.length === 1 ? 'Unit' : 'Units'} Found
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Filter Sidebar */}
            <aside
              aria-label="Container filters"
              className={`lg:col-span-3 bg-white border border-slate-200 rounded-lg p-6 space-y-6 lg:sticky lg:top-24 ${
                mobileFiltersOpen ? 'block' : 'hidden lg:block'
              }`}
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h2 className="font-display font-bold text-base text-[#0A2342]">
                  Filter Catalog
                </h2>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#ED8936] hover:text-[#dd7824] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                )}
              </div>

              {/* Search Input */}
              <div>
                <label htmlFor="inv-search" className="block text-xs font-semibold text-[#0A2342] mb-2">
                  Keyword Search
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="inv-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="e.g. High Cube, Office"
                    className="w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0A2342]"
                  />
                </div>
              </div>

              {/* Size Filter */}
              <div>
                <h3 className="text-xs font-semibold text-[#0A2342] mb-2.5">
                  Container Size
                </h3>
                <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-md">
                  {SIZE_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSizeFilter(opt)}
                      className={`py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                        sizeFilter === opt
                          ? 'bg-[#0A2342] text-white'
                          : 'text-[#4A5568] hover:text-[#0A2342]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Condition Filter */}
              <div>
                <h3 className="text-xs font-semibold text-[#0A2342] mb-2.5">
                  Condition Grade
                </h3>
                <div className="space-y-1.5">
                  {CONDITION_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setConditionFilter(opt)}
                      className={`w-full text-left px-3 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer flex items-center justify-between ${
                        conditionFilter === opt
                          ? 'bg-[#0A2342] text-white font-semibold'
                          : 'bg-slate-50 text-[#4A5568] hover:bg-slate-100 hover:text-[#0A2342]'
                      }`}
                    >
                      <span>{opt}</span>
                      <span className="font-mono-tabular opacity-75">
                        {opt === 'All'
                          ? CONTAINERS.length
                          : CONTAINERS.filter((c) => c.condition === opt).length}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Type Filter */}
              <div>
                <h3 className="text-xs font-semibold text-[#0A2342] mb-2.5">
                  Container Type
                </h3>
                <div className="space-y-1.5">
                  {TYPE_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setTypeFilter(opt)}
                      className={`w-full text-left px-3 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer flex items-center justify-between ${
                        typeFilter === opt
                          ? 'bg-[#0A2342] text-white font-semibold'
                          : 'bg-slate-50 text-[#4A5568] hover:bg-slate-100 hover:text-[#0A2342]'
                      }`}
                    >
                      <span>{opt}</span>
                      <span className="font-mono-tabular opacity-75">
                        {opt === 'All'
                          ? CONTAINERS.length
                          : CONTAINERS.filter((c) => c.type === opt).length}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </aside>

            {/* Product Grid */}
            <div className="lg:col-span-9 space-y-6">
              <div className="hidden lg:flex items-center justify-between bg-white border border-slate-200 rounded-md px-5 py-3">
                <p className="text-sm text-[#4A5568]">
                  Showing{' '}
                  <span className="font-mono-tabular font-semibold text-[#0A2342]">
                    {filteredContainers.length}
                  </span>{' '}
                  {filteredContainers.length === 1 ? 'container configuration' : 'container configurations'}
                </p>
                <p className="text-xs text-[#4A5568]">
                  All prices reflect regional yard pickup before site delivery calculation.
                </p>
              </div>

              {filteredContainers.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-lg p-12 text-center space-y-4">
                  <h3 className="font-display font-bold text-xl text-[#0A2342]">
                    No Matching Containers Found
                  </h3>
                  <p className="text-sm text-[#4A5568] max-w-md mx-auto">
                    Try adjusting your size, condition, or container type filters—or contact our dispatch team for custom sourcing.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="px-5 py-2.5 bg-[#ED8936] hover:bg-[#dd7824] text-[#0A2342] text-sm font-semibold rounded-md transition-colors cursor-pointer"
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredContainers.map((container) => (
                    <ContainerCard
                      key={container.id}
                      container={container}
                      onViewDetails={setSelectedContainer}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Container Homes */}
      <section id="container-homes" className="py-10 sm:py-14 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#ED8936] uppercase tracking-wider mb-2">
            Partner Builds
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0A2342] text-balance">
            20 ft Container Homes
          </h2>
          <p className="text-[#4A5568] mt-2 max-w-2xl text-sm sm:text-base leading-relaxed">
            Ready-to-live-in container homes from our partner Bob&apos;s Containers. Use them as studios, guest houses, ADUs or cabins. Prices are starting prices and vary with options and delivery.
          </p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CONTAINER_HOMES.map((home) => (
              <HomeCard key={home.id} home={home} />
            ))}
          </div>
        </div>
      </section>

      {/* Reefer Parts */}
      <section id="reefer-parts" className="py-10 sm:py-14 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#ED8936] uppercase tracking-wider mb-2">
            Refrigeration Components
          </p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0A2342] text-balance">
            Reefer Parts
          </h2>
          <p className="text-[#4A5568] mt-2 max-w-2xl text-sm sm:text-base leading-relaxed">
            Compressors, controllers, sensors and electrical parts for refrigerated containers. Tell us the unit model and we will confirm fitment, condition and pricing.
          </p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {REEFER_PARTS.map((part) => (
              <PartCard key={part.id} part={part} />
            ))}
          </div>
        </div>
      </section>

      <ContainerDetailModal
        container={selectedContainer}
        onClose={() => setSelectedContainer(null)}
      />
    </>
  );
};
