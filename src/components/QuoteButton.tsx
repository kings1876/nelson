'use client';

import React from 'react';
import { useQuote } from '../context/QuoteContext';

export const QuoteButton: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => {
  const { openQuoteModal } = useQuote();
  return (
    <button type="button" onClick={() => openQuoteModal()} className={className}>
      {children}
    </button>
  );
};
