'use client';

import React, { useState } from 'react';
import { Check, CheckCircle2, CreditCard, PackageCheck, Truck, Warehouse, X } from 'lucide-react';
import { MODIFICATION_SERVICES } from '../data/containers';
import { useQuote } from '../context/QuoteContext';
import { PHONE_DISPLAY } from '../data/contact';
import { submitForm } from '../lib/submitForm';
import { ResilientImage } from '../components/ResilientImage';
import { UsHubMap } from '../components/UsHubMap';

const DELIVERY_OPTIONS = [
  {
    icon: Truck,
    title: 'Tilt-Bed (Roll-Off) Delivery',
    idealFor: 'Sites without forklifts or cranes',
    description:
      'Our hydraulic tilt-bed trucks slide the container gently onto the ground directly at your designated spot. Requires 60ft (for 20ft unit) or 100ft (for 40ft unit) of straight clearance.',
  },
  {
    icon: PackageCheck,
    title: 'Flatbed / Chassis Drop-Off',
    idealFor: 'Commercial warehouses & crane sites',
    description:
      'Ideal for multi-unit commercial deployments, dock-level unloading, or tight urban job sites where an onsite crane or heavy forklift lifts the container off the trailer.',
  },
  {
    icon: Warehouse,
    title: 'Customer Depot Pickup',
    idealFor: 'Owner-operators & freight haulers',
    description:
      'Schedule a 30-minute loading appointment at any of our 5 US port hubs. Our yard reach-stackers load your container straight onto your flatbed or step-deck trailer.',
  },
];

export const ServicesPage: React.FC = () => {
  const { openQuoteModal } = useQuote();
  const [financeModalOpen, setFinanceModalOpen] = useState(false);
  const [finCompany, setFinCompany] = useState('');
  const [finEmail, setFinEmail] = useState('');
  const [finAmount, setFinAmount] = useState('$5,000 – $15,000');
  const [finTerm, setFinTerm] = useState('36 Months');
  const [finError, setFinError] = useState('');
  const [finSubmitted, setFinSubmitted] = useState(false);
  const [finSending, setFinSending] = useState(false);

  const handleFinanceSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFinError('');
    if (!finCompany.trim()) {
      setFinError('Please enter your business or applicant name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(finEmail.trim())) {
      setFinError('Please enter a valid email address.');
      return;
    }
    if (finSending) return;
    setFinSending(true);
    const result = await submitForm({
      formName: 'finance',
      name: finCompany.trim(),
      email: finEmail.trim(),
      message: `Finance pre-qualification request for ${finAmount} over ${finTerm}.`,
      meta: { Company: finCompany.trim(), 'Amount to finance': finAmount, Term: finTerm },
    });
    setFinSending(false);
    if (!result.ok) {
      setFinError(`We couldn't send your request just now. Please call ${PHONE_DISPLAY}.`);
      return;
    }
    setFinSubmitted(true);
  };

  return (
    <>

      {/* Page Header */}
      <section className="bg-[#0A2342] text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#B45309] uppercase tracking-wider mb-2">
            Fabrication · Fleet Logistics · Financing
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-balance">
            Modified Shipping Containers &amp; Nationwide Delivery
          </h1>
          <p className="text-slate-300 mt-2 max-w-2xl text-sm sm:text-base leading-relaxed">
            From AWS-certified steel fabrication in our modification bays to hydraulic tilt-bed placement across all 50 states, we engineer turnkey container solutions end to end.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <a
              href="#modifications"
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-xs font-semibold rounded-md transition-colors"
            >
              01. Custom Modifications
            </a>
            <a
              href="#logistics"
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-xs font-semibold rounded-md transition-colors"
            >
              02. Nationwide Logistics &amp; Hubs
            </a>
            <a
              href="#financing"
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-xs font-semibold rounded-md transition-colors"
            >
              03. Commercial Financing
            </a>
          </div>
        </div>
      </section>

      {/* Section 1: Modifications */}
      <section id="modifications" className="py-16 sm:py-20 bg-[#F8FAFC] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold text-[#B45309] uppercase tracking-wider mb-1">
              In-House Steel &amp; Electrical Fabrication
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0A2342] text-balance">
              01. Custom Container Modifications
            </h2>
            <p className="text-sm sm:text-base text-[#4A5568] mt-2 leading-relaxed">
              Every build is fabricated by licensed welders and electricians before leaving our Houston or Newark yards, ensuring full weather-tight integrity upon arrival.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {MODIFICATION_SERVICES.map((service) => (
              <article
                key={service.id}
                className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] w-full bg-slate-100 border-b border-slate-200 overflow-hidden">
                  <ResilientImage
                    src={service.image}
                    alt={`${service.title} - ${service.subtitle}`}
                    fallbackLabel={service.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div>
                    <div className="flex items-center justify-between gap-4 text-xs text-[#4A5568] mb-1.5">
                      <span className="font-mono-tabular font-semibold text-[#B45309]">
                        {service.number}. {service.turnaround}
                      </span>
                      <span className="font-mono-tabular font-semibold text-[#0A2342]">
                        {service.startingPrice}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-xl text-[#0A2342]">
                      {service.title}
                    </h3>
                    <p className="text-xs font-semibold text-[#4A5568] mt-0.5">
                      {service.subtitle}
                    </p>
                    <p className="text-sm text-[#4A5568] mt-3 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                      {service.specs.map((spec) => (
                        <li key={spec} className="flex items-start gap-2 text-xs text-[#4A5568]">
                          <Check className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => openQuoteModal(`Custom Modification: ${service.title}`)}
                    className="w-full px-4 py-2.5 bg-[#0A2342] hover:bg-[#143763] text-white text-sm font-semibold rounded-md transition-colors cursor-pointer"
                  >
                    Request {service.title} Quote
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Logistics & US Hubs */}
      <section id="logistics" className="py-16 sm:py-20 bg-white border-t border-slate-200 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-[#B45309] uppercase tracking-wider mb-1">
              Heavy Haul &amp; Port Dispatch
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0A2342] text-balance">
              02. Nationwide Delivery &amp; Terminal Hubs
            </h2>
            <p className="text-sm sm:text-base text-[#4A5568] mt-2 leading-relaxed">
              By staging inventory directly inside five major US maritime and rail terminals, we minimize drayage miles and deliver faster at lower freight cost.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DELIVERY_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              return (
                <div
                  key={opt.title}
                  className="bg-[#F8FAFC] border border-slate-200 rounded-lg p-6 space-y-3"
                >
                  <div className="w-10 h-10 rounded-md bg-[#0A2342] text-[#B45309] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#0A2342]">
                    {opt.title}
                  </h3>
                  <p className="text-xs font-semibold text-[#B45309]">
                    Ideal for: {opt.idealFor}
                  </p>
                  <p className="text-sm text-[#4A5568] leading-relaxed">
                    {opt.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Interactive US Hub Map */}
          <UsHubMap />
        </div>
      </section>

      {/* Section 3: Financing */}
      <section id="financing" className="py-16 sm:py-20 bg-[#0A2342] text-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold text-[#B45309] uppercase tracking-wider">
                Flexible Fleet &amp; Commercial Terms
              </p>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-balance">
                03. Container Financing &amp; Rent-to-Own
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
                Preserve working capital while deploying job-site storage, mobile offices, or refrigerated capacity immediately. Available for commercial entities, contractors, and municipal buyers on orders from $2,000 to $250,000+.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3">
                <div className="bg-white/5 border border-white/10 rounded-md p-4">
                  <p className="font-mono-tabular font-bold text-xl text-[#B45309]">12–60 Mo</p>
                  <p className="text-xs text-slate-300 mt-1">Fixed-rate commercial &amp; RTO terms</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-md p-4">
                  <p className="font-mono-tabular font-bold text-xl text-[#B45309]">24 Hours</p>
                  <p className="text-xs text-slate-300 mt-1">Same-day underwriting decision</p>
                </div>
                <div className="bg-white/5 border border-white/10 rounded-md p-4">
                  <p className="font-mono-tabular font-bold text-xl text-[#B45309]">$0 Penalty</p>
                  <p className="text-xs text-slate-300 mt-1">Early payoff allowed at any time</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white text-[#0A2342] rounded-lg p-6 sm:p-8 space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-md bg-[#0A2342] text-[#B45309] flex items-center justify-center shrink-0">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg">Pre-Qualify Without Impacting Credit</h3>
                  <p className="text-xs text-[#4A5568]">Soft-pull commercial credit check in under 2 minutes.</p>
                </div>
              </div>
              <ul className="space-y-2 text-xs text-[#4A5568] border-t border-slate-200 pt-4">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#B45309] shrink-0" />
                  <span>Section 179 tax deduction eligible for commercial equipment</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#B45309] shrink-0" />
                  <span>Bundle container purchase, modifications, and delivery freight</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#B45309] shrink-0" />
                  <span>Net-30 Purchase Orders accepted for government &amp; Fortune 500</span>
                </li>
              </ul>
              <button
                type="button"
                onClick={() => {
                  setFinSubmitted(false);
                  setFinError('');
                  setFinanceModalOpen(true);
                }}
                className="w-full px-6 py-3 bg-[#ED8936] hover:bg-[#dd7824] text-[#0A2342] font-semibold text-sm rounded-md transition-colors cursor-pointer"
              >
                Apply Now
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Financing Application Modal */}
      {financeModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="finance-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A2342]/75 backdrop-blur-xs"
        >
          <div className="bg-white w-full max-w-md rounded-lg shadow-2xl border border-slate-200 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 bg-[#0A2342] text-white">
              <h2 id="finance-modal-title" className="font-display font-bold text-lg">
                Financing Pre-Qualification
              </h2>
              <button
                type="button"
                onClick={() => setFinanceModalOpen(false)}
                aria-label="Close financing modal"
                className="p-1.5 rounded text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              {finSubmitted ? (
                <div className="text-center py-4 space-y-4">
                  <CheckCircle2 className="w-11 h-11 text-emerald-600 mx-auto" />
                  <h3 className="font-display font-bold text-xl text-[#0A2342]">
                    Pre-Qualification Submitted
                  </h3>
                  <p className="text-sm text-[#4A5568] leading-relaxed">
                    Thank you, <strong>{finCompany}</strong>. Our commercial finance desk has sent term sheets for <strong>{finAmount}</strong> ({finTerm}) to <strong>{finEmail}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFinanceModalOpen(false)}
                    className="px-6 py-2.5 bg-[#0A2342] text-white text-sm font-semibold rounded-md cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFinanceSubmit} className="space-y-4" noValidate>
                  {finError && (
                    <div role="alert" className="p-3 bg-red-50 border border-red-200 text-xs text-red-700 rounded-md">
                      {finError}
                    </div>
                  )}
                  <div>
                    <label htmlFor="fin-company" className="block text-xs font-semibold text-[#0A2342] mb-1">
                      Company or Applicant Name *
                    </label>
                    <input
                      id="fin-company"
                      type="text"
                      value={finCompany}
                      onChange={(e) => setFinCompany(e.target.value)}
                      placeholder="Apex Civil Contractors LLC"
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0A2342]"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="fin-email" className="block text-xs font-semibold text-[#0A2342] mb-1">
                      Business Email *
                    </label>
                    <input
                      id="fin-email"
                      type="email"
                      value={finEmail}
                      onChange={(e) => setFinEmail(e.target.value)}
                      placeholder="finance@apexcivil.com"
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0A2342]"
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="fin-amount" className="block text-xs font-semibold text-[#0A2342] mb-1">
                        Estimated Amount
                      </label>
                      <select
                        id="fin-amount"
                        value={finAmount}
                        onChange={(e) => setFinAmount(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white"
                      >
                        <option>$2,000 – $5,000</option>
                        <option>$5,000 – $15,000</option>
                        <option>$15,000 – $50,000</option>
                        <option>$50,000+</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="fin-term" className="block text-xs font-semibold text-[#0A2342] mb-1">
                        Preferred Term
                      </label>
                      <select
                        id="fin-term"
                        value={finTerm}
                        onChange={(e) => setFinTerm(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white"
                      >
                        <option>12 Months</option>
                        <option>24 Months</option>
                        <option>36 Months</option>
                        <option>48 Months</option>
                        <option>60 Months</option>
                      </select>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-[#ED8936] hover:bg-[#dd7824] text-[#0A2342] text-sm font-semibold rounded-md transition-colors cursor-pointer"
                  >
                    Submit Pre-Qualification
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
