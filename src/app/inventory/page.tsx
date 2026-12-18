import type { Metadata } from 'next';
import { InventoryPage } from '../../views/InventoryPage';
import { social } from '../../lib/seo';

const TITLE = 'Used Shipping Containers for Sale | 20ft & 40ft Inventory';
const DESCRIPTION =
  'Browse used and new shipping containers for sale: 20ft, 40ft, high cube and refrigerated, plus offices and homes. Filter by size and condition. Get a quote.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: [
    'used shipping containers for sale',
    'shipping containers for sale used',
    'used shipping containers for sale near me',
    'used ship containers for sale',
  ],
  alternates: { canonical: '/inventory' },
  ...social('/inventory', TITLE, DESCRIPTION),
};

export default function Page() {
  return <InventoryPage />;
}
