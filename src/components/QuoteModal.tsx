'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import { CONTAINERS } from '../data/containers';
import { useQuote } from '../context/QuoteContext';
import { PHONE_DISPLAY } from '../data/contact';
import { makeOrderNumber } from '../lib/ids';
import { submitForm } from '../lib/submitForm';

export const QuoteModal: React.FC = () => {
  const {
    isQuoteModalOpen,
    closeQuoteModal,
    quoteItems,
    updateQuantity,
    removeFromQuote,
    clearQuote,
    preselectedContainer,
  } = useQuote();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [selectedType, setSelectedType] = useState(CONTAINERS[0].title);
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (preselectedContainer) {
      setSelectedType(preselectedContainer);
    }
  }, [preselectedContainer]);

  // Escape closes the dialog, matching the close button.
  useEffect(() => {
    if (!isQuoteModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSubmittedRef(null);
        setError('');
        closeQuoteModal();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isQuoteModalOpen, closeQuoteModal]);

  if (!isQuoteModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit US phone number.');
      return;
    }
    if (!/^\d{5}$/.test(zipCode.trim())) {
      setError('Please enter a valid 5-digit delivery zip code.');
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
      zipCode: zipCode.trim(),
      items:
        quoteItems.length > 0
          ? quoteItems.map((i) => ({ name: i.title, quantity: i.quantity, priceRange: i.priceRange }))
          : [{ name: selectedType, quantity: 1 }],
    });
    setSubmitting(false);
    if (!result.ok) {
      setError(`We couldn't send your request just now. Please call ${PHONE_DISPLAY} or message us on WhatsApp.`);
      return;
    }
    setSubmittedRef(refId);
    clearQuote();
  };

  const handleResetAndClose = () => {
    setSubmittedRef(null);
    setError('');
    closeQuoteModal();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A2342]/70 backdrop-blur-xs"
    >
      <div className="bg-white w-full max-w-xl rounded-lg shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 bg-[#0A2342] text-white">
          <h2 id="quote-modal-title" className="font-display font-bold text-lg">
            Request Container Quote
          </h2>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close quote modal"
            className="p-1.5 rounded-md text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {submittedRef ? (
            <div className="text-center py-6 space-y-4">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="font-display font-bold text-xl text-[#0A2342]">
                Quote Request Received
              </h3>
              <p className="text-sm text-[#4A5568] max-w-md mx-auto leading-relaxed">
                Reference <span className="font-mono-tabular font-semibold text-[#0A2342]">{submittedRef}</span> has been assigned to our regional dispatch desk for zip code <span className="font-mono-tabular font-semibold">{zipCode}</span>. Expect an itemized landed quote within 2 business hours.
              </p>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-6 py-2.5 bg-[#0A2342] text-white text-sm font-semibold rounded-md hover:bg-[#133560] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {quoteItems.length > 0 && (
                <div className="bg-slate-50 border border-slate-200 rounded-md p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-[#0A2342]">
                      Selected Units ({quoteItems.reduce((s, i) => s + i.quantity, 0)})
                    </span>
                    <button
                      type="button"
                      onClick={clearQuote}
                      className="text-xs text-[#4A5568] hover:text-red-600 cursor-pointer"
                    >
                      Clear All
                    </button>
                  </div>
                  <ul className="space-y-2.5">
                    {quoteItems.map((item) => (
                      <li
                        key={item.containerId}
                        className="flex items-center justify-between gap-3 text-sm bg-white border border-slate-200 rounded px-3 py-2"
                      >
                        <div className="min-w-0">
                          <p className="font-medium text-[#0A2342] truncate">{item.title}</p>
                          <p className="text-xs text-[#4A5568] font-mono-tabular">{item.priceRange}</p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${item.title}`}
                            onClick={() => updateQuantity(item.containerId, item.quantity - 1)}
                            className="w-7 h-7 flex items-center justify-center rounded border border-slate-200 hover:bg-slate-100 cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-6 text-center text-xs font-mono-tabular font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${item.title}`}
                            onClick={() => updateQuantity(item.containerId, item.quantity + 1)}
                            className="w-7 h-7 flex items-center justify-center rounded border border-slate-200 hover:bg-slate-100 cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            aria-label={`Remove ${item.title}`}
                            onClick={() => removeFromQuote(item.containerId)}
                            className="w-7 h-7 flex items-center justify-center rounded text-slate-400 hover:text-red-600 cursor-pointer ml-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {error && (
                  <div role="alert" className="p-3 rounded-md bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="qm-name" className="block text-xs font-semibold text-[#0A2342] mb-1">
                      Full Name *
                    </label>
                    <input
                      id="qm-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jordan Miller"
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0A2342]"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="qm-email" className="block text-xs font-semibold text-[#0A2342] mb-1">
                      Work or Personal Email *
                    </label>
                    <input
                      id="qm-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jordan@company.com"
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0A2342]"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="qm-phone" className="block text-xs font-semibold text-[#0A2342] mb-1">
                      Phone Number *
                    </label>
                    <input
                      id="qm-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(713) 555-0148"
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:border-[#0A2342]"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="qm-zip" className="block text-xs font-semibold text-[#0A2342] mb-1">
                      Delivery Zip Code *
                    </label>
                    <input
                      id="qm-zip"
                      type="text"
                      maxLength={5}
                      value={zipCode}
                      onChange={(e) => setZipCode(e.target.value)}
                      placeholder="77012"
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md font-mono-tabular focus:outline-none focus:border-[#0A2342]"
                      required
                    />
                  </div>
                </div>

                {quoteItems.length === 0 && (
                  <div>
                    <label htmlFor="qm-type" className="block text-xs font-semibold text-[#0A2342] mb-1">
                      Container Model
                    </label>
                    <select
                      id="qm-type"
                      value={selectedType}
                      onChange={(e) => setSelectedType(e.target.value)}
                      className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md bg-white focus:outline-none focus:border-[#0A2342]"
                    >
                      {CONTAINERS.map((c) => (
                        <option key={c.id} value={c.title}>
                          {c.title} ({c.priceRange})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                  <Link
                    href="/contact"
                    onClick={closeQuoteModal}
                    className="text-xs font-semibold text-[#4A5568] hover:text-[#0A2342] underline"
                  >
                    Need custom specs or multiple dates? Open full quote form
                  </Link>
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-2.5 bg-[#ED8936] hover:bg-[#dd7824] text-[#0A2342] text-sm font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Submit Quote Request
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
