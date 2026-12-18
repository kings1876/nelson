import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LANDING_PAGES, getLanding, landingPath } from '../../data/landing';
import { SITE_URL } from '../../data/contact';
import { LandingView } from '../../views/LandingView';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return LANDING_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const page = getLanding(slug);
  if (!page) return {};
  return {
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    keywords: [page.primaryKeyword, ...page.keywords],
    alternates: { canonical: landingPath(page.slug) },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: landingPath(page.slug),
      type: 'website',
    },
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const page = getLanding(slug);
  if (!page) notFound();

  const url = `${SITE_URL}${landingPath(page.slug)}`;
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Inventory', item: `${SITE_URL}/inventory` },
        { '@type': 'ListItem', position: 3, name: page.h1, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: page.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];

  return (
    <>
      {jsonLd.map((block, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }} />
      ))}
      <LandingView page={page} />
    </>
  );
}
