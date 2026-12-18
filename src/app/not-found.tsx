import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: { absolute: 'Page Not Found | US Container Solutions' },
  robots: { index: false, follow: true },
};

const LINKS: Array<[string, string]> = [
  ['/inventory', 'Used & new shipping containers for sale'],
  ['/20ft-shipping-containers-for-sale', '20ft shipping containers for sale'],
  ['/40ft-shipping-containers-for-sale', '40 foot shipping containers for sale'],
  ['/shipping-container-prices', 'Shipping container sizes and prices'],
  ['/shipping-containers-for-sale-near-me', 'Shipping containers for sale near me'],
  ['/contact', 'Request a shipping container quote'],
];

export default function NotFound() {
  return (
    <section className="py-16 sm:py-24 bg-[#F8FAFC]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-xs font-semibold text-[#B45309] uppercase tracking-wider mb-2">Error 404</p>
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-[#0A2342]">Page not found</h1>
        <p className="mt-3 text-[#4A5568]">The page you are looking for does not exist or has moved. These pages may help:</p>
        <ul className="mt-6 grid gap-3 text-left">
          {LINKS.map(([href, label]) => (
            <li key={href}>
              <Link href={href} className="block px-4 py-3 bg-white border border-slate-200 rounded-md font-semibold text-[#0A2342] hover:border-[#0A2342]">
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <Link href="/" className="font-semibold text-[#0A2342] underline">
            Back to the home page
          </Link>
        </p>
      </div>
    </section>
  );
}
