'use client';

import dynamic from 'next/dynamic';
import { useQuote } from '../context/QuoteContext';

const QuoteModal = dynamic(() => import('./QuoteModal').then((m) => m.QuoteModal), { ssr: false });

// The modal is closed on first paint, so its code is fetched only after the first open request.
export function LazyQuoteModal() {
  const { isQuoteModalOpen } = useQuote();
  return isQuoteModalOpen ? <QuoteModal /> : null;
}
