import type { Metadata } from 'next';
import { AboutPage } from '../../views/AboutPage';

export const metadata: Metadata = {
  title: { absolute: "About US Container Solutions | Shipping Container Supplier" },
  description: "Founded in 2010, US Container Solutions supplies new, used and custom-modified shipping containers across the US from five depots. Read verified customer reviews.",
  keywords: "about US Container Solutions, shipping container supplier reviews, Trustpilot shipping containers",
  alternates: { canonical: '/about' },
};

export default function Page() {
  return <AboutPage />;
}
