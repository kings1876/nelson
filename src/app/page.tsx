import type { Metadata } from 'next';
import { HomePage } from '../views/HomePage';

export const metadata: Metadata = {
  title: { absolute: 'Shipping Container for Sale | New & Used Units Nationwide' },
  description:
    'Buy a new or used shipping container for sale: 20ft and 40ft units, offices and container homes, delivered from 5 US depots. Find one near you and get a quote.',
  keywords: [
    'shipping container for sale',
    'used shipping containers for sale',
    'shipping container for sale near me',
    'shipping containers for sale used',
    'modified shipping containers for sale',
  ],
  alternates: { canonical: '/' },
};

export default function Page() {
  return <HomePage />;
}
