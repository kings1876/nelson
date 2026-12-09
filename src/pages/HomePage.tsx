import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, ShieldCheck, Truck, Wrench } from 'lucide-react';
import { CONTAINERS, IMAGES } from '../data/containers';
import { ContainerProduct } from '../types/container';
import { useQuote } from '../context/QuoteContext';
import { ContainerCard } from '../components/ContainerCard';
import { ContainerDetailModal } from '../components/ContainerDetailModal';
import { PageSEO } from '../components/PageSEO';
import { ResilientImage } from '../components/ResilientImage';

const FEATURES = [
  {
    icon: Truck,
    title: 'Nationwide Delivery',
    detail: 'Tilt-bed and flatbed dispatch from 5 strategic US port & rail hubs.',
  },
  {
    icon: ShieldCheck,
    title: 'Certified Quality',
    detail: 'Every unit undergoes multi-point IICL-5 and wind & watertight inspection.',
  },
  {
    icon: Wrench,
    title: 'Custom Modifications',
    detail: 'In-house fabrication for site offices, roll-up doors, HVAC, and retail.',
  },
  {
    icon: Clock,
    title: 'Fast Turnaround',
    detail: 'Standard in-stock containers delivered directly to your site in 2–5 days.',
  },
];

export const HomePage: React.FC = () => {
  const { openQuoteModal } = useQuote();
  const [selectedContainer, setSelectedContainer] = useState<ContainerProduct | null>(null);
  const featuredUnits = CONTAINERS.filter((c) => c.featured);

  return (
    <>
      <PageSEO
        title="US Container Solutions | New & Used Shipping Containers Nationwide"
        description="Premium new, used, and custom-modified ISO shipping containers delivered nationwide from LA, Houston, New York, Chicago, and Seattle depots."
        keywords="shipping containers USA, buy shipping containers, 20ft container, 40ft high cube, custom container office"
      />

      {/* Hero Section */}
      <section className="relative bg-[#0A2342] text-white overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={IMAGES.heroTerminal}
            alt="Rows of deep navy and steel gray intermodal shipping containers at a US port terminal"
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0A2342]/95 via-[#0A2342]/82 to-[#0A2342]/45"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <div className="max-w-2xl space-y-6">
            <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#ED8936] uppercase">
              Direct Port-to-Site Supply · Since 2010
            </p>
            <h1 className="font-display font-bold text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.08] tracking-tight text-balance">
              Premium Shipping Containers Delivered Nationwide.
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              New, Used, and Custom Units. Fast Delivery Across the US.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/inventory"
                className="px-6 py-3.5 bg-[#ED8936] hover:bg-[#dd7824] text-[#0A2342] font-semibold text-sm rounded-md transition-colors inline-flex items-center gap-2 whitespace-nowrap"
              >
                <span>Browse Inventory</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => openQuoteModal()}
                className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold text-sm rounded-md transition-colors cursor-pointer whitespace-nowrap"
              >
                Request a Quote
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Strip */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div key={feat.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-md bg-[#0A2342] text-[#ED8936] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-base text-[#0A2342]">
                      {feat.title}
                    </h2>
                    <p className="text-sm text-[#4A5568] mt-1 leading-relaxed">
                      {feat.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#ED8936] uppercase tracking-wider mb-1">
                Ready for Immediate Dispatch
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0A2342] text-balance">
                Top-Selling Container Units
              </h2>
            </div>
            <Link
              to="/inventory"
              className="text-sm font-semibold text-[#0A2342] hover:text-[#ED8936] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <span>View Full Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {featuredUnits.map((unit) => (
              <ContainerCard
                key={unit.id}
                container={unit}
                onViewDetails={setSelectedContainer}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges & Certifications */}
      <section className="py-14 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold text-[#4A5568] uppercase tracking-wider mb-1">
                Compliance &amp; Verification
              </p>
              <h2 className="font-display font-bold text-2xl text-[#0A2342] text-balance">
                Certified to International Maritime &amp; Structural Standards
              </h2>
              <p className="text-sm text-[#4A5568] mt-2 leading-relaxed">
                Over 50,000 units delivered since 2010 with verified structural plates, clean title documentation, and a 4.9/5.0 Trustpilot rating across 1,428 customer deliveries.
              </p>
              <Link
                to="/about#reviews"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2342] hover:text-[#ED8936] mt-4 transition-colors"
              >
                <span>Read Verified Trustpilot Reviews</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {/* CSC Plate Badge */}
              <div className="border border-slate-200 rounded-md p-4 flex flex-col items-center text-center bg-slate-50/70">
                <svg className="w-10 h-10 text-[#0A2342] mb-2.5" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                  <rect x="4" y="8" width="32" height="24" rx="2" stroke="currentColor" strokeWidth="2" />
                  <circle cx="9" cy="13" r="1.5" fill="#ED8936" />
                  <circle cx="31" cy="13" r="1.5" fill="#ED8936" />
                  <circle cx="9" cy="27" r="1.5" fill="#ED8936" />
                  <circle cx="31" cy="27" r="1.5" fill="#ED8936" />
                  <text x="20" y="23" textAnchor="middle" fill="currentColor" fontSize="9" fontWeight="700" fontFamily="Archivo, sans-serif">
                    CSC
                  </text>
                </svg>
                <span className="text-xs font-bold text-[#0A2342]">CSC Safety Plate</span>
                <span className="text-[11px] text-[#4A5568] mt-0.5">IMO Convention</span>
              </div>

              {/* ISO Certified Badge */}
              <div className="border border-slate-200 rounded-md p-4 flex flex-col items-center text-center bg-slate-50/70">
                <svg className="w-10 h-10 text-[#0A2342] mb-2.5" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                  <circle cx="20" cy="20" r="15" stroke="currentColor" strokeWidth="2" />
                  <circle cx="20" cy="20" r="11" stroke="#ED8936" strokeWidth="1.5" strokeDasharray="3 2" />
                  <text x="20" y="23" textAnchor="middle" fill="currentColor" fontSize="9" fontWeight="700" fontFamily="Archivo, sans-serif">
                    ISO
                  </text>
                </svg>
                <span className="text-xs font-bold text-[#0A2342]">ISO 9001 &amp; 1496</span>
                <span className="text-[11px] text-[#4A5568] mt-0.5">Quality &amp; Spec</span>
              </div>

              {/* IICL-5 Inspected */}
              <div className="border border-slate-200 rounded-md p-4 flex flex-col items-center text-center bg-slate-50/70">
                <svg className="w-10 h-10 text-[#0A2342] mb-2.5" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                  <path d="M20 5L33 10.5V20C33 28 27.3 33.6 20 36C12.7 33.6 7 28 7 20V10.5L20 5Z" stroke="currentColor" strokeWidth="2" />
                  <path d="M14.5 20.5L18.2 24.2L26 16.5" stroke="#ED8936" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-xs font-bold text-[#0A2342]">IICL-5 Inspected</span>
                <span className="text-[11px] text-[#4A5568] mt-0.5">Cargo Worthy Grade</span>
              </div>

              {/* Trustpilot Rating Badge */}
              <div className="border border-slate-200 rounded-md p-4 flex flex-col items-center text-center bg-slate-50/70">
                <div className="flex items-center gap-0.5 mb-2.5 h-10">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      className="w-4 h-4 bg-[#00B67A] text-white flex items-center justify-center text-[10px] font-bold rounded-[2px]"
                      aria-hidden="true"
                    >
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-xs font-bold text-[#0A2342] font-mono-tabular">4.9 / 5.0 Trustpilot</span>
                <span className="text-[11px] text-[#4A5568] mt-0.5">1,428 Reviews</span>
              </div>
            </div>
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
