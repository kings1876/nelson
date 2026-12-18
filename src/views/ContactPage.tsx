'use client';

import React, { useMemo, useState } from 'react';
import { CheckCircle2, ChevronDown, Clock, Facebook, Mail, MapPin, MessageCircle, Phone, Truck } from 'lucide-react';
import { FACEBOOK_URL, X_URL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from '../data/contact';
import { CONTAINERS, FAQS } from '../data/containers';
import { useQuote } from '../context/QuoteContext';
import { makeOrderNumber } from '../lib/ids';
import { submitForm } from '../lib/submitForm';

function estimateNearestHub(zip: string): string {
  if (!/^\d{5}$/.test(zip)) return '';
  const firstDigit = zip[0];
  const prefix2 = parseInt(zip.slice(0, 2), 10);
  if (prefix2 >= 97 && prefix2 <= 99) return 'Seattle / Tacoma Port Terminal (2–4 business days)';
  if (firstDigit === '8' || firstDigit === '9') return 'LA / Long Beach Intermodal Yard (1–3 business days)';
  if (firstDigit === '7' || firstDigit === '3') return 'Houston Bayport Terminal (1–3 business days)';
  if (firstDigit === '4' || firstDigit === '5' || firstDigit === '6') return 'Chicago Intermodal Rail Yard (2–4 business days)';
  return 'Port Newark / New York Terminal (1–3 business days)';
}

export const ContactPage: React.FC = () => {
  const { quoteItems, clearQuote } = useQuote();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [containerType, setContainerType] = useState(
    quoteItems.length > 0 ? quoteItems[0].title : CONTAINERS[0].title
  );
  const [quantity, setQuantity] = useState(
    quoteItems.length > 0 ? String(quoteItems.reduce((s, i) => s + i.quantity, 0)) : '1'
  );
  const [deliveryDate, setDeliveryDate] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  const nearestHub = useMemo(() => estimateNearestHub(zipCode.trim()), [zipCode]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!name.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setFormError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!/^\d{5}$/.test(zipCode.trim())) {
      setFormError('Please enter a valid 5-digit US delivery zip code.');
      return;
    }

    const qtyNum = parseInt(quantity, 10);
    if (Number.isNaN(qtyNum) || qtyNum < 1) {
      setFormError('Quantity must be at least 1 unit.');
      return;
    }

    if (submitting) return;
    const refId = makeOrderNumber();
    setSubmitting(true);
    const result = await submitForm({
      formName: 'quote',
      orderNumber: refId,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      company: company.trim(),
      zipCode: zipCode.trim(),
      deliveryDate,
      notes: notes.trim(),
      items:
        quoteItems.length > 0
          ? quoteItems.map((i) => ({ name: i.title, quantity: i.quantity, priceRange: i.priceRange }))
          : [{ name: containerType, quantity: qtyNum }],
    });
    setSubmitting(false);
    if (!result.ok) {
      setFormError(`We couldn't send your request just now. Please call ${PHONE_DISPLAY} or message us on WhatsApp.`);
      return;
    }
    setSubmittedRef(refId);
    if (quoteItems.length > 0) {
      clearQuote();
    }
  };

  return (
    <>

      {/* Page Header */}
      <section className="bg-[#0A2342] text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#ED8936] uppercase tracking-wider mb-2">
            Direct Sales &amp; Freight Dispatch
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-balance">
            Request a Shipping Container Quote
          </h1>
          <p className="text-slate-300 mt-2 max-w-2xl text-sm sm:text-base leading-relaxed">
            Provide your delivery zip code and container requirements below. Our dispatch desk will return a firm, all-in quote including freight from the closest US depot within 2 business hours.
          </p>
        </div>
      </section>

      {/* Two-Column Quote Form & Contact Info */}
      <section className="py-12 sm:py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Quote Form */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 sm:p-8">
              <h2 className="font-display font-bold text-2xl text-[#0A2342] mb-1">
                Container Quote Request Form
              </h2>
              <p className="text-xs text-[#4A5568] mb-6">
                Fields marked with * are required for freight calculation.
              </p>

              {submittedRef ? (
                <div className="py-10 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h3 className="font-display font-bold text-2xl text-[#0A2342]">
                    Quote Request Confirmed
                  </h3>
                  <p className="text-sm text-[#4A5568] max-w-md mx-auto leading-relaxed">
                    Your inquiry reference is{' '}
                    <span className="font-mono-tabular font-bold text-[#0A2342]">{submittedRef}</span>.
                    We have routed your request for <strong>{quantity}× {containerType}</strong> to{' '}
                    <strong>{nearestHub || 'your nearest regional depot'}</strong> and sent confirmation to{' '}
                    <strong>{email}</strong>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setFormError('');
                    }}
                    className="px-6 py-2.5 bg-[#0A2342] text-white text-sm font-semibold rounded-md hover:bg-[#143763] transition-colors cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {quoteItems.length > 0 && (
                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-md">
                      <p className="text-xs font-semibold text-[#0A2342] mb-2">
                        Attached Inventory Selections ({quoteItems.reduce((s, i) => s + i.quantity, 0)} units)
                      </p>
                      <ul className="space-y-1 text-xs text-[#4A5568]">
                        {quoteItems.map((item) => (
                          <li key={item.containerId} className="flex justify-between font-mono-tabular">
                            <span>{item.quantity}× {item.title}</span>
                            <span>{item.priceRange}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {formError && (
                    <div
                      role="alert"
                      className="p-3 bg-red-50 border border-red-200 text-xs text-red-700 font-medium rounded-md"
                    >
                      {formError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="cf-name" className="block text-xs font-semibold text-[#0A2342] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        id="cf-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Mercer"
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0A2342]"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="cf-email" className="block text-xs font-semibold text-[#0A2342] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        id="cf-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@constructionco.com"
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0A2342]"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="cf-phone" className="block text-xs font-semibold text-[#0A2342] mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        id="cf-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="(555) 123-4567"
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0A2342]"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="cf-company" className="block text-xs font-semibold text-[#0A2342] mb-1.5">
                        Company Name
                      </label>
                      <input
                        id="cf-company"
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Optional for residential orders"
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0A2342]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label htmlFor="cf-type" className="block text-xs font-semibold text-[#0A2342] mb-1.5">
                        Container Type *
                      </label>
                      <select
                        id="cf-type"
                        value={containerType}
                        onChange={(e) => setContainerType(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:border-[#0A2342]"
                      >
                        {CONTAINERS.map((c) => (
                          <option key={c.id} value={c.title}>
                            {c.title} ({c.condition})
                          </option>
                        ))}
                        <option value="Custom Pop-Up Retail / Modified Build">
                          Custom Pop-Up Retail / Modified Build
                        </option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="cf-qty" className="block text-xs font-semibold text-[#0A2342] mb-1.5">
                        Quantity *
                      </label>
                      <input
                        id="cf-qty"
                        type="number"
                        min={1}
                        max={200}
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md font-mono-tabular focus:outline-none focus:border-[#0A2342]"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="cf-date" className="block text-xs font-semibold text-[#0A2342] mb-1.5">
                        Desired Delivery Date
                      </label>
                      <input
                        id="cf-date"
                        type="date"
                        value={deliveryDate}
                        onChange={(e) => setDeliveryDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0A2342]"
                      />
                    </div>
                    <div>
                      <label htmlFor="cf-zip" className="block text-xs font-semibold text-[#0A2342] mb-1.5">
                        Delivery Zip Code *
                      </label>
                      <input
                        id="cf-zip"
                        type="text"
                        maxLength={5}
                        value={zipCode}
                        onChange={(e) => setZipCode(e.target.value)}
                        placeholder="e.g. 77012"
                        className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md font-mono-tabular focus:outline-none focus:border-[#0A2342]"
                        required
                      />
                    </div>
                  </div>

                  {nearestHub && (
                    <div className="flex items-center gap-2.5 px-3.5 py-2.5 bg-[#0A2342]/5 border border-[#0A2342]/15 rounded-md text-xs text-[#0A2342]">
                      <Truck className="w-4 h-4 text-[#ED8936] shrink-0" />
                      <span>
                        Estimated Dispatch Hub: <strong>{nearestHub}</strong>
                      </span>
                    </div>
                  )}

                  <div>
                    <label htmlFor="cf-notes" className="block text-xs font-semibold text-[#0A2342] mb-1.5">
                      Site Access or Modification Notes
                    </label>
                    <textarea
                      id="cf-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Specify door orientation (doors to cab or away), roll-up door requests, or site clearance details."
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0A2342]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3 bg-[#ED8936] hover:bg-[#dd7824] text-[#0A2342] font-semibold text-sm rounded-md transition-colors cursor-pointer"
                  >
                    Submit Quote Request
                  </button>
                </form>
              )}
            </div>

            {/* Right Column: Contact Info */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8 space-y-6">
                <div>
                  <p className="text-xs font-semibold text-[#ED8936] uppercase tracking-wider mb-1">
                    National Headquarters
                  </p>
                  <h2 className="font-display font-bold text-xl text-[#0A2342]">
                    Direct Sales &amp; Dispatch Info
                  </h2>
                </div>

                <dl className="space-y-5 text-sm border-t border-slate-200 pt-5">
                  <div className="flex items-start gap-3.5">
                    <Phone className="w-5 h-5 text-[#ED8936] shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs font-semibold text-[#4A5568]">Phone Sales &amp; Dispatch</dt>
                      <dd className="font-mono-tabular font-bold text-base text-[#0A2342] mt-0.5">
                        <a href={PHONE_TEL} className="hover:text-[#ED8936] transition-colors">
                          {PHONE_DISPLAY}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MessageCircle className="w-5 h-5 text-[#ED8936] shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs font-semibold text-[#4A5568]">WhatsApp</dt>
                      <dd className="font-medium text-[#0A2342] mt-0.5">
                        <a
                          href={WHATSAPP_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#ED8936] transition-colors"
                        >
                          Message us on WhatsApp
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Facebook className="w-5 h-5 text-[#ED8936] shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs font-semibold text-[#4A5568]">Facebook</dt>
                      <dd className="font-medium text-[#0A2342] mt-0.5">
                        <a
                          href={FACEBOOK_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#ED8936] transition-colors"
                        >
                          Follow us on Facebook
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <svg className="w-5 h-5 text-[#ED8936] shrink-0 mt-0.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                    <div>
                      <dt className="text-xs font-semibold text-[#4A5568]">X (Twitter)</dt>
                      <dd className="font-medium text-[#0A2342] mt-0.5">
                        <a
                          href={X_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#ED8936] transition-colors"
                        >
                          @TambignuiNajrs
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="w-5 h-5 text-[#ED8936] shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs font-semibold text-[#4A5568]">Quotes &amp; Purchase Orders</dt>
                      <dd className="font-medium text-[#0A2342] mt-0.5">
                        <a
                          href="mailto:contact@uscontainersolutions.com"
                          className="hover:text-[#ED8936] transition-colors"
                        >
                          contact@uscontainersolutions.com
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-[#ED8936] shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs font-semibold text-[#4A5568]">Corporate Yard &amp; Fabrication HQ</dt>
                      <dd className="font-medium text-[#0A2342] mt-0.5 leading-relaxed">
                        4820 Port Industrial Pkwy, Suite 300
                        <br />
                        Houston, TX 77012
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="w-5 h-5 text-[#ED8936] shrink-0 mt-0.5" />
                    <div>
                      <dt className="text-xs font-semibold text-[#4A5568]">Business Hours</dt>
                      <dd className="text-[#0A2342] mt-0.5 space-y-1 font-mono-tabular text-xs">
                        <p>Monday – Friday: 7:00 AM – 7:00 PM CST</p>
                        <p>Saturday: 8:00 AM – 2:00 PM CST</p>
                        <p className="text-[#4A5568]">Sunday: Closed (Online Quotes 24/7)</p>
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="bg-[#0A2342] text-white rounded-lg p-6 space-y-3">
                <h3 className="font-display font-bold text-base">
                  Multi-Unit Fleet or Government Bid?
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Contractors ordering 5+ units or municipal procurement teams can request formal Net-30 vendor packets, W-9 forms, and SAM.gov registration details directly from our Houston desk.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="py-16 sm:py-20 bg-white border-t border-slate-200 scroll-mt-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-xs font-semibold text-[#ED8936] uppercase tracking-wider mb-1">
              Delivery, Grades &amp; Site Prep
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0A2342]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border border-slate-200 rounded-lg bg-white overflow-hidden">
            {FAQS.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <div>
                      <span className="text-[11px] font-semibold text-[#ED8936] uppercase tracking-wider block mb-0.5">
                        {faq.category}
                      </span>
                      <span className="font-display font-semibold text-sm sm:text-base text-[#0A2342]">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#4A5568] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0A2342]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 pt-1 text-sm text-[#4A5568] leading-relaxed bg-slate-50/50">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
