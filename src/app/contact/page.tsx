import type { Metadata } from 'next';
import { ContactPage } from '../../views/ContactPage';

export const metadata: Metadata = {
  title: "Request a Shipping Container Quote | Contact US Container Solutions",
  description: "Get a fast itemized shipping container quote with site delivery pricing. Reach our Houston headquarters and regional port dispatch teams.",
  keywords: "shipping container quote, buy shipping container near me, container delivery pricing",
  alternates: { canonical: '/contact' },
};

export default function Page() {
  return <ContactPage />;
}
