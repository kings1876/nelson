import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Your Order | US Container Solutions',
  robots: { index: false, follow: false },
};

export default function OrderLayout({ children }: { children: React.ReactNode }) {
  return <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 sm:py-16">{children}</div>;
}
