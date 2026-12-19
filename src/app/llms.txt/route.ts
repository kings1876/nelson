import { LANDING_PAGES, landingPath } from '../../data/landing';
import { US_HUBS } from '../../data/containers';
import { BLOG_POSTS, blogPath } from '../../data/blog';
import { EMAIL_ADDRESS, PHONE_DISPLAY, SITE_URL } from '../../data/contact';

export const dynamic = 'force-static';

export function GET() {
  const shop = LANDING_PAGES.filter((p) => p.kind !== 'city' && p.kind !== 'near-me')
    .map((p) => `- [${p.h1}](${SITE_URL}${landingPath(p.slug)}): ${p.metaDescription}`)
    .join('\n');
  const depots = LANDING_PAGES.filter((p) => p.kind === 'city' || p.kind === 'near-me')
    .map((p) => `- [${p.h1}](${SITE_URL}${landingPath(p.slug)}): ${p.metaDescription}`)
    .join('\n');
  const guides = BLOG_POSTS.map((p) => `- [${p.h1}](${SITE_URL}${blogPath(p.slug)}): ${p.metaDescription}`).join('\n');
  const hubs = US_HUBS.map((h) => `- ${h.city}, ${h.state}: ${h.portName}. Dispatch ${h.dispatchTime}. Serves ${h.coverageRadius}.`).join('\n');

  const body = `# US Container Solutions

> US Container Solutions sells new, used and custom-modified ISO shipping containers, container offices and container homes, delivered across the United States from five depots.

We supply 20ft and 40ft dry van, high cube, refrigerated and open top containers, plus finished container offices, homes and commercial units. Prices are estimated yard prices before delivery; every quote includes freight from the nearest depot. Quotes are requested on the website, by phone at ${PHONE_DISPLAY} or by email at ${EMAIL_ADDRESS}.

## Shop

- [Container inventory](${SITE_URL}/inventory): Used and new shipping containers for sale, filterable by size, condition and type.
${shop}

## Buying guides

- [Blog index](${SITE_URL}/blog): Shipping container buying guides.
${guides}

## Depots and locations

${depots}

## Depot details

${hubs}

## Company

- [About US Container Solutions](${SITE_URL}/about): Who we are and customer reviews.
- [Services](${SITE_URL}/services): Container modifications, nationwide delivery and financing.
- [Request a quote](${SITE_URL}/contact): Delivered price quote form, phone and email.

## Optional

- [Sitemap](${SITE_URL}/sitemap.xml): Every public page.
`;

  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=3600' } });
}
