import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { BLOG_POSTS, blogPath, formatDate, readMinutes } from '../../data/blog';
import { SITE_NAME, SITE_URL } from '../../data/contact';
import { ResilientImage } from '../../components/ResilientImage';
import { social } from '../../lib/seo';

const TITLE = 'Shipping Container Buying Guides | US Container Solutions';
const DESCRIPTION =
  'Shipping container buying guides: container homes, storage sheds and insulated containers, with real prices, sizes and delivery advice. Get a delivered quote.';

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords: ['shipping container buying guide', 'shipping container blog', 'container home guide'],
  alternates: { canonical: '/blog' },
  ...social('/blog', TITLE, DESCRIPTION),
};

export default function BlogIndex() {
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      '@id': `${SITE_URL}/blog#blog`,
      name: `${SITE_NAME} Buying Guides`,
      url: `${SITE_URL}/blog`,
      publisher: { '@id': `${SITE_URL}/#organization` },
      blogPost: BLOG_POSTS.map((p) => ({
        '@type': 'BlogPosting',
        headline: p.h1,
        url: `${SITE_URL}${blogPath(p.slug)}`,
        datePublished: p.published,
        dateModified: p.updated,
      })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
      ],
    },
  ];

  return (
    <>
      {jsonLd.map((block, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(block) }} />
      ))}
      <section className="bg-[#0A2342] text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-300 mb-3">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white">Blog</span>
          </nav>
          <p className="text-xs font-semibold text-[#B45309] uppercase tracking-wider mb-2">Guides for buyers</p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-balance">Shipping Container Buying Guides</h1>
          <p className="text-slate-300 mt-3 max-w-2xl text-sm sm:text-base leading-relaxed">
            Plain-English guides for people about to buy a container, a container home, a storage shed or an insulated unit. Each one uses the real prices, sizes and lead times from our inventory, so you can compare options and ask for a delivered quote.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="sr-only">Latest guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {BLOG_POSTS.map((p, i) => (
              <article key={p.slug} className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
                <Link href={blogPath(p.slug)} aria-label={`Read: ${p.h1}`} className="block aspect-[16/10] bg-slate-100 overflow-hidden border-b border-slate-200">
                  <ResilientImage src={p.image} alt={p.imageAlt} fallbackLabel={p.h1} className="w-full h-full object-cover" priority={i === 0} />
                </Link>
                <div className="p-5 flex-1 flex flex-col gap-3">
                  <p className="text-xs text-[#4A5568] font-medium">
                    {p.category} · <time dateTime={p.published}>{formatDate(p.published)}</time> · {readMinutes(p)} min read
                  </p>
                  <h3 className="font-display font-bold text-xl text-[#0A2342] leading-snug">
                    <Link href={blogPath(p.slug)} className="hover:text-[#B45309] transition-colors">
                      {p.h1}
                    </Link>
                  </h3>
                  <p className="text-sm text-[#4A5568] leading-relaxed flex-1">{p.excerpt}</p>
                  <Link href={blogPath(p.slug)} className="text-sm font-semibold text-[#0A2342] hover:text-[#B45309] inline-flex items-center gap-1.5">
                    Read the guide <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
