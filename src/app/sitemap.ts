import type { MetadataRoute } from 'next';
import { CATALOG, productPath } from '../data/catalog';
import { LANDING_PAGES, landingPath } from '../data/landing';

const SITE = 'https://uscontainersolutions.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/inventory', '/services', '/about', '/contact'].map((p) => ({ url: SITE + p }));
  const products = CATALOG.map((i) => ({ url: SITE + productPath(i.id) }));
  const landing = LANDING_PAGES.map((p) => ({ url: SITE + landingPath(p.slug) }));
  return [...pages, ...landing, ...products];
}
