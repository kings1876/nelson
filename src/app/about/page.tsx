import type { Metadata } from 'next';
import { AboutPage } from '../../views/AboutPage';
import { social } from '../../lib/seo';

const TITLE = 'About US Container Solutions | Shipping Container Supplier';
const DESCRIPTION =
  'Founded in 2010, US Container Solutions supplies new, used and custom-modified shipping containers across the US from five depots. Read verified customer reviews.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ['about US Container Solutions', 'shipping container supplier', 'shipping container supplier reviews'],
  alternates: { canonical: '/about' },
  ...social('/about', TITLE, DESCRIPTION),
};

export default function Page() {
  return <AboutPage />;
}
