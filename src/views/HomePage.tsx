'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronDown,
  ClipboardList,
  Clock,
  MapPin,
  PackageCheck,
  Search,
  ShieldCheck,
  Truck,
  Wrench,
} from 'lucide-react';
import {
  CONTAINERS,
  CONTAINER_BUILDS,
  FAQS,
  IMAGES,
  MODIFICATION_SERVICES,
  REEFER_PARTS,
  US_HUBS,
} from '../data/containers';
import { BuildCard } from '../components/BuildCard';
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from '../data/contact';
import { hubLanding, landingPath } from '../data/landing';
import { useQuote } from '../context/QuoteContext';
import { ContainerCard } from '../components/ContainerCard';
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

const STEPS = [
  { icon: Search, title: 'Choose Your Unit', detail: 'Browse containers, homes, offices and parts, then add what you need to your quote.' },
  { icon: ClipboardList, title: 'Get a Landed Quote', detail: 'Tell us your delivery address and we price the unit and the freight together.' },
  { icon: Truck, title: 'We Deliver', detail: 'Tilt-bed or flatbed dispatch from the nearest of our five hubs, placed level on your site.' },
  { icon: PackageCheck, title: 'Ready to Use', detail: 'Inspect on arrival. Modified units are finished, tested and ready to put to work.' },
];

const buildByGroup = (group: string) => CONTAINER_BUILDS.find((b) => b.group === group);
const homeCount = CONTAINER_BUILDS.filter((b) => b.group.includes('Homes')).length;

const CATEGORIES = [
  { label: 'Shipping Containers', count: CONTAINERS.length, href: '/inventory', image: CONTAINERS[0].image },
  { label: 'Container Homes', count: homeCount, href: '/shipping-container-homes-for-sale', image: buildByGroup('40 ft Homes')?.image ?? '' },
  { label: 'Container Offices', count: CONTAINER_BUILDS.filter((b) => b.group === 'Offices').length, href: '/shipping-container-offices-for-sale', image: buildByGroup('Offices')?.image ?? '' },
  { label: 'Commercial Units', count: CONTAINER_BUILDS.filter((b) => b.group === 'Commercial').length, href: '/inventory#container-builds', image: buildByGroup('Commercial')?.image ?? '' },
  { label: 'Reefer Parts', count: REEFER_PARTS.length, href: '/inventory#reefer-parts', image: REEFER_PARTS[0].image },
];

const FEATURED_BUILD_IDS = ['build-alpine-model', 'build-evergreen-model', 'build-20-ft-container-office'];

export const HomePage: React.FC = () => {
  const { openQuoteModal } = useQuote();
  const featuredUnits = CONTAINERS.filter((c) => c.featured);
  const featuredBuilds = CONTAINER_BUILDS.filter((b) => FEATURED_BUILD_IDS.includes(b.id));
  const homeFaqs = FAQS.slice(0, 5);
  const topServices = MODIFICATION_SERVICES.slice(0, 3);

  return (
    <>

      {/* Hero Section */}
      <section className="relative bg-[#0A2342] text-white overflow-hidden">
        <div className="absolute inset-0">
          <ResilientImage
            src={IMAGES.heroTerminal}
            alt="Rows of deep navy and steel gray intermodal shipping containers at a US port terminal"
            className="w-full h-full object-cover"
            priority
            sizes="(max-width: 768px) 360px, 100vw"
            quality={50}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0A2342]/80 via-[#0A2342]/55 to-[#0A2342]/15"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <div className="max-w-2xl space-y-6">
            <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#B45309] uppercase">
              Direct Port-to-Site Supply · Since 2010
            </p>
            <h1 className="font-display font-bold text-[clamp(2.25rem,4.2vw,3.75rem)] leading-[1.08] tracking-tight text-balance">
              Shipping Containers for Sale, Delivered Nationwide.
            </h1>
            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              New and used shipping containers for sale, plus modified offices and container homes. Fast delivery across the US from five depots.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/inventory"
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
                  <div className="w-10 h-10 rounded-md bg-[#0A2342] text-[#B45309] flex items-center justify-center shrink-0">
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
      <section className="cv-auto py-16 sm:py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#B45309] uppercase tracking-wider mb-1">
                Ready for Immediate Dispatch
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0A2342] text-balance">
                Top-Selling Container Units
              </h2>
            </div>
            <Link
              href="/inventory"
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
              />
            ))}
          </div>
        </div>
      </section>

      {/* Buy by size and type */}
      <section className="cv-auto py-12 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-2xl text-[#0A2342] text-balance">Buy a Shipping Container by Size or Type</h2>
          <p className="mt-2 max-w-3xl text-sm sm:text-base text-[#4A5568] leading-relaxed">
            Whether you want a used shipping container for storage or a new one-trip unit, start with the size and condition you need.
          </p>
          <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
            {[
              ['/20ft-shipping-containers-for-sale', '20ft shipping containers for sale'],
              ['/40ft-shipping-containers-for-sale', '40 foot shipping containers for sale'],
              ['/inventory', 'Used shipping containers for sale'],
              ['/refrigerated-shipping-containers-for-sale', 'Refrigerated shipping containers'],
              ['/shipping-container-offices-for-sale', 'Shipping container offices'],
              ['/shipping-container-homes-for-sale', 'Shipping container homes for sale'],
              ['/shipping-container-prices', 'Shipping container sizes and prices'],
              ['/services', 'Modified shipping containers'],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="block px-4 py-3 bg-[#F8FAFC] border border-slate-200 rounded-md font-semibold text-[#0A2342] hover:border-[#0A2342]">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="cv-auto py-16 sm:py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#B45309] uppercase tracking-wider mb-1">Everything We Supply</p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0A2342] text-balance">Shop by Category</h2>
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.label}
                href={cat.href}
                className="group relative block aspect-[4/5] rounded-lg overflow-hidden border border-slate-200 bg-slate-100"
              >
                <ResilientImage
                  src={cat.image}
                  alt={cat.label}
                  fallbackLabel={cat.label}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#0A2342]/90 via-[#0A2342]/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="font-display font-bold text-base leading-tight">{cat.label}</p>
                  <p className="text-xs text-slate-200 mt-1">{cat.count} items</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Builds */}
      <section className="cv-auto py-16 sm:py-20 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#B45309] uppercase tracking-wider mb-1">Ready-to-Use Builds</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0A2342] text-balance">
                Container Homes &amp; Offices
              </h2>
            </div>
            <Link
              href="/inventory#container-builds"
              className="text-sm font-semibold text-[#0A2342] hover:text-[#ED8936] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <span>See All {CONTAINER_BUILDS.length} Builds</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {featuredBuilds.map((build) => (
              <BuildCard key={build.id} build={build} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="cv-auto py-16 sm:py-20 bg-[#0A2342] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#B45309] uppercase tracking-wider mb-1">Simple Process</p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-balance">How Ordering Works</h2>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {STEPS.map((step, i) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="relative">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-md bg-[#ED8936] text-[#0A2342] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono-tabular text-sm text-slate-300">Step {i + 1}</span>
                  </div>
                  <h3 className="font-display font-bold text-lg mt-4">{step.title}</h3>
                  <p className="text-sm text-slate-300 mt-1.5 leading-relaxed">{step.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Modifications */}
      <section className="cv-auto py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold text-[#B45309] uppercase tracking-wider mb-1">Built to Your Spec</p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0A2342] text-balance">
                Custom Container Modifications
              </h2>
            </div>
            <Link
              href="/services"
              className="text-sm font-semibold text-[#0A2342] hover:text-[#ED8936] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <span>All Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {topServices.map((svc) => (
              <Link
                key={svc.id}
                href="/services"
                className="group bg-white border border-slate-200 rounded-lg overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="aspect-[16/10] bg-slate-100 overflow-hidden border-b border-slate-200">
                  <ResilientImage src={svc.image} alt={svc.title} fallbackLabel={svc.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-5">
                  <p className="text-xs text-[#4A5568] font-medium mb-1">{svc.subtitle}</p>
                  <h3 className="font-display font-bold text-lg text-[#0A2342] group-hover:text-[#ED8936] transition-colors">
                    {svc.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4A5568] leading-relaxed">{svc.description}</p>
                  <p className="mt-3 text-sm font-mono-tabular font-semibold text-[#0A2342]">{svc.startingPrice}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Hubs */}
      <section className="cv-auto py-16 sm:py-20 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#B45309] uppercase tracking-wider mb-1">Coast-to-Coast Coverage</p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0A2342] text-balance">Five Port &amp; Rail Hubs</h2>
          <p className="text-[#4A5568] mt-2 max-w-2xl text-sm sm:text-base leading-relaxed">
            Looking for a shipping container for sale near me? Units ship from the hub closest to your site, which keeps freight costs and delivery times down.{' '}
            <Link href="/shipping-containers-for-sale-near-me" className="font-semibold text-[#0A2342] underline">
              Find your nearest depot
            </Link>
            .
          </p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {US_HUBS.map((hub) => {
              const target = hubLanding(hub.id);
              const card = (
                <>
                  <MapPin className="w-5 h-5 text-[#B45309]" />
                  <p className="font-display font-bold text-lg text-[#0A2342] mt-3">
                    {hub.city}, {hub.state}
                  </p>
                  <p className="text-xs text-[#4A5568] mt-1 leading-relaxed">{hub.portName}</p>
                  <p className="text-xs font-mono-tabular text-[#0A2342] mt-3">Dispatch: {hub.dispatchTime}</p>
                  {target && <p className="text-xs font-semibold text-[#0A2342] mt-3">Containers for sale in {hub.city} &rarr;</p>}
                </>
              );
              return target ? (
                <Link key={hub.id} href={landingPath(target.slug)} className="bg-white border border-slate-200 rounded-lg p-5 hover:border-[#0A2342]">
                  {card}
                </Link>
              ) : (
                <div key={hub.id} className="bg-white border border-slate-200 rounded-lg p-5">
                  {card}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust Badges & Certifications */}
      <section className="cv-auto py-14 bg-white border-t border-slate-200">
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
                href="/about#reviews"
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

      {/* FAQ */}
      <section className="cv-auto py-16 sm:py-20 bg-[#F8FAFC] border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#B45309] uppercase tracking-wider mb-1 text-center">Common Questions</p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0A2342] text-balance text-center">
            Before You Order
          </h2>
          <div className="mt-8 space-y-3">
            {homeFaqs.map((faq) => (
              <details key={faq.id} className="group bg-white border border-slate-200 rounded-lg">
                <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none font-semibold text-sm text-[#0A2342]">
                  <span>{faq.question}</span>
                  <ChevronDown className="w-4 h-4 shrink-0 text-[#B45309] transition-transform group-open:rotate-180" />
                </summary>
                <p className="px-5 pb-4 text-sm text-[#4A5568] leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-center text-sm">
            <Link href="/contact" className="font-semibold text-[#0A2342] hover:text-[#ED8936] transition-colors">
              More answers on the Contact page
            </Link>
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="cv-auto py-16 bg-[#0A2342] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-balance">
            Ready for a Delivered Price?
          </h2>
          <p className="text-slate-300 mt-3 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Send us your delivery address and the units you want. We reply with a landed quote, freight included.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="px-6 py-3.5 bg-[#ED8936] hover:bg-[#dd7824] text-[#0A2342] font-semibold text-sm rounded-md transition-colors cursor-pointer whitespace-nowrap"
            >
              Request a Quote
            </button>
            <a
              href={PHONE_TEL}
              className="px-6 py-3.5 bg-white/10 hover:bg-white/20 border border-white/30 font-semibold text-sm rounded-md transition-colors whitespace-nowrap font-mono-tabular"
            >
              Call {PHONE_DISPLAY}
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 bg-white/10 hover:bg-white/20 border border-white/30 font-semibold text-sm rounded-md transition-colors whitespace-nowrap"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

    </>
  );
};
