import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CATALOG, getCatalogItem, getRelated, productPath } from '../../../data/catalog';
import { ProductView } from '../../../views/ProductView';
import { social } from '../../../lib/seo';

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
  const title = item.seoTitle;
  const description = item.seoDescription;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: productPath(item.id) },
    ...social(productPath(item.id), title, description, item.image),
  };
}

export default async function Page({ params }: PageProps) {
  const { id } = await params;
  const item = getCatalogItem(id);
  if (!item) notFound();

  const base = 'https://uscontainersolutions.com';
  const url = `${base}${productPath(item.id)}`;
  const condition =
    item.condition === 'Used' ? 'https://schema.org/UsedCondition' : item.condition ? 'https://schema.org/NewCondition' : undefined;
  const offers =
    item.priceLow && item.priceHigh
      ? {
          '@type': 'AggregateOffer',
          priceCurrency: 'USD',
          lowPrice: item.priceLow,
          highPrice: item.priceHigh,
          offerCount: 1,
          availability: 'https://schema.org/InStock',
          url,
          seller: { '@type': 'Organization', name: 'US Container Solutions', url: base },
        }
      : item.priceValue !== null
        ? {
            '@type': 'Offer',
            priceCurrency: 'USD',
            price: item.priceValue,
            availability: 'https://schema.org/InStock',
            url,
            seller: { '@type': 'Organization', name: 'US Container Solutions', url: base },
          }
        : undefined;

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      '@id': `${url}#product`,
      name: item.title,
      sku: item.id,
      description: item.description,
      image: `${base}${item.image}`,
      url,
      category: item.group,
      brand: { '@type': 'Brand', name: 'US Container Solutions' },
      ...(condition && { itemCondition: condition }),
      ...(offers && { offers }),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: base },
        { '@type': 'ListItem', position: 2, name: 'Inventory', item: `${base}/inventory` },
        { '@type': 'ListItem', position: 3, name: item.title, item: url },
      ],
    },
  ];

  return (
    <>
      {jsonLd.map((block, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }} />
      ))}
      <ProductView item={item} related={getRelated(item)} />
    </>
  );
}
