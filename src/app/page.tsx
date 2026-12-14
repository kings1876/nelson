import type { Metadata } from 'next';
import { HomePage } from '../views/HomePage';

export const metadata: Metadata = {
  title: 'US Container Solutions | New & Used Shipping Containers Nationwide',
  description:
    'Premium new, used, and custom-modified ISO shipping containers delivered nationwide from LA, Houston, New York, Chicago, and Seattle depots.',
  keywords: 'shipping containers USA, buy shipping containers, 20ft container, 40ft high cube, custom container office',
  alternates: { canonical: '/' },
};

export default function Page() {
  return <HomePage />;
}
