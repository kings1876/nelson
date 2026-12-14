import type { Metadata } from 'next';
import { ServicesPage } from '../../views/ServicesPage';

export const metadata: Metadata = {
  title: "Container Delivery Services & Modifications | US Container Solutions",
  description: "Custom shipping container modifications (mobile offices, storage sheds, pop-up retail, climate control), nationwide US hub logistics, and flexible financing.",
  keywords: "container delivery services, shipping container modifications, container office conversion, refrigerated container modification",
  alternates: { canonical: '/services' },
};

export default function Page() {
  return <ServicesPage />;
}
