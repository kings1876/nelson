import type { Metadata } from 'next';
import { HomePage } from '../views/HomePage';
import { social } from '../lib/seo';

const TITLE = 'Shipping Container for Sale | New & Used Units Nationwide';
const DESCRIPTION =
  'Buy a new or used shipping container for sale: 20ft and 40ft units, offices and container homes, delivered from 5 US depots. Find one near you and get a quote.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'shipping container for sale',
    'used shipping containers for sale',
    'shipping container for sale near me',
    'shipping containers for sale used',
    'modified shipping containers for sale',
  ],
  alternates: { canonical: '/' },
  ...social('/', TITLE, DESCRIPTION),
};

export default function Page() {
  return <HomePage />;
}
