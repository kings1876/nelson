import type { Metadata } from 'next';
import { ServicesPage } from '../../views/ServicesPage';
import { social } from '../../lib/seo';

const TITLE = 'Modified Shipping Containers for Sale & Delivery Services';
const DESCRIPTION =
  'Modified shipping containers for sale: office, storage shed, pop-up retail and climate-controlled conversions, plus nationwide delivery and flexible financing.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ['modified shipping containers for sale', 'custom shipping container office', 'shipping container modifications', 'container delivery services'],
  alternates: { canonical: '/services' },
  ...social('/services', TITLE, DESCRIPTION),
};

export default function Page() {
  return <ServicesPage />;
}
