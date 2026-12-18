import type { Metadata } from 'next';
import { ServicesPage } from '../../views/ServicesPage';

export const metadata: Metadata = {
  title: { absolute: 'Modified Shipping Containers for Sale & Delivery Services' },
  description:
    'Modified shipping containers for sale: office, storage shed, pop-up retail and climate-controlled conversions, plus nationwide delivery and flexible financing.',
  keywords: ['modified shipping containers for sale', 'custom shipping container office', 'shipping container modifications', 'container delivery services'],
  alternates: { canonical: '/services' },
};

export default function Page() {
  return <ServicesPage />;
}
