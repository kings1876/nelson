import React from 'react';
import { Clock, Mail, Phone } from 'lucide-react';
import { EMAIL_ADDRESS, EMAIL_MAILTO, HOURS_DISPLAY, PHONE_DISPLAY, PHONE_TEL } from '../data/contact';

export const TopBar: React.FC = () => (
  <div className="bg-[#0A2342] text-slate-200 text-xs">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-9 py-1.5 flex items-center justify-between gap-x-6 gap-y-1 flex-wrap">
      <p className="hidden sm:flex items-center gap-1.5">
        <Clock className="w-3.5 h-3.5 text-[#ED8936] shrink-0" aria-hidden="true" />
        <span>{HOURS_DISPLAY}</span>
      </p>
      <div className="flex items-center gap-x-5 gap-y-1 flex-wrap ml-auto">
        <a
          href={EMAIL_MAILTO}
          className="hidden md:inline-flex items-center gap-1.5 hover:text-white transition-colors"
        >
          <Mail className="w-3.5 h-3.5 text-[#ED8936] shrink-0" aria-hidden="true" />
          <span>{EMAIL_ADDRESS}</span>
        </a>
        <a
          href={PHONE_TEL}
          className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#ED8936] transition-colors font-mono-tabular"
        >
          <Phone className="w-3.5 h-3.5 text-[#ED8936] shrink-0" aria-hidden="true" />
          <span>{PHONE_DISPLAY}</span>
        </a>
      </div>
    </div>
  </div>
);
