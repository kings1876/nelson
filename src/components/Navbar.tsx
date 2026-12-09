import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useQuote } from '../context/QuoteContext';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/inventory', label: 'Inventory' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openQuoteModal, totalUnits, lastAddedNotice } = useQuote();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 text-[#0A2342] font-display font-bold text-lg tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ED8936]"
        >
          <svg
            className="w-6 h-5 text-[#ED8936] shrink-0"
            viewBox="0 0 28 22"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect x="1.5" y="1.5" width="25" height="19" rx="1.5" stroke="#0A2342" strokeWidth="2.2" />
            <line x1="7.5" y1="5" x2="7.5" y2="17" stroke="#ED8936" strokeWidth="2.2" />
            <line x1="14" y1="5" x2="14" y2="17" stroke="#ED8936" strokeWidth="2.2" />
            <line x1="20.5" y1="5" x2="20.5" y2="17" stroke="#ED8936" strokeWidth="2.2" />
          </svg>
          <span>US Container Solutions</span>
        </Link>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A5568]"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ED8936] ${
                  isActive
                    ? 'text-[#0A2342] border-[#ED8936] font-semibold'
                    : 'border-transparent hover:text-[#0A2342] hover:border-slate-300'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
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
          className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-1"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-3 rounded-md text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-[#0A2342] text-white'
                    : 'text-[#4A5568] hover:bg-slate-100 hover:text-[#0A2342]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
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
              className="text-[#ED8936] font-semibold hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Review Quote ({totalUnits})
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
