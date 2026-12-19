import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BLOG_POSTS, blogPath, getPost, readMinutes, wordCount } from '../../../data/blog';
import { SITE_NAME, SITE_URL } from '../../../data/contact';
import { BlogPostView } from '../../../views/BlogPostView';
import { social } from '../../../lib/seo';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: { absolute: post.metaTitle },
    description: post.metaDescription,
    keywords: [post.primaryKeyword, ...post.keywords],
    authors: [{ name: SITE_NAME }],
    alternates: { canonical: blogPath(post.slug) },
    ...social(blogPath(post.slug), post.metaTitle, post.metaDescription, post.image),
    openGraph: {
      type: 'article',
      siteName: SITE_NAME,
      url: blogPath(post.slug),
      title: post.metaTitle,
      description: post.metaDescription,
      images: [{ url: post.image }],
      publishedTime: post.published,
      modifiedTime: post.updated,
      authors: [SITE_NAME],
    },
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const url = `${SITE_URL}${blogPath(post.slug)}`;
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      '@id': `${url}#article`,
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      headline: post.h1,
      description: post.metaDescription,
      image: `${SITE_URL}${post.image}`,
      datePublished: post.published,
      dateModified: post.updated,
      wordCount: wordCount(post),
      timeRequired: `PT${readMinutes(post)}M`,
      inLanguage: 'en-US',
      keywords: [post.primaryKeyword, ...post.keywords].join(', '),
      author: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
      publisher: { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: SITE_NAME, logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo.webp` } },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
        { '@type': 'ListItem', position: 3, name: post.h1, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: post.faqs.map((f) => ({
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
      <BlogPostView post={post} />
    </>
  );
}
