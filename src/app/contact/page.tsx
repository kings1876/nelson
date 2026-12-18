import type { Metadata } from 'next';
import { ContactPage } from '../../views/ContactPage';
import { social } from '../../lib/seo';

const TITLE = 'Shipping Container Price Quote | US Container Solutions';
const DESCRIPTION =
  'Request a shipping container price quote with delivery included. Send your zip code and the units you need for a landed price from the nearest depot.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ['shipping container price quote', 'buy shipping container near me', 'shipping container delivery pricing'],
  alternates: { canonical: '/contact' },
  ...social('/contact', TITLE, DESCRIPTION),
};

export default function Page() {
  return <ContactPage />;
}
