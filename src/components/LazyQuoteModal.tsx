'use client';

import { useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useQuote } from '../context/QuoteContext';

const loadModal = () => import('./QuoteModal').then((m) => m.QuoteModal);
const QuoteModal = dynamic(loadModal, { ssr: false });

// The modal is closed on first paint, so its code stays out of the critical path. It is fetched
// when the browser is idle after load, so the first click still opens it instantly.
export function LazyQuoteModal() {
  const { isQuoteModalOpen } = useQuote();

  useEffect(() => {
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    if (idle) idle(() => void loadModal(), { timeout: 4000 });
    else window.setTimeout(() => void loadModal(), 2500);
  }, []);

  return isQuoteModalOpen ? <QuoteModal /> : null;
}
