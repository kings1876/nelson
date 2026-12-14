import type { Metadata } from 'next';
import { InventoryPage } from '../../views/InventoryPage';

export const metadata: Metadata = {
  title: "Used & New Shipping Containers USA | US Container Solutions Inventory",
  description: "Browse filterable inventory of 20ft and 40ft new, used, and one-trip shipping containers including dry vans, refrigerated reefers, and open-top units.",
  keywords: "used shipping containers USA, 40ft high cube dry van, 20ft one-trip container, refrigerated shipping container",
  alternates: { canonical: '/inventory' },
};

export default function Page() {
  return <InventoryPage />;
}
