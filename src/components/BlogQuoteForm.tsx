'use client';

import React, { useState } from 'react';
import { submitForm } from '../lib/submitForm';
import { makeOrderNumber } from '../lib/ids';
import { PHONE_DISPLAY, PHONE_TEL } from '../data/contact';

export const BlogQuoteForm: React.FC<{ unitOptions: string[]; heading: string; intro: string; source: string }> = ({ unitOptions, heading, intro, source }) => {
  const [unit, setUnit] = useState(unitOptions[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [zip, setZip] = useState('');
  const [website, setWebsite] = useState(''); // honeypot
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [ref, setRef] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (name.trim().length < 2) return setError('Please enter your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError('Please enter a valid email address.');
    if (phone.replace(/\D/g, '').length < 10) return setError('Please enter a valid 10-digit US phone number.');
    if (!/^\d{5}$/.test(zip.trim())) return setError('Please enter a valid 5-digit delivery zip code.');
    if (busy) return;
    const orderNumber = makeOrderNumber();
    setBusy(true);
    const result = await submitForm({
      formName: 'quote',
      orderNumber,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      zipCode: zip.trim(),
      website,
      items: [{ name: `${unit} (from blog: ${source})`, quantity: 1 }],
    });
    setBusy(false);
    if (!result.ok) return setError(`We couldn't send your request just now. Please call ${PHONE_DISPLAY} or message us on WhatsApp.`);
    setRef(orderNumber);
  };

  const field = 'w-full px-3 py-2.5 border border-slate-300 rounded-md text-sm bg-white text-[#1B2320] focus:outline-none focus:ring-2 focus:ring-[#ED8936]';

  return (
    <section id="free-quote" className="mt-12 rounded-xl bg-white border-2 border-[#ED8936] p-6 sm:p-8 scroll-mt-24">
      <h2 className="font-display font-bold text-2xl text-[#0A2342] text-balance">{heading}</h2>
      <p className="mt-2 text-sm text-[#4A5568] leading-relaxed">{intro}</p>
      {ref ? (
        <div role="status" className="mt-5 rounded-md bg-green-50 border border-green-200 p-4 text-sm text-green-900">
          Thank you. Your reference is <span className="font-mono-tabular font-semibold">{ref}</span>. Expect an itemized landed quote within 2 business hours. For anything urgent, call{' '}
          <a href={PHONE_TEL} className="font-semibold underline">
            {PHONE_DISPLAY}
          </a>
          .
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-5 grid sm:grid-cols-2 gap-3" noValidate>
          <label className="sm:col-span-2 text-xs font-semibold text-slate-600">
            Unit you want
            <select value={unit} onChange={(e) => setUnit(e.target.value)} className={`${field} mt-1`}>
              {unitOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
          <label className="text-xs font-semibold text-slate-600">
            Full name
            <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={`${field} mt-1`} />
          </label>
          <label className="text-xs font-semibold text-slate-600">
            Email
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" className={`${field} mt-1`} />
          </label>
          <label className="text-xs font-semibold text-slate-600">
            Phone
            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" className={`${field} mt-1`} />
          </label>
          <label className="text-xs font-semibold text-slate-600">
            Delivery zip code
            <input inputMode="numeric" maxLength={5} value={zip} onChange={(e) => setZip(e.target.value)} autoComplete="postal-code" className={`${field} mt-1`} />
          </label>
          <input type="text" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          {error && (
            <p role="alert" className="sm:col-span-2 text-sm text-red-700">
              {error}
            </p>
          )}
          <div className="sm:col-span-2 flex flex-wrap items-center gap-3">
            <button type="submit" disabled={busy} className="px-6 py-3 bg-[#ED8936] hover:bg-[#dd7824] disabled:opacity-60 text-[#0A2342] text-sm font-semibold rounded-md cursor-pointer">
              {busy ? 'Sending…' : 'Get my free quote'}
            </button>
            <span className="text-xs text-slate-500">Free, no obligation. Freight included in your landed price.</span>
          </div>
        </form>
      )}
    </section>
  );
};
