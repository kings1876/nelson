import { CONTAINERS, CONTAINER_BUILDS, REEFER_PARTS } from './containers';

export type CatalogKind = 'container' | 'build' | 'part';

export interface CatalogItem {
  id: string;
  kind: CatalogKind;
  title: string;
  eyebrow: string;
  image: string;
  description: string;
  priceLabel: string;
  priceCaption: string;
  priceValue: number | null;
  specs: Array<[string, string]>;
  notes: string[];
  notesHeading: string;
  group: string;
  priceLow?: number;
  priceHigh?: number;
  condition?: 'New' | 'Used' | 'One-Trip';
  seoTitle: string;
  seoDescription: string;
  h1: string;
  imageAlt: string;
}

const BRAND = 'US Container Solutions';

// First variant that fits the title budget; the last variant is always short enough to use as-is.
const fit = (variants: string[], max = 62) => variants.find((v) => v.length <= max) ?? variants[variants.length - 1];

// Keep whole sentences that fit; otherwise cut at a word boundary. Never ends in doubled punctuation.
const clip = (text: string, max = 158) => {
  const clean = text.replace(/\s+/g, ' ').replace(/\.{2,}/g, '.').trim();
  if (clean.length <= max) return clean;
  const sentences = clean.match(/[^.!?]+[.!?]+/g) ?? [clean];
  let out = '';
  for (const sentence of sentences) {
    if ((out + sentence).trim().length > max) break;
    out += sentence;
  }
  if (out.trim().length >= 90) return out.trim();
  const cut = clean.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[,;:–-]\s*$/, '') + '.';
};

const plain = (t: string) => t.replace(/\s*\([^)]*\)/g, '');
const buildSuffix = (title: string, noun: string) =>
  /container (office|home)/i.test(title) ? '' : ` – ${titleCase(noun)}`;

const titleCase = (t: string) => t.replace(/\b([a-z])/g, (m) => m.toUpperCase());

const BUILD_NOUN: Record<string, string> = {
  '20 ft Homes': '20ft container home',
  '40 ft Homes': '40ft container home',
  'Multi-Unit Homes': 'multi-unit container home',
  Offices: 'container office',
  Commercial: 'commercial container',
};

const money = (n: number) => `$${n.toLocaleString('en-US')}`;

const containerItems: CatalogItem[] = CONTAINERS.map((c) => ({
  id: c.id,
  kind: 'container',
  title: c.title,
  eyebrow: `${c.size} · ${c.condition} · ${c.type}`,
  image: c.image,
  description: `${c.size} ${c.condition.toLowerCase()} ${c.type.toLowerCase()} shipping container. ${c.gradeSummary}.`,
  priceLabel: c.priceRange,
  priceCaption: 'Estimated Yard Price Range',
  priceValue: c.basePrice,
  priceLow: Number((c.priceRange.match(/[\d,]+/g) ?? [])[0]?.replace(/,/g, '')) || undefined,
  priceHigh: Number((c.priceRange.match(/[\d,]+/g) ?? [])[1]?.replace(/,/g, '')) || undefined,
  condition: c.condition,
  specs: [
    ['Exterior Dimensions', c.dimensionsExt],
    ['Interior Dimensions', c.dimensionsInt],
    ['Max Payload Capacity', c.weightCapacity],
    ['Empty Tare Weight', c.tareWeight],
    ['Cubic Volume', c.cubicCapacity],
    ['Flooring', c.flooring],
  ],
  notes: c.highlights,
  notesHeading: 'Key Structural Features',
  group: c.type,
  seoTitle: fit([
    `${plain(c.title)}${/container/i.test(c.title) ? '' : ' Shipping Container'} for Sale | ${BRAND}`,
    `${plain(c.title)}${/container/i.test(c.title) ? '' : ' Shipping Container'} for Sale`,
    `${plain(c.title)} for Sale`,
  ]),
  seoDescription: clip(
    `Buy a ${c.size} ${c.condition.toLowerCase()} ${c.type.toLowerCase()} shipping container for sale. Est. yard price ${c.priceRange}. Delivered nationwide from 5 US depots, get a quote.`
  ),
  h1: `${c.title}${/container/i.test(c.title) ? '' : ' Shipping Container'} for Sale`,
  imageAlt: `${c.size} ${c.condition.toLowerCase()} ${c.type.toLowerCase()} shipping container for sale: ${c.title}`,
}));

const buildItems: CatalogItem[] = CONTAINER_BUILDS.map((b) => ({
  id: b.id,
  kind: 'build',
  title: b.title,
  eyebrow: `${b.group} · ${b.kind}`,
  image: b.image,
  description: b.description,
  priceLabel: b.fromPrice === null ? 'Quote on request' : `From ${money(b.fromPrice)}`,
  priceCaption: b.fromPrice === null ? 'Pricing' : 'Starting Price',
  priceValue: b.fromPrice,
  specs: [
    ['Category', b.group],
    ['Type', b.kind],
    ...(b.bedrooms ? ([['Bedrooms', b.bedrooms]] as Array<[string, string]>) : []),
    ...(b.sleeps ? ([['Sleeps', String(b.sleeps)]] as Array<[string, string]>) : []),
  ],
  notes: [
    'Starting price varies with options, finishes and delivery location.',
    'Add to your quote and our team will confirm lead time and a landed price.',
  ],
  notesHeading: 'Good to Know',
  group: b.group,
  seoTitle: fit([
    `${b.title}${buildSuffix(b.title, BUILD_NOUN[b.group] ?? 'container build')} for Sale | ${BRAND}`,
    `${b.title}${buildSuffix(b.title, BUILD_NOUN[b.group] ?? 'container build')} for Sale`,
    `${b.title} for Sale`,
  ]),
  seoDescription: clip(
    `${b.title}: ${BUILD_NOUN[b.group] ?? 'container build'} for sale ${b.fromPrice === null ? '(quote on request)' : `from ${money(b.fromPrice)}`}. ${b.description.split(/(?<=[.!?])\s/)[0]} Delivered nationwide from 5 US depots.`
  ),
  h1: `${b.title}${buildSuffix(b.title, BUILD_NOUN[b.group] ?? 'container build')} for Sale`,
  imageAlt: `${b.title}, ${BUILD_NOUN[b.group] ?? 'container build'} for sale`,
}));

const partItems: CatalogItem[] = REEFER_PARTS.map((p) => ({
  id: p.id,
  kind: 'part',
  title: p.title,
  eyebrow: `Reefer Parts · ${p.category}`,
  image: p.image,
  description: p.description,
  priceLabel: 'Quote on request',
  priceCaption: 'Pricing',
  priceValue: null,
  specs: [['Category', p.category]],
  notes: [
    'Tell us the reefer unit make and model and we will confirm fitment.',
    'We will confirm condition, availability and pricing in your quote.',
  ],
  notesHeading: 'Good to Know',
  group: p.category,
  seoTitle: fit([
    `${p.title} for Sale | Reefer Container Parts`,
    `${p.title} for Sale`,
  ]),
  seoDescription: clip(`${p.title} for refrigerated shipping containers (${p.category.toLowerCase()}). Quote on request, fitment confirmed by unit model. Delivered nationwide.`),
  h1: `${p.title} for Sale`,
  imageAlt: `${p.title}, ${p.category.toLowerCase()} part for refrigerated containers`,
}));

export const CATALOG: CatalogItem[] = [...containerItems, ...buildItems, ...partItems];

export const getCatalogItem = (id: string) => CATALOG.find((i) => i.id === id);

export const getRelated = (item: CatalogItem, count = 3): CatalogItem[] => {
  const same = CATALOG.filter((i) => i.kind === item.kind && i.id !== item.id);
  const sameGroup = same.filter((i) => i.group === item.group);
  return [...sameGroup, ...same.filter((i) => i.group !== item.group)].slice(0, count);
};

export const productPath = (id: string) => `/inventory/${id}`;
