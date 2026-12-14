'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { ContainerProduct, QuoteItem } from '../types/container';

interface QuoteContextType {
  quoteItems: QuoteItem[];
  addToQuote: (container: Pick<ContainerProduct, 'id' | 'title' | 'priceRange'>, qty?: number) => void;
  updateQuantity: (containerId: string, qty: number) => void;
  removeFromQuote: (containerId: string) => void;
  clearQuote: () => void;
  totalUnits: number;
  isQuoteModalOpen: boolean;
  openQuoteModal: (preselectedTitle?: string) => void;
  closeQuoteModal: () => void;
  preselectedContainer: string;
  lastAddedNotice: string | null;
}

const QuoteContext = createContext<QuoteContextType | undefined>(undefined);

const STORAGE_KEY = 'uscs_quote_cart_v1';

export const QuoteProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as QuoteItem[]) : [];
    } catch {
      return [];
    }
  });

  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [preselectedContainer, setPreselectedContainer] = useState('');
  const [lastAddedNotice, setLastAddedNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(quoteItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [quoteItems]);

  const addToQuote = (container: Pick<ContainerProduct, 'id' | 'title' | 'priceRange'>, qty = 1) => {
    setQuoteItems((prev) => {
      const existing = prev.find((item) => item.containerId === container.id);
      if (existing) {
        return prev.map((item) =>
          item.containerId === container.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [
        ...prev,
        {
          containerId: container.id,
          title: container.title,
          priceRange: container.priceRange,
          quantity: qty,
        },
      ];
    });
    setLastAddedNotice(container.title);
    window.setTimeout(() => {
      setLastAddedNotice((curr) => (curr === container.title ? null : curr));
    }, 3200);
  };

  const updateQuantity = (containerId: string, qty: number) => {
    if (qty <= 0) {
      removeFromQuote(containerId);
      return;
    }
    setQuoteItems((prev) =>
      prev.map((item) =>
        item.containerId === containerId ? { ...item, quantity: qty } : item
      )
    );
  };

  const removeFromQuote = (containerId: string) => {
    setQuoteItems((prev) => prev.filter((item) => item.containerId !== containerId));
  };

  const clearQuote = () => {
    setQuoteItems([]);
  };

  const openQuoteModal = (preselectedTitle?: string) => {
    if (preselectedTitle) {
      setPreselectedContainer(preselectedTitle);
    }
    setIsQuoteModalOpen(true);
  };

  const closeQuoteModal = () => {
    setIsQuoteModalOpen(false);
  };

  const totalUnits = quoteItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <QuoteContext.Provider
      value={{
        quoteItems,
        addToQuote,
        updateQuantity,
        removeFromQuote,
        clearQuote,
        totalUnits,
        isQuoteModalOpen,
        openQuoteModal,
        closeQuoteModal,
        preselectedContainer,
        lastAddedNotice,
      }}
    >
      {children}
    </QuoteContext.Provider>
  );
};

export function useQuote(): QuoteContextType {
  const ctx = useContext(QuoteContext);
  if (!ctx) {
    throw new Error('useQuote must be used within a QuoteProvider');
  }
  return ctx;
}
