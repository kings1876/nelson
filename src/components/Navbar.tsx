'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useQuote } from '../context/QuoteContext';
import { SHOP_CATEGORIES } from '../data/nav';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/inventory', label: 'Inventory', dropdown: true },
  { to: '/services', label: 'Services' },
  { to: '/blog', label: 'Blog' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileShopOpen, setMobileShopOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const closeTimer = useRef<number | undefined>(undefined);
  const pathname = usePathname();
  const isActive = (to: string) => (to === '/' ? pathname === '/' : pathname.startsWith(to));
  const { openQuoteModal, totalUnits, lastAddedNotice } = useQuote();

  const openShop = () => {
    window.clearTimeout(closeTimer.current);
    setShopOpen(true);
  };
  // Short delay so the pointer can cross the gap between the link and the panel.
  const closeShopSoon = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setShopOpen(false), 140);
  };

  // Close menus when the page changes.
  useEffect(() => {
    setShopOpen(false);
    setMobileOpen(false);
    setMobileShopOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!shopOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShopOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [shopOpen]);

  const linkClass = (to: string) =>
    `py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ED8936] ${
      isActive(to)
        ? 'text-[#0A2342] border-[#ED8936] font-semibold'
        : 'border-transparent hover:text-[#0A2342] hover:border-slate-300'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ED8936]"
        >
          <Image
            src="/logo.webp"
            alt="US Container Solutions - Shipping Containers, Nationwide Delivery"
            width={900}
            height={307}
            priority
            sizes="164px"
            className="h-14 w-auto"
          />
        </Link>

        {/* Zone 2: concise single-line text navigation links; Inventory opens the shop categories */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A5568]"
        >
          {NAV_ITEMS.map((item) =>
            item.dropdown ? (
              <div
                key={item.to}
                className="relative flex items-center"
                onMouseEnter={openShop}
                onMouseLeave={closeShopSoon}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setShopOpen(false);
                }}
              >
                <Link href={item.to} className={linkClass(item.to)}>
                  {item.label}
                </Link>
                <button
                  type="button"
                  onClick={() => setShopOpen((v) => !v)}
                  aria-expanded={shopOpen}
                  aria-controls="shop-categories-menu"
                  aria-label="Show shop container categories"
                  className="ml-1 p-1 rounded text-[#4A5568] hover:text-[#0A2342] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#ED8936]"
                >
                  <ChevronDown className={`w-4 h-4 transition-transform ${shopOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                </button>

                {shopOpen && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50">
                    <ul
                      id="shop-categories-menu"
                      aria-label="Shop container categories"
                      className="w-80 bg-white rounded-lg border border-slate-200 shadow-xl py-2"
                    >
                      {SHOP_CATEGORIES.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            onClick={() => setShopOpen(false)}
                            className="block px-4 py-2.5 hover:bg-slate-50 focus-visible:bg-slate-50 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#ED8936]"
                          >
                            <span className="block text-sm font-semibold text-[#0A2342]">{c.label}</span>
                            <span className="block text-xs font-normal text-[#4A5568]">{c.caption}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <Link key={item.to} href={item.to} className={linkClass(item.to)}>
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => openQuoteModal()}
            className="px-4 py-2 min-h-[40px] text-sm font-semibold text-[#0A2342] bg-[#ED8936] hover:bg-[#dd7824] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A2342]"
          >
            {totalUnits > 0 ? `Get Quote (${totalUnits})` : 'Get Quote'}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center min-h-[44px] min-w-[44px] text-[#0A2342] hover:bg-slate-100 rounded-md transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-1 max-h-[calc(100vh-4rem)] overflow-y-auto"
        >
          {NAV_ITEMS.map((item) => {
            const rowClass = `block px-3 py-3 rounded-md text-base font-medium transition-colors ${
              isActive(item.to) ? 'bg-[#0A2342] text-white' : 'text-[#4A5568] hover:bg-slate-100 hover:text-[#0A2342]'
            }`;
            if (!item.dropdown) {
              return (
                <Link key={item.to} href={item.to} onClick={() => setMobileOpen(false)} className={rowClass}>
                  {item.label}
                </Link>
              );
            }
            return (
              <div key={item.to}>
                <div className="flex items-stretch gap-1">
                  <Link href={item.to} onClick={() => setMobileOpen(false)} className={`${rowClass} flex-1`}>
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileShopOpen((v) => !v)}
                    aria-expanded={mobileShopOpen}
                    aria-controls="mobile-shop-categories"
                    aria-label="Show shop container categories"
                    className="px-3 rounded-md text-[#0A2342] hover:bg-slate-100 cursor-pointer"
                  >
                    <ChevronDown className={`w-5 h-5 transition-transform ${mobileShopOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                  </button>
                </div>
                {mobileShopOpen && (
                  <ul id="mobile-shop-categories" aria-label="Shop container categories" className="mt-1 ml-3 pl-3 border-l-2 border-slate-200 space-y-0.5">
                    {SHOP_CATEGORIES.map((c) => (
                      <li key={c.href}>
                        <Link
                          href={c.href}
                          onClick={() => setMobileOpen(false)}
                          className="block px-3 py-2.5 rounded-md text-sm font-medium text-[#4A5568] hover:bg-slate-100 hover:text-[#0A2342]"
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>
      )}

      {/* Subtle inline confirmation bar when adding container to quote */}
      {lastAddedNotice && (
        <div
          role="status"
          aria-live="polite"
          className="bg-[#0A2342] text-white text-xs sm:text-sm py-2 px-4 border-t border-white/10"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <span className="truncate">
              Added <strong>{lastAddedNotice}</strong> to your quote request.
            </span>
            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="text-[#B45309] font-semibold hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Review Quote ({totalUnits})
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
