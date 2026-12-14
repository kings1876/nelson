import type { Metadata } from 'next';
import { AboutPage } from '../../views/AboutPage';

export const metadata: Metadata = {
  title: "About US Container Solutions | 50,000+ Containers Delivered Since 2010",
  description: "Founded in 2010, US Container Solutions has delivered over 50,000 new, used, and custom-modified shipping containers across the US. Read verified Trustpilot reviews.",
  keywords: "about US Container Solutions, shipping container supplier reviews, Trustpilot shipping containers",
  alternates: { canonical: '/about' },
};

export default function Page() {
  return <AboutPage />;
}
