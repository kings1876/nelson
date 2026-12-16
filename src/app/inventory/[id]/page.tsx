import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CATALOG, getCatalogItem, getRelated, productPath } from '../../../data/catalog';
import { ProductView } from '../../../views/ProductView';

interface PageProps {
  params: Promise<{ id: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return CATALOG.map((i) => ({ id: i.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const item = getCatalogItem(id);
  if (!item) return {};
  const title = `${item.title} | US Container Solutions`;
  const description = `${item.description} ${item.priceLabel}.`.slice(0, 300);
  return {
    title,
    description,
    alternates: { canonical: productPath(item.id) },
    openGraph: { title, description, images: [item.image], url: productPath(item.id) },
  };
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  const item = getCatalogItem(id);
  if (!item) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: item.title,
    description: item.description,
    image: `https://uscontainersolutions.com${item.image}`,
    url: `https://uscontainersolutions.com${productPath(item.id)}`,
    brand: { '@type': 'Brand', name: 'US Container Solutions' },
    ...(item.priceValue !== null && {
      offers: {
        '@type': 'Offer',
        priceCurrency: 'USD',
        price: item.priceValue,
        availability: 'https://schema.org/InStock',
        url: `https://uscontainersolutions.com${productPath(item.id)}`,
      },
    }),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductView item={item} related={getRelated(item)} />
    </>
  );
}
