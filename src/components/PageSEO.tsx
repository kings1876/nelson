import { useEffect } from 'react';

interface PageSEOProps {
  title: string;
  description: string;
  keywords?: string;
}

function upsertMeta(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
  void selector;
}

export function PageSEO({ title, description, keywords }: PageSEOProps) {
  useEffect(() => {
    document.title = title;
    upsertMeta('description', 'name', 'description', description);
    upsertMeta('og:title', 'property', 'og:title', title);
    upsertMeta('og:description', 'property', 'og:description', description);
    upsertMeta('twitter:title', 'name', 'twitter:title', title);
    upsertMeta('twitter:description', 'name', 'twitter:description', description);
    if (keywords) {
      upsertMeta('keywords', 'name', 'keywords', keywords);
    }

    const canonicalHref = window.location.origin + window.location.pathname;
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalHref;
  }, [title, description, keywords]);

  return null;
}
