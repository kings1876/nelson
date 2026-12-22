'use client';

import React from 'react';
import { useQuote } from '../context/QuoteContext';

export const QuoteButton: React.FC<{ children: React.ReactNode; className?: string; unit?: string }> = ({ children, className, unit }) => {
  const { openQuoteModal } = useQuote();
  return (
    <button type="button" onClick={() => openQuoteModal(unit)} className={className}>
      {children}
    </button>
  );
};
