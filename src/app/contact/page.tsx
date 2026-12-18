import type { Metadata } from 'next';
import { ContactPage } from '../../views/ContactPage';

export const metadata: Metadata = {
  title: { absolute: 'Shipping Container Price Quote | US Container Solutions' },
  description:
    'Request a shipping container price quote with delivery included. Send your zip code and the units you need for a landed price from the nearest depot.',
  keywords: ['shipping container price quote', 'buy shipping container near me', 'shipping container delivery pricing'],
  alternates: { canonical: '/contact' },
};

export default function Page() {
  return <ContactPage />;
}
