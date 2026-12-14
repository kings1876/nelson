'use client';

import React, { useState } from 'react';
import { MapPin, Truck, Warehouse } from 'lucide-react';
import { US_HUBS } from '../data/containers';

export const UsHubMap: React.FC = () => {
  const [selectedHubId, setSelectedHubId] = useState<string>('houston');
  const activeHub = US_HUBS.find((h) => h.id === selectedHubId) ?? US_HUBS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-white border border-slate-200 rounded-lg p-6 sm:p-8">
      {/* Interactive US Map Graphic */}
      <div className="lg:col-span-7 flex flex-col justify-between bg-[#0A2342] rounded-md p-5 sm:p-6 text-white">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div>
            <h3 className="font-display font-bold text-lg">National Port &amp; Rail Hub Network</h3>
            <p className="text-xs text-slate-300 mt-0.5">
              Select a terminal marker to inspect yard stock and regional transit times.
            </p>
          </div>
          <span className="text-xs font-mono-tabular text-[#ED8936] font-semibold whitespace-nowrap">
            5 Active Depots
          </span>
        </div>

        <div className="w-full aspect-[16/9] relative">
          <svg
            viewBox="0 0 840 460"
            className="w-full h-full"
            role="img"
            aria-label="Map of US Container Solutions hubs in Seattle, Los Angeles, Houston, Chicago, and New York"
          >
            {/* Simplified architectural silhouette of contiguous US */}
            <path
              d="M95,70 L185,55 L320,58 L465,62 L565,78 L655,108 L735,105 L758,132 L732,168 L715,212 L678,268 L645,328 L645,392 L620,398 L595,355 L540,322 L485,326 L445,348 L412,385 L370,350 L315,318 L242,310 L175,288 L112,255 L88,200 L82,125 Z"
              fill="#13335A"
              stroke="#2C5282"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />

            {/* Subtle latitude/longitude engineering grid */}
            <g stroke="#1E4270" strokeWidth="1" strokeDasharray="4 4">
              <line x1="80" y1="150" x2="750" y2="150" />
              <line x1="80" y1="240" x2="720" y2="240" />
              <line x1="80" y1="330" x2="660" y2="330" />
              <line x1="250" y1="55" x2="250" y2="330" />
              <line x1="430" y1="55" x2="430" y2="380" />
              <line x1="600" y1="75" x2="600" y2="360" />
            </g>

            {/* Freight rail / haul corridors linking Chicago & Houston hubs */}
            <g stroke="#ED8936" strokeOpacity="0.45" strokeWidth="1.75" strokeDasharray="5 5">
              <line x1="118" y1="78" x2="536" y2="162" />
              <line x1="112" y1="238" x2="432" y2="332" />
              <line x1="432" y1="332" x2="536" y2="162" />
              <line x1="536" y1="162" x2="718" y2="148" />
              <line x1="432" y1="332" x2="718" y2="148" />
            </g>

            {/* Interactive Hub Pins */}
            {US_HUBS.map((hub) => {
              const isSelected = hub.id === activeHub.id;
              return (
                <g
                  key={hub.id}
                  className="cursor-pointer"
                  onClick={() => setSelectedHubId(hub.id)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Select ${hub.city} hub`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedHubId(hub.id);
                    }
                  }}
                >
                  {isSelected && (
                    <circle
                      cx={hub.x}
                      cy={hub.y}
                      r="20"
                      fill="#ED8936"
                      fillOpacity="0.24"
                      stroke="#ED8936"
                      strokeWidth="1.5"
                    />
                  )}
                  <circle
                    cx={hub.x}
                    cy={hub.y}
                    r={isSelected ? '9' : '7'}
                    fill={isSelected ? '#ED8936' : '#FFFFFF'}
                    stroke="#0A2342"
                    strokeWidth="2.5"
                  />
                  <text
                    x={hub.x}
                    y={hub.y + 24}
                    textAnchor="middle"
                    fill={isSelected ? '#ED8936' : '#E2E8F0'}
                    fontSize="13"
                    fontWeight={isSelected ? '700' : '600'}
                    fontFamily="Archivo, sans-serif"
                  >
                    {hub.city}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Quick Hub Selector Tabs */}
        <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10">
          {US_HUBS.map((hub) => (
            <button
              key={hub.id}
              type="button"
              onClick={() => setSelectedHubId(hub.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                hub.id === activeHub.id
                  ? 'bg-[#ED8936] text-[#0A2342]'
                  : 'bg-white/10 text-slate-200 hover:bg-white/20'
              }`}
            >
              {hub.city}, {hub.state}
            </button>
          ))}
        </div>
      </div>

      {/* Selected Hub Details Panel */}
      <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
        <div>
          <p className="text-xs font-semibold text-[#ED8936] uppercase tracking-wider mb-1">
            Selected Dispatch Terminal
          </p>
          <h3 className="font-display font-bold text-2xl text-[#0A2342]">
            {activeHub.city}, {activeHub.state}
          </h3>
          <p className="text-sm font-medium text-[#4A5568] mt-1">{activeHub.portName}</p>

          <dl className="mt-6 space-y-4 border-t border-slate-200 pt-5 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#ED8936] shrink-0 mt-1" />
              <div>
                <dt className="text-xs text-[#4A5568]">Terminal Yard Address</dt>
                <dd className="font-medium text-[#0A2342]">{activeHub.address}</dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Truck className="w-4 h-4 text-[#ED8936] shrink-0 mt-1" />
              <div>
                <dt className="text-xs text-[#4A5568]">Regional Dispatch Window</dt>
                <dd className="font-medium text-[#0A2342] font-mono-tabular">
                  {activeHub.dispatchTime} · {activeHub.coverageRadius}
                </dd>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Warehouse className="w-4 h-4 text-[#ED8936] shrink-0 mt-1" />
              <div>
                <dt className="text-xs text-[#4A5568]">Live Yard Readiness</dt>
                <dd className="font-medium text-[#0A2342] font-mono-tabular">{activeHub.stockCount}</dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="p-4 bg-slate-50 border border-slate-200 rounded-md text-xs text-[#4A5568] leading-relaxed">
          Every unit leaves our {activeHub.city} depot with an updated pre-dispatch inspection sheet and GPS-tracked carrier ETA.
        </div>
      </div>
    </div>
  );
};
