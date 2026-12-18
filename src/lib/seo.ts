import type { Metadata } from 'next';

const DEFAULT_IMAGE = '/og.png';

// Page-specific Open Graph and Twitter cards. Next replaces (not merges) these objects per page,
// so every page must supply its own url, type and image.
export function social(path: string, title: string, description: string, image: string = DEFAULT_IMAGE): Pick<Metadata, 'openGraph' | 'twitter'> {
  return {
    openGraph: {
      type: 'website',
      siteName: 'US Container Solutions',
      url: path,
      title,
      description,
      images: [{ url: image }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}
