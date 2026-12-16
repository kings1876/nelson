import type { MetadataRoute } from 'next';
import { CATALOG, productPath } from '../data/catalog';

const SITE = 'https://uscontainersolutions.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/inventory', '/services', '/about', '/contact'].map((p) => ({ url: SITE + p }));
  const products = CATALOG.map((i) => ({ url: SITE + productPath(i.id) }));
  return [...pages, ...products];
}
