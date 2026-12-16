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
}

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
}));

export const CATALOG: CatalogItem[] = [...containerItems, ...buildItems, ...partItems];

export const getCatalogItem = (id: string) => CATALOG.find((i) => i.id === id);

export const getRelated = (item: CatalogItem, count = 3): CatalogItem[] => {
  const same = CATALOG.filter((i) => i.kind === item.kind && i.id !== item.id);
  const sameGroup = same.filter((i) => i.group === item.group);
  return [...sameGroup, ...same.filter((i) => i.group !== item.group)].slice(0, count);
};

export const productPath = (id: string) => `/inventory/${id}`;
