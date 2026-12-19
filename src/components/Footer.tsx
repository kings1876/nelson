'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { FACEBOOK_URL, X_URL, PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from '../data/contact';
import { useQuote } from '../context/QuoteContext';

export const Footer: React.FC = () => {
  const { openQuoteModal } = useQuote();

  return (
    <footer className="bg-[#0A2342] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div>
            <Link href="/" className="inline-block bg-white rounded-md px-3 py-2 mb-4">
              <Image
                src="/logo.webp"
                alt="US Container Solutions"
                width={900}
                height={307}
                sizes="164px"
                className="h-14 w-auto"
              />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed mb-5 max-w-xs">
              Direct national supplier of new, used, and custom-modified ISO shipping containers from five major US port depots.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={X_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="X (Twitter)"
                className="w-9 h-9 rounded-md border border-white/15 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#ED8936] transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-md border border-white/15 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#ED8936] transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Shop Containers */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Shop Containers</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/inventory" className="hover:text-white transition-colors">
                  Used shipping containers
                </Link>
              </li>
              <li>
                <Link href="/20ft-shipping-containers-for-sale" className="hover:text-white transition-colors">
                  20ft shipping containers
                </Link>
              </li>
              <li>
                <Link href="/40ft-shipping-containers-for-sale" className="hover:text-white transition-colors">
                  40ft shipping containers
                </Link>
              </li>
              <li>
                <Link href="/refrigerated-shipping-containers-for-sale" className="hover:text-white transition-colors">
                  Refrigerated containers
                </Link>
              </li>
              <li>
                <Link href="/shipping-container-offices-for-sale" className="hover:text-white transition-colors">
                  Container offices
                </Link>
              </li>
              <li>
                <Link href="/shipping-container-homes-for-sale" className="hover:text-white transition-colors">
                  Container homes
                </Link>
              </li>
              <li>
                <Link href="/inventory#container-builds" className="hover:text-white transition-colors">
                  Commercial units
                </Link>
              </li>
              <li>
                <Link href="/inventory#reefer-parts" className="hover:text-white transition-colors">
                  Reefer parts
                </Link>
              </li>
              <li>
                <Link href="/shipping-container-prices" className="hover:text-white transition-colors">
                  Sizes and prices
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors font-semibold">
                  Buying guides &amp; blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Container Depots */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">US Port Depots</h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/shipping-containers-for-sale-los-angeles" className="hover:text-white transition-colors">
                  Containers for sale in Los Angeles, CA
                </Link>
              </li>
              <li>
                <Link href="/shipping-containers-for-sale-houston" className="hover:text-white transition-colors">
                  Containers for sale in Houston, TX
                </Link>
              </li>
              <li>
                <Link href="/shipping-containers-for-sale-newark-new-york" className="hover:text-white transition-colors">
                  Containers for sale in Newark, NJ
                </Link>
              </li>
              <li>
                <Link href="/shipping-containers-for-sale-chicago" className="hover:text-white transition-colors">
                  Containers for sale in Chicago, IL
                </Link>
              </li>
              <li>Seattle / Tacoma Port, WA</li>
              <li>
                <Link href="/shipping-containers-for-sale-near-me" className="hover:text-white transition-colors font-semibold">
                  Shipping containers near me
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Sales &amp; Dispatch</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
                <a href={PHONE_TEL} className="hover:text-white transition-colors font-mono-tabular">
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Chat on WhatsApp
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
                <a href="mailto:contact@uscontainersolutions.com" className="hover:text-white transition-colors">
                  contact@uscontainersolutions.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
                <span>4820 Port Industrial Pkwy, Suite 300, Houston, TX 77012</span>
              </li>
            </ul>
            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="mt-5 px-4 py-2 text-xs font-semibold bg-[#ED8936] text-[#0A2342] rounded-md hover:bg-[#dd7824] transition-colors cursor-pointer"
            >
              Request Instant Quote
            </button>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} US Container Solutions LLC. All rights reserved.</p>
          <p>ISO 9001:2015 Certified · CSC Safety Plated · Nationwide Tilt-Bed Delivery</p>
        </div>
      </div>
    </footer>
  );
};
