export interface ShopCategory {
  href: string;
  label: string;
  caption: string;
}

// Single list behind the Inventory dropdown (desktop and mobile).
export const SHOP_CATEGORIES: ShopCategory[] = [
  { href: '/inventory', label: 'Used shipping containers', caption: 'Full inventory, filter by size and grade' },
  { href: '/20ft-shipping-containers-for-sale', label: '20ft shipping containers', caption: 'New one-trip and used' },
  { href: '/40ft-shipping-containers-for-sale', label: '40ft shipping containers', caption: 'Standard and high cube' },
  { href: '/refrigerated-shipping-containers-for-sale', label: 'Refrigerated containers', caption: 'Reefers and cold storage' },
  { href: '/shipping-container-offices-for-sale', label: 'Container offices', caption: 'Site, split-use and mobile offices' },
  { href: '/shipping-container-homes-for-sale', label: 'Container homes', caption: '20ft, 40ft and multi-unit' },
  { href: '/inventory#container-builds', label: 'Commercial units', caption: 'Bars, restrooms, storefronts and more' },
  { href: '/inventory#reefer-parts', label: 'Reefer parts', caption: 'Compressors, controllers, sensors' },
  { href: '/shipping-container-prices', label: 'Sizes and prices', caption: 'Estimated yard prices' },
];
