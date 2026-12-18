import type { MetadataRoute } from 'next';
import { CATALOG, productPath } from '../data/catalog';
import { LANDING_PAGES, landingPath } from '../data/landing';

const SITE = 'https://uscontainersolutions.com';
// Update when page content changes; sitemap dates should reflect real edits, not each deploy.
const LAST_MODIFIED = new Date('2026-12-18');

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/inventory', '/services', '/about', '/contact'].map((p) => ({ url: SITE + p, lastModified: LAST_MODIFIED }));
  const products = CATALOG.map((i) => ({ url: SITE + productPath(i.id), lastModified: LAST_MODIFIED }));
  const landing = LANDING_PAGES.map((p) => ({ url: SITE + landingPath(p.slug), lastModified: LAST_MODIFIED }));
  return [...pages, ...landing, ...products];
}
