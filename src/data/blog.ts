import { CONTAINERS, CONTAINER_BUILDS, IMAGES } from './containers';

export type TableCell = string | { text: string; href: string };

export interface BlogTable {
  caption: string;
  head: string[];
  rows: TableCell[][];
}

export interface BlogSection {
  h2: string;
  paragraphs?: string[];
  list?: string[];
  numbered?: string[];
  table?: BlogTable;
  after?: string[];
  image?: { src: string; alt: string; caption: string };
  cta?: { heading: string; text: string; button: string; unit?: string };
}

export const slugifyHeading = (h: string) =>
  h
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export interface BlogFaq {
  q: string;
  a: string;
}

export interface BlogPost {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  category: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  published: string; // ISO date
  updated: string; // ISO date
  primaryKeyword: string;
  keywords: string[];
  intro: string[];
  sections: BlogSection[];
  faqs: BlogFaq[];
  relatedIds: string[]; // container or build ids shown as cards
  relatedPages: string[]; // landing page slugs
  formUnits?: string[]; // options in the inline free-quote form
}

const money = (n: number) => `$${n.toLocaleString('en-US')}`;
const container = (id: string) => {
  const c = CONTAINERS.find((x) => x.id === id);
  if (!c) throw new Error(`blog: unknown container ${id}`);
  return c;
};
const build = (id: string) => {
  const b = CONTAINER_BUILDS.find((x) => x.id === id);
  if (!b) throw new Error(`blog: unknown build ${id}`);
  return b;
};

// Facts below come from the product data already on the site, so prices and specs stay consistent.
const marble = build('build-marble-falls-model');
const casey = build('build-casey-model');
const hawthorne = build('build-hawthorne-model');
const price = (b: { fromPrice: number | null }) => money(b.fromPrice ?? 0);

const used20 = container('20ft-used-wwt');
const std20 = container('20ft-std-onetrip');
const used40 = container('40ft-std-used-cw');
const hc40 = container('40ft-hc-onetrip');
const reefer20 = container('20ft-reefer-used');
const reefer40 = container('40ft-reefer-new');
const office20 = container('20ft-custom-office');
const abilene = build('build-abilene-model');
const cleveland = build('build-cleveland-model');
const evergreen = build('build-evergreen-model');
const elgin = build('build-elgin-model');
const redwood = build('build-redwood-model');

const openTop40 = container('40ft-opentop-new');
const office40 = build('build-40-ft-container-office');
const splitOffice40 = build('build-40-split-container-office');
const alpine = build('build-alpine-model');
const horseshoe = build('build-horseshoe-model');

const splitOffice20 = build('build-20-container-office-split');
const office20build = build('build-20-ft-container-office');

const CLEARANCE_20 = '60 feet of straight-line clearance, 12 feet of width and 14 feet of overhead clearance';
const CLEARANCE_40 = '100 to 110 feet of straight clearance, 12 feet of width and 14 feet of overhead clearance';

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: '3-bedroom-shipping-container-homes-for-sale',
    metaTitle: '3 Bedroom Shipping Container Homes for Sale: Models and Prices',
    metaDescription: `Compare 3 bedroom shipping container homes for sale: three models from ${price(marble)}, with sleeping capacity, layouts and what to check before you order.`,
    h1: '3 Bedroom Shipping Container Homes for Sale',
    category: 'Buying guide',
    excerpt: `We list three 3 bedroom container homes, from a stacked 20 ft and 40 ft build at ${price(marble)} to a two-story model at ${price(hawthorne)}. Here is how they compare and what to check before you order.`,
    image: hawthorne.image,
    imageAlt: `The Hawthorne Model, a two-story 3 bedroom shipping container home for sale`,
    published: '2026-12-19',
    updated: '2026-12-27',
    primaryKeyword: '3 bedroom shipping container homes for sale',
    keywords: ['3 bedroom container home', 'three bedroom shipping container home price', 'multi-unit container home for sale'],
    intro: [
      `If you are looking for 3 bedroom shipping container homes for sale, there are three ready-to-order models to compare: the Marble Falls at ${price(marble)}, the Casey at ${price(casey)} and the Hawthorne at ${price(hawthorne)}. All three are multi-unit builds that join more than one container to get the floor area a three bedroom home needs.`,
      'This guide shows how the models differ, what the starting price does and does not cover, and what to check on your site before you order. When you are ready, you can add a model to a quote and we will price delivery to your zip code.',
    ],
    sections: [
      {
        h2: '3 bedroom container homes you can order today',
        paragraphs: [
          'Each model below has three bedrooms. They differ in layout, sleeping capacity and price. Prices are starting prices and vary with options, finishes and delivery.',
        ],
        table: {
          caption: '3 bedroom shipping container homes: layout, sleeping capacity and starting price',
          head: ['Model', 'Layout', 'Sleeps', 'Starting price'],
          rows: [
            [{ text: marble.title, href: `/inventory/${marble.id}` }, 'A 20 ft container stacked on a 40 ft container', String(marble.sleeps), price(marble)],
            [{ text: casey.title, href: `/inventory/${casey.id}` }, 'Largest standard model, multi-unit layout with extra square footage', String(casey.sleeps), price(casey)],
            [{ text: hawthorne.title, href: `/inventory/${hawthorne.id}` }, 'Two-story, three-bedroom multi-unit home', String(hawthorne.sleeps), price(hawthorne)],
          ],
        },
      },
      {
        h2: 'How to choose between the three models',
        paragraphs: [
          `The Marble Falls is the lowest-cost way into a 3 bedroom container home. At ${price(marble)} it stacks a 20 ft container on a 40 ft container, and it is listed as sleeping two, so it suits a couple who want extra bedrooms for guests, an office or a studio.`,
          `The Casey is the largest standard model and sleeps six, which makes it the natural pick for a family. The Hawthorne is the two-story option and sleeps four. It costs the most at ${price(hawthorne)}, and it is the one to look at if you want a modern two-story design.`,
          'To compare every size, see [shipping container homes prices](/blog/shipping-container-homes-prices). Bedroom count and sleeping capacity are not the same thing, so match the sleeping figure to how many people will really live there before you compare prices.',
        ],
      },
      {
        h2: 'What the starting price covers, and what it does not',
        paragraphs: [
          'The starting price is for the home itself. A few costs are separate, and it is worth putting numbers on them before you commit:',
        ],
        list: [
          'Delivery from the closest of our five US depots to your site',
          'A foundation or piers on a level, stable base',
          'Water, power and sewer or septic connections',
          'Permits and inspections required by your county or city',
        ],
        after: ['A quote request with your delivery zip code is the quickest way to put a real figure on delivery.'],
      },
      {
        h2: 'Site and zoning checklist before you order',
        numbered: [
          'Check zoning and building codes with your local building department. Rules for container homes differ between cities and counties, so confirm that a container home is allowed on your lot.',
          `Plan the delivery route. Large units need space for the truck: for a 40 ft unit we ask for ${CLEARANCE_40}. Tell us about tight access when you request a quote.`,
          'Prepare a level base. A container home needs a stable foundation such as concrete piers or a slab.',
          'Line up utilities. Decide where water, power and sewer or septic will connect before the home arrives.',
        ],
      },
      {
        h2: 'Need a different layout? Build to your plan',
        paragraphs: [
          'If none of the three suits you, the [Custom Container Home](/inventory/build-custom-container-home) is built to your plan, with size, layout and finishes customized in 20 ft and 40 ft options. You can also browse every model on our [shipping container homes for sale](/shipping-container-homes-for-sale) page, from compact 20 ft homes to larger multi-unit builds.',
        ],
      },
      {
        h2: 'How to order a container home',
        numbered: [
          'Add the model you want to your quote from its product page, or send the quote form with your delivery zip code.',
          'We reply with a landed quote that includes delivery from the nearest depot.',
          'When you accept, we email payment details with a reference for your order.',
          'We schedule delivery once payment clears.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much does a 3 bedroom shipping container home cost?',
        a: `Our three 3 bedroom models start at ${price(marble)} for the Marble Falls, ${price(casey)} for the Casey and ${price(hawthorne)} for the Hawthorne. Delivery, foundation, utility connections and permits are extra, so request a quote for your site.`,
      },
      {
        q: 'How many people does a 3 bedroom container home sleep?',
        a: `It depends on the model. The Marble Falls is listed as sleeping ${marble.sleeps}, the Hawthorne ${hawthorne.sleeps} and the Casey ${casey.sleeps}. Compare the sleeping figure with how you plan to use each bedroom.`,
      },
      {
        q: 'Do I need a foundation for a shipping container home?',
        a: 'Yes. A container home needs a level, stable base such as concrete piers or a slab, and its utilities must be connected on site. Your local building department confirms the foundation and permit requirements.',
      },
      {
        q: 'Can I get a 3 bedroom container home customized?',
        a: 'Yes. The Custom Container Home is built to your plan, with size, layout and finishes customized. Describe what you need in a quote request and we will respond with options and pricing.',
      },
    ],
    relatedIds: [marble.id, casey.id, hawthorne.id, 'build-custom-container-home'],
    relatedPages: ['shipping-container-homes-for-sale', 'shipping-container-prices', 'shipping-containers-for-sale-near-me'],
    formUnits: [marble.title, casey.title, hawthorne.title, 'Custom build to my plan'],
  },
  {
    slug: 'shipping-container-sheds-for-sale',
    metaTitle: 'Shipping Container Sheds for Sale: Sizes, Prices and Options',
    metaDescription: `Shipping container sheds for sale: finished storage sheds from $3,200, or a plain used 20ft steel container from ${used20.priceRange.split(' ')[0]}. Compare options and get a quote.`,
    h1: 'Shipping Container Sheds for Sale',
    category: 'Buying guide',
    excerpt: `Buy a finished storage shed from $3,200 or a plain used 20ft container with an estimated yard price from ${used20.priceRange.split(' ')[0]}. Here is how the options, sizes and grades compare.`,
    image: IMAGES.unit20ftStandard,
    imageAlt: 'A 20ft steel shipping container used as a storage shed',
    published: '2026-12-19',
    updated: '2026-12-19',
    primaryKeyword: 'shipping container sheds for sale',
    keywords: ['metal shipping containers for sale', 'shipping container storage shed', 'steel shipping containers for sale'],
    intro: [
      `Shipping container sheds for sale come in two forms: a finished storage shed, modified and ready for tools and equipment, or a plain steel shipping container that you fit out yourself. Finished storage sheds start at $3,200, and a used 20ft container has an estimated yard price from ${used20.priceRange.split(' ')[0]}.`,
      'This guide compares both routes, explains the container grades and sizes, and covers site preparation and delivery, so you can order the right shed first time.',
    ],
    sections: [
      {
        h2: 'Two ways to buy a shipping container shed',
        paragraphs: [
          'A finished storage shed is a container we modify for secure storage. A plain container is the cheapest steel box you can buy, and you add shelving, doors or ventilation yourself.',
        ],
        table: {
          caption: 'Shipping container shed options: price and what you get',
          head: ['Option', 'Condition', 'Estimated price', 'Good for'],
          rows: [
            ['Finished storage shed (modified)', 'Built to order, 5 to 7 business days', 'From $3,200', 'Tools, equipment and materials that need shelving and secure doors'],
            [{ text: used20.title, href: `/inventory/${used20.id}` }, 'Used, wind & watertight', used20.priceRange, 'Lowest-cost ground storage'],
            [{ text: std20.title, href: `/inventory/${std20.id}` }, 'New, one-trip', std20.priceRange, 'A clean, fresh-painted shed with a factory lockbox'],
            [{ text: used40.title, href: `/inventory/${used40.id}` }, 'Used, cargo worthy', used40.priceRange, 'Maximum space for the money'],
          ],
        },
      },
      {
        h2: 'What a finished storage shed includes',
        paragraphs: ['Our storage sheds are built from reinforced Corten steel to resist weather, forced entry and heavy job-site use. The standard build includes:'],
        list: [
          'Heavy-duty 26-gauge roll-up steel doors and recessed tamper-proof lockboxes',
          'Custom welded 3-tier pipe and pallet shelving brackets rated at 1,500 lb per shelf',
          'Solar-powered ventilation fans and interior motion-activated LED strips',
        ],
        after: ['Fabrication takes 5 to 7 business days. Delivery time is added on top and depends on your distance from the depot.'],
      },
      {
        h2: '20ft or 40ft: which size shed do you need?',
        paragraphs: [
          `A 20ft container measures ${std20.dimensionsExt} outside and ${std20.dimensionsInt} inside, with ${std20.cubicCapacity} of space. That is enough for a tool store, seasonal stock or a small workshop and it is the easiest size to place on a typical lot.`,
          `A 40ft container gives double the length for the same footprint width, with an inside length of ${used40.dimensionsInt.split(' L')[0]} and ${used40.cubicCapacity} of space. Choose it for equipment or bulk inventory. The 40ft high cube is one foot taller outside, which helps with tall racking.`,
        ],
      },
      {
        h2: 'Which condition is right for a shed',
        paragraphs: [
          'Used wind & watertight containers are guaranteed leak-free for ground storage, which is all a shed needs. Used cargo worthy containers pass structural inspection and hold a valid CSC plate. One-trip containers make a single voyage from the factory and arrive with fresh paint and a factory lockbox.',
          'For a shed that will sit on your property for years, wind & watertight is the sensible budget choice and one-trip is the best-looking one. Our [used 20ft shipping container buying guide](/blog/used-20ft-shipping-container-for-sale) covers the grades and an inspection checklist.',
        ],
      },
      {
        h2: 'Site preparation and delivery',
        paragraphs: [
          'You do not need a full concrete slab. A container carries its load on the four corner castings, so firm, level compacted gravel, concrete piers or railroad ties under each corner are enough to keep the doors aligned and keep moisture from pooling.',
          `The delivery truck needs room to roll the container off. A 20ft container needs ${CLEARANCE_20} at the drop spot. A 40ft container needs ${CLEARANCE_40}.`,
        ],
      },
      {
        h2: 'How to order a container shed',
        numbered: [
          'Pick the size and condition, or choose a finished storage shed.',
          'Add it to your quote and enter your delivery zip code.',
          'We reply with a landed quote that includes freight from the closest depot.',
          'After you accept, we email payment details, and delivery is scheduled once payment clears.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much does a shipping container shed cost?',
        a: `A finished storage shed starts at $3,200. A plain used 20ft wind & watertight container has an estimated yard price of ${used20.priceRange}, and a new one-trip 20ft is ${std20.priceRange}. Delivery is extra and depends on your zip code.`,
      },
      {
        q: 'Do I need a concrete slab for a container shed?',
        a: 'No. A full slab is not required. Firm, level compacted gravel, concrete piers or railroad ties under each corner keep the doors aligned and stop ground moisture pooling.',
      },
      {
        q: 'How long does a finished storage shed take to get?',
        a: 'Fabrication takes 5 to 7 business days, then delivery from the nearest depot. Standard unmodified containers in stock typically deliver within 2 to 5 business days.',
      },
      {
        q: 'Can I add roll-up doors or ventilation to a plain container?',
        a: 'Yes. Our fabrication bays in Houston and Newark install roll-up doors, steel personnel doors, windows, insulation and electrical panels before dispatch. Ask for the options when you request a quote.',
      },
    ],
    relatedIds: [used20.id, std20.id, used40.id],
    relatedPages: ['20ft-shipping-containers-for-sale', '40ft-shipping-containers-for-sale', 'shipping-container-prices'],
    formUnits: [used20.title, std20.title, used40.title, 'Finished storage shed'],
  },
  {
    slug: 'insulated-shipping-containers-for-sale',
    metaTitle: 'Insulated Shipping Containers for Sale: Options and Costs',
    metaDescription: `Insulated shipping containers for sale: spray-foam offices from ${money(8900)}, refrigerated units from ${reefer20.priceRange.split(' ')[0]}. Compare costs, lead times and power needs.`,
    h1: 'Insulated Shipping Containers for Sale',
    category: 'Buying guide',
    excerpt: `Two proven routes to an insulated container: a spray-foam conversion from ${money(8900)} or a refrigerated container from ${reefer20.priceRange.split(' ')[0]}. Here is how to choose and what each needs on site.`,
    image: IMAGES.customOffice,
    imageAlt: 'An insulated 20ft custom mobile office built from a shipping container',
    published: '2026-12-19',
    updated: '2026-12-19',
    primaryKeyword: 'insulated shipping containers for sale',
    keywords: ['insulated shipping container', 'spray foam shipping container', 'climate controlled shipping container'],
    intro: [
      `Insulated shipping containers for sale fall into two groups: containers we insulate with spray foam and fit out as offices or workspaces, starting at ${money(8900)}, and refrigerated (reefer) containers, which are insulated by design and start at ${reefer20.priceRange.split(' ')[0]}.`,
      'Which one you need depends on what is going inside. This guide compares the options, what each costs, what power they need and how long they take.',
    ],
    sections: [
      {
        h2: 'Your options for an insulated shipping container',
        table: {
          caption: 'Insulated shipping container options compared',
          head: ['Option', 'Insulation', 'Price', 'Lead time'],
          rows: [
            [{ text: 'Office unit (spray-foam conversion)', href: '/shipping-container-offices-for-sale' }, 'Closed-cell R-15/R-20 spray foam on steel stud framing', 'From $8,900', '2 to 3 weeks fabrication'],
            [{ text: reefer20.title, href: `/inventory/${reefer20.id}` }, 'Insulated refrigerated box with cooling unit', reefer20.priceRange, '1 to 2 weeks for climate control builds'],
            [{ text: reefer40.title, href: `/inventory/${reefer40.id}` }, 'Insulated refrigerated box, stainless interior', reefer40.priceRange, 'Your quote confirms timing'],
          ],
        },
      },
      {
        h2: 'Why insulate a steel container',
        paragraphs: [
          'Steel heats up quickly in the sun and loses heat just as fast, and moisture can condense on bare metal walls and roofs. Insulation slows both effects, so the space stays more stable and usable for people, tools and stock.',
          'Our 40ft high cube dry van, for example, includes 12 passive air vents to help limit condensation, but vents alone do not give you a comfortable workspace or protect temperature-sensitive goods.',
        ],
      },
      {
        h2: 'Spray-foam insulated containers for offices and workspaces',
        paragraphs: [
          `Our office units use closed-cell R-15/R-20 spray foam over steel stud framing, with a 100A or 200A sub-panel, LED lighting, commercial vinyl flooring and low-E dual-pane windows. The ${office20.title} has an estimated yard price of ${office20.priceRange}, and office units start from $8,900.`,
          'Mini-split HVAC can be added, and our Houston and Newark fabrication bays also install steel doors, roll-up doors and electrical packages before the container ships. Browse the range on our [shipping container offices for sale](/shipping-container-offices-for-sale) page.',
        ],
      },
      {
        h2: 'Refrigerated containers for temperature-controlled storage',
        paragraphs: [
          'If you need to hold a set temperature for food distribution, craft beverages, agriculture or sensitive electronics, a refrigerated container is the better tool. Our climate control builds cover the range from -20°F deep freeze to +75°F ambient conditioning, with Carrier and ThermoKing refrigeration and digital telemetry.',
          `A used 20ft cold storage unit costs ${reefer20.priceRange}, and the new 40ft high cube reefer costs ${reefer40.priceRange}. See every option on our [refrigerated shipping containers for sale](/refrigerated-shipping-containers-for-sale) page, or read the [new vs used reefer comparison](/blog/refrigerated-shipping-containers-new-vs-used).`,
        ],
      },
      {
        h2: 'Power, HVAC and site planning',
        list: [
          'Office units need a power source for the 100A or 200A sub-panel, and a place for the HVAC condenser if you add mini-split cooling.',
          'Refrigerated containers run on shore power. The new 40ft high cube reefer operates on 460V or 230V 3-phase power, so plan a matching supply before delivery.',
          `Allow delivery space: a 20ft unit needs ${CLEARANCE_20} and a 40ft unit needs ${CLEARANCE_40}.`,
          'Set the container on a level, firm base such as compacted gravel, piers or railroad ties under each corner.',
        ],
      },
      {
        h2: 'How to order',
        numbered: [
          'Tell us how you will use the space and the temperature you need to hold, if any.',
          'Add the container or office unit to your quote with your delivery zip code.',
          'We reply with a landed quote and the lead time for your build.',
          'After you accept, we email payment details and schedule delivery once payment clears.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much does an insulated shipping container cost?',
        a: `Spray-foam insulated office units start from $8,900. A used 20ft refrigerated cold storage unit is ${reefer20.priceRange} and a new 40ft high cube reefer is ${reefer40.priceRange}. Delivery is extra.`,
      },
      {
        q: 'What is the difference between an insulated container and a reefer?',
        a: 'A spray-foam insulated container keeps a space more comfortable and is fitted out as an office or workshop, often with mini-split HVAC. A reefer has a built-in refrigeration unit that holds a set temperature, from deep freeze to ambient conditioning.',
      },
      {
        q: 'What power does a refrigerated container need?',
        a: 'Reefers need shore power to run the cooling unit. Our new 40ft high cube reefer operates on 460V or 230V 3-phase power, so have a matching supply ready at the drop site.',
      },
      {
        q: 'How long does an insulated container take to build?',
        a: 'Office units take 2 to 3 weeks of fabrication and climate control builds are ready in 1 to 2 weeks, plus delivery time from the depot that builds your unit. We confirm the schedule in your quote.',
      },
    ],
    relatedIds: [office20.id, reefer20.id, reefer40.id],
    relatedPages: ['shipping-container-offices-for-sale', 'refrigerated-shipping-containers-for-sale', 'shipping-container-prices'],
    formUnits: [office20.title, reefer20.title, reefer40.title, 'Not sure yet, please advise'],
  },
  {
    slug: 'used-20ft-shipping-container-for-sale',
    metaTitle: 'Used 20ft Shipping Container for Sale: Prices and Grades',
    metaDescription: `Buy a used 20ft shipping container for sale: ${used20.priceRange} yard price, grades explained, an inspection checklist and delivered quotes from 5 US hubs.`,
    h1: 'Used 20ft Shipping Container for Sale: Prices, Grades and How to Buy',
    category: 'Buying guide',
    excerpt: `A used 20ft shipping container costs an estimated ${used20.priceRange} at the yard. Here is what each grade means, what to inspect, what delivery needs and how to get a landed price.`,
    image: '/images/blog/used-20ft-container-hero.webp',
    imageAlt: 'A used 20ft shipping container in navy blue on a concrete yard, ready for delivery',
    published: '2026-12-22',
    updated: '2027-01-02',
    primaryKeyword: 'used 20ft shipping container for sale',
    keywords: ['used 20 foot shipping container', 'wind and watertight container', 'buy used shipping container'],
    intro: [
      `A used 20ft shipping container for sale costs an estimated ${used20.priceRange} at the yard for a wind & watertight unit, and ${std20.priceRange} for a new one-trip container. Freight is extra and depends on your delivery zip code, which is why we quote a landed price rather than a yard price.`,
      'This guide explains the used grades, the checks that matter before you pay, what the delivery truck needs at your site and how to order. You can request a free delivered quote from this page at any point.',
    ],
    sections: [
      {
        h2: 'Used 20ft container prices',
        paragraphs: [
          'Prices below are estimated yard prices before delivery. Your quote adds freight from the closest of our five US hubs to your zip code.',
        ],
        table: {
          caption: 'Estimated yard prices for 20ft and 40ft containers',
          head: ['Container', 'Condition', 'Estimated yard price'],
          rows: [
            [{ text: used20.title, href: `/inventory/${used20.id}` }, 'Used, wind & watertight', used20.priceRange],
            [{ text: std20.title, href: `/inventory/${std20.id}` }, 'New, one-trip', std20.priceRange],
            [{ text: used40.title, href: `/inventory/${used40.id}` }, 'Used, cargo worthy (40ft)', used40.priceRange],
          ],
        },
        after: ['For a full breakdown of what drives the price, see our [shipping container prices](/shipping-container-prices) guide.', 'Compare every used size in our [used shipping container cost](/blog/used-shipping-container-cost) guide.'],
        cta: { heading: 'Want the delivered price, not the yard price?', text: 'Add the 20ft used container to your quote and enter your zip code. We reply in 2 business hours.', button: 'Quote this container', unit: used20.title },
      },
      {
        h2: 'Used container grades explained',
        paragraphs: [
          'Used containers are sold in grades, and the grade tells you what the seller guarantees. Choose by how you will use the box:',
        ],
        list: [
          'Wind & watertight: guaranteed leak-free for ground storage. This is the lowest-cost option and suits sheds, job-site storage and farm use.',
          'Cargo worthy: passed structural inspection and holds a valid CSC plate, so it is fit for shipping cargo.',
          'One-trip: made a single voyage from the factory, with fresh paint and a factory lockbox. It is the best-looking option for a visible spot.',
        ],
        image: {
          src: '/images/blog/container-inspection-interior.webp',
          alt: 'Open doors of a shipping container showing a clean interior and plywood floor during inspection',
          caption: 'Check the interior floor, walls and door seals before you accept delivery.',
        },
      },
      {
        h2: 'Used container inspection checklist',
        numbered: [
          'Look at the roof and the seams for rust-through, pooling dents or patched holes. Surface rust is cosmetic, holes are not.',
          'Close the doors and look for daylight along the seals and hinges. A wind & watertight unit should show none.',
          'Check the floor for soft spots, stains or rot, especially near the doors.',
          'Check that both doors open and lock freely, and that the locking bars and handles turn.',
          'Check the four corner castings and the base rails for cracks or heavy damage.',
        ],
        after: ['Every unit we sell is graded and the door seals are lubricated and alignment tested before dispatch. If anything on delivery does not match the grade you ordered, tell us right away.'],
      },
      {
        h2: 'Delivery and site requirements',
        paragraphs: [
          `The truck needs room to tilt and slide the container off. A 20ft container needs ${CLEARANCE_20} at the drop spot. Standard in-stock units typically deliver within 2 to 5 business days.`,
          'You do not need a full slab. Firm, level compacted gravel, concrete piers or railroad ties under each corner are enough to keep the doors aligned and keep moisture from pooling. If you want to turn the box into a workshop, read our guide to [container sheds for sale](/blog/shipping-container-sheds-for-sale).',
        ],
        image: {
          src: '/images/blog/container-yard-delivery.webp',
          alt: 'Stacked shipping containers in a container terminal at sunset, awaiting dispatch to buyers',
          caption: 'Units dispatch from the hub closest to your delivery address.',
        },
      },
      {
        h2: 'How to order a used 20ft container',
        numbered: [
          'Choose the grade and size, or add it to your quote straight from this page.',
          'Enter your delivery zip code.',
          'We reply with a landed quote, freight included.',
          'After you accept, we email payment details, and delivery is scheduled once payment clears.',
        ],
        after: ['Want fresher steel? Compare a [one trip shipping container](/blog/one-trip-shipping-container).', 'Prefer to compare sizes first? Need more height? See the [high cube container guide](/blog/high-cube-shipping-container-for-sale). See all [20ft shipping containers for sale](/20ft-shipping-containers-for-sale) or check [containers for sale near you](/shipping-containers-for-sale-near-me).'],
        cta: { heading: 'Ready to order?', text: 'Send your zip code and we will price delivery from the closest hub.', button: 'Get a free quote', unit: used20.title },
      },
    ],
    faqs: [
      {
        q: 'How much does a used 20ft shipping container cost?',
        a: `A used wind & watertight 20ft container has an estimated yard price of ${used20.priceRange}. A new one-trip unit is ${std20.priceRange}. Delivery is extra, so request a quote with your zip code for a landed price.`,
      },
      {
        q: 'What does wind and watertight mean?',
        a: 'Wind & watertight means the container is guaranteed leak-free for ground storage. It is the budget grade and is a good fit for sheds, tools and equipment storage.',
      },
      {
        q: 'How long does delivery take?',
        a: 'Standard in-stock containers typically deliver within 2 to 5 business days. Delivery is scheduled once your payment clears.',
      },
      {
        q: 'How much space does the delivery truck need?',
        a: `A 20ft container needs ${CLEARANCE_20}.`,
      },
    ],
    relatedIds: [used20.id, std20.id, used40.id],
    relatedPages: ['20ft-shipping-containers-for-sale', 'shipping-container-prices', 'shipping-containers-for-sale-near-me'],
    formUnits: [used20.title, std20.title, used40.title, 'Not sure yet, please advise'],
  },
  {
    slug: 'refrigerated-shipping-containers-new-vs-used',
    metaTitle: 'Refrigerated Shipping Containers: New vs Used Costs',
    metaDescription: `Refrigerated shipping containers explained: used 20ft from ${reefer20.priceRange.split(' ')[0]}, new 40ft from ${reefer40.priceRange.split(' ')[0]}. Compare costs, power needs and how to choose.`,
    h1: 'Refrigerated Shipping Containers: New vs Used, Costs and How to Choose',
    category: 'Buyer comparison',
    excerpt: `Refrigerated shipping containers range from ${reefer20.priceRange.split(' ')[0]} for a used 20ft to ${reefer40.priceRange.split(' ')[0]} for a new 40ft high cube. Compare cost, power needs and fit before you buy.`,
    image: '/images/blog/refrigerated-container-hero.webp',
    imageAlt: 'A white refrigerated shipping container with a ThermoKing cooling unit on a port yard',
    published: '2026-12-22',
    updated: '2026-12-22',
    primaryKeyword: 'refrigerated shipping containers',
    keywords: ['refrigerator shipping containers', 'reefer container', 'cold storage container', 'new vs used reefer'],
    intro: [
      `Refrigerated shipping containers, also called reefers, are insulated steel boxes with a built-in cooling unit. We sell a used 20ft cold storage unit at ${reefer20.priceRange} and a new 40ft high cube reefer at ${reefer40.priceRange}, both estimated yard prices before delivery.`,
      'Which one is right depends on how much you need to store, how long you will run it and what power you can supply. This guide compares them side by side, covers the running requirements and shows how to get a delivered quote.',
    ],
    sections: [
      {
        h2: 'New vs used refrigerated containers compared',
        table: {
          caption: 'Refrigerated shipping containers compared',
          head: ['Unit', 'Condition', 'Estimated yard price', 'Interior floor'],
          rows: [
            [{ text: reefer20.title, href: `/inventory/${reefer20.id}` }, 'Used, PTI tested', reefer20.priceRange, 'T-bar aluminum airflow deck'],
            [{ text: reefer40.title, href: `/inventory/${reefer40.id}` }, 'New', reefer40.priceRange, 'Stainless steel interior'],
          ],
        },
        after: ['Prices are estimates before delivery. A quote with your zip code gives the landed price.'],
        cta: { heading: 'Compare reefer prices for your zip code', text: 'Tell us which unit you are considering and we send a landed quote.', button: 'Quote a reefer', unit: reefer20.title },
      },
      {
        h2: 'When a used reefer makes sense',
        paragraphs: [
          `The ${reefer20.title} is the compact, lower-cost route. It is PTI tested, uses 4 inch polyurethane foam insulation that holds temperature for 24 hours or more unpowered, and has heavy-duty cam-lock doors with an emergency interior safety release.`,
          'That makes it a good fit for restaurants, breweries and seasonal harvest storage, where you need dependable cold in a small footprint and a lower upfront cost.',
        ],
        image: {
          src: '/images/blog/reefer-cooling-unit.webp',
          alt: 'Close view of a reefer shipping container showing the ThermoKing refrigeration unit and digital display',
          caption: 'The refrigeration unit sits at the front of the container and needs shore power to run.',
        },
      },
      {
        h2: 'When to buy a new 40ft reefer',
        paragraphs: [
          `The ${reefer40.title} is built for higher volume. It has a stainless steel interior, PTI-certified machinery, and works from -20°F to +75°F with ThermoKing or Carrier units. It runs on 460V or 230V 3-phase power.`,
          'Choose new when you will run the unit daily, store food or pharmaceutical products, or want the longest service life before you need to think about refrigeration repairs.',
        ],
      },
      {
        h2: 'Power, site and running requirements',
        list: [
          'Reefers need shore power. Match the 460V or 230V 3-phase supply to the unit before delivery.',
          `Plan delivery space: a 20ft unit needs ${CLEARANCE_20}, and a 40ft unit needs ${CLEARANCE_40}.`,
          'Set the container on a level, firm base such as compacted gravel, piers or railroad ties under each corner.',
          'Keep air space around the cooling unit so it can breathe.',
        ],
        image: {
          src: '/images/blog/reefer-controller-display.webp',
          alt: 'Reefer controller display panels used to set and monitor the container temperature',
          caption: 'The controller sets the temperature, defrost cycle and alarms.',
        },
      },
      {
        h2: 'Repairs and spare parts',
        paragraphs: [
          'Refrigeration units are the part of a reefer that wears. We stock reefer parts including compressors, controllers, transducers and fan motors, so you can keep a unit running. Browse the full range on our [reefer parts](/inventory#reefer-parts) page and in the [refrigerated containers for sale](/refrigerated-shipping-containers-for-sale) section.',
        ],
        image: {
          src: '/images/blog/reefer-pressure-transducer.webp',
          alt: 'A pressure transducer, a common replacement sensor for refrigerated container units',
          caption: 'Sensors such as pressure transducers are common replacement parts.',
        },
      },
      {
        h2: 'How to order a refrigerated container',
        numbered: [
          'Tell us what you will store and the temperature you need to hold.',
          'Add the reefer to your quote with your delivery zip code.',
          'We reply with a landed quote.',
          'After you accept, we email payment details and schedule delivery once payment clears.',
        ],
        after: ['Not sure whether you need a reefer or an insulated box? Read our guide to [insulated shipping containers](/blog/insulated-shipping-containers-for-sale).'],
        cta: { heading: 'Ready for a quote?', text: 'Send your zip code and temperature needs and we will recommend the right unit.', button: 'Get a free quote', unit: reefer40.title },
      },
    ],
    faqs: [
      {
        q: 'How much do refrigerated shipping containers cost?',
        a: `A used 20ft refrigerated cold storage unit is ${reefer20.priceRange}. A new 40ft high cube reefer is ${reefer40.priceRange}. These are estimated yard prices; delivery is extra.`,
      },
      {
        q: 'What power does a reefer container need?',
        a: 'Reefers need shore power. Our new 40ft high cube reefer operates on 460V or 230V 3-phase power, so have a matching supply ready at the drop site.',
      },
      {
        q: 'What temperature range can a reefer hold?',
        a: 'Our new 40ft high cube reefer is rated from -20°F to +75°F, with ThermoKing or Carrier refrigeration units.',
      },
      {
        q: 'Is a used reefer a good buy?',
        a: 'A used PTI-tested reefer is a lower-cost way into cold storage and suits restaurants, breweries and seasonal harvest storage. Buy new when you will run the unit daily or need a stainless steel interior.',
      },
    ],
    relatedIds: [reefer20.id, reefer40.id],
    relatedPages: ['refrigerated-shipping-containers-for-sale', 'shipping-container-prices', 'shipping-containers-for-sale-near-me'],
    formUnits: [reefer20.title, reefer40.title, 'Not sure yet, please advise'],
  },
  {
    slug: 'high-cube-shipping-container-for-sale',
    metaTitle: 'High Cube Shipping Container for Sale: 40ft Price and Size',
    metaDescription: `High cube shipping container for sale: our 40ft one-trip unit is ${hc40.priceRange} before delivery. See dimensions, uses and site needs, then get a free quote.`,
    h1: 'High Cube Shipping Container for Sale (40ft)',
    category: 'Buying guide',
    excerpt: `A 40ft high cube gives you one extra foot of height. Ours is a one-trip unit at an estimated ${hc40.priceRange}. See the size, the best uses and how to order.`,
    image: '/images/blog/high-cube-container-hero.webp',
    imageAlt: 'A 40ft high cube shipping container for sale with one door open showing the tall interior',
    published: '2026-12-27',
    updated: '2026-12-28',
    primaryKeyword: 'high cube shipping container for sale',
    keywords: ['40ft high cube container', 'high cube container dimensions', 'one-trip high cube container', '9 foot 6 shipping container'],
    intro: [
      `Looking for a high cube shipping container for sale? Our 40ft high cube dry van is a one-trip unit with an estimated yard price of ${hc40.priceRange}. Delivery is extra and depends on your zip code, so we quote a landed price.`,
      'A high cube is one foot taller than a standard container. This guide covers the measurements, when the extra height is worth paying for, what the truck needs at your site and how to order.',
    ],
    sections: [
      {
        h2: '40ft high cube container size and price',
        table: {
          caption: '40ft high cube compared with a 40ft standard container',
          head: ['Specification', '40ft high cube (one-trip)', '40ft standard (used, cargo worthy)'],
          rows: [
            ['Estimated yard price', hc40.priceRange, used40.priceRange],
            ['Outside dimensions', hc40.dimensionsExt, used40.dimensionsExt],
            ['Inside dimensions', hc40.dimensionsInt, used40.dimensionsInt],
            ['Cubic capacity', hc40.cubicCapacity, used40.cubicCapacity],
            ['Maximum payload', hc40.weightCapacity, used40.weightCapacity],
          ],
        },
        after: [`Order the [${hc40.title}](/inventory/${hc40.id}) or the [${used40.title}](/inventory/${used40.id}) online.`],
        cta: { heading: 'Get the delivered price for your zip code', text: 'We add freight from the closest of our five US hubs and reply within 2 business hours.', button: 'Quote a high cube', unit: hc40.title },
      },
      {
        h2: 'When the extra foot is worth it',
        list: [
          'Tall pallet racking or machinery that will not clear a standard door.',
          'Offices, workshops and shops, where insulation and a ceiling take up height.',
          'Bulky, light stock, where you run out of volume before you run out of weight.',
        ],
        after: ['If none of these apply, a standard unit costs less and is enough. Compare both on our [40ft shipping containers for sale](/40ft-shipping-containers-for-sale) page.'],
      },
      {
        h2: 'Converting a container into a workspace',
        paragraphs: [
          'Our Houston and Newark fabrication bays install steel doors, roll-up doors, windows, insulation and electrical packages before the container ships. Ready-fitted office units start from $8,900 and take 2 to 3 weeks to build. See [shipping container offices for sale](/shipping-container-offices-for-sale).',
        ],
        image: {
          src: '/images/blog/container-office-conversion.webp',
          alt: 'A shipping container converted into a site office with glazed door and windows',
          caption: 'A container fitted out as a site office.',
        },
      },
      {
        h2: 'Shops and pop-up retail',
        paragraphs: [
          'Containers also make compact retail and food counters, with a side hatch that closes and locks overnight. Tell us the openings you need when you request a quote.',
        ],
        image: {
          src: '/images/blog/container-popup-shop-conversion.webp',
          alt: 'A navy shipping container converted into a pop-up retail shop with an open side hatch',
          caption: 'A side-opening retail conversion.',
        },
      },
      {
        h2: 'Delivery clearance and site base',
        paragraphs: [
          `A 40ft container needs ${CLEARANCE_40} at the drop site. A high cube is 9 feet 6 inches tall, so check bridges, wires and tree limbs on the route and tell us about tight access.`,
          'Set it on firm, level compacted gravel, concrete piers or railroad ties under each corner. Standard in-stock units typically deliver within 2 to 5 business days.',
        ],
      },
      {
        h2: 'How to order',
        numbered: [
          'Add the high cube to your quote, or use the form below.',
          'Enter your delivery zip code.',
          'We reply with a landed quote, freight included.',
          'After you accept, we email payment details and schedule delivery once payment clears.',
        ],
        after: ['On a tighter budget? See our [used 40ft shipping container for sale](/blog/used-40ft-shipping-container-for-sale) guide.', 'Comparing smaller sizes? Read the [used 20ft container buying guide](/blog/used-20ft-shipping-container-for-sale).'],
        cta: { heading: 'Ready to order a high cube?', text: 'Send your zip code and we will price it delivered.', button: 'Get a free quote', unit: hc40.title },
      },
    ],
    faqs: [
      { q: 'How much does a 40ft high cube shipping container cost?', a: `Our one-trip 40ft high cube has an estimated yard price of ${hc40.priceRange}. Delivery is extra and depends on your zip code.` },
      { q: 'What are the dimensions of a 40ft high cube container?', a: `Outside it measures ${hc40.dimensionsExt}. Inside it measures ${hc40.dimensionsInt}, with ${hc40.cubicCapacity} of capacity.` },
      { q: 'What is the difference between high cube and standard?', a: 'A high cube is 9 feet 6 inches tall outside, one foot taller than a standard container. The length and width are the same.' },
      { q: 'Does a high cube need more space for delivery?', a: `The ground space matches any 40ft unit: ${CLEARANCE_40}. Check overhead obstructions on the route because the box is taller.` },
    ],
    relatedIds: [hc40.id, used40.id, office20.id],
    relatedPages: ['40ft-shipping-containers-for-sale', 'shipping-container-offices-for-sale', 'shipping-container-prices'],
    formUnits: [hc40.title, used40.title, 'Office or custom conversion', 'Not sure yet, please advise'],
  },
  {
    slug: 'shipping-container-homes-prices',
    metaTitle: 'Shipping Container Homes Prices: 20ft to 3 Bedroom Models',
    metaDescription: `Shipping container homes prices from ${price(abilene)}: compare 20ft, 40ft and three bedroom models, see what is not included and get a free delivered quote.`,
    h1: 'Shipping Container Homes Prices',
    category: 'Price guide',
    excerpt: `Shipping container homes prices on our lineup start at ${price(abilene)} for a 20ft model and ${price(evergreen)} for a two bedroom 40ft home. Compare models and the costs to add.`,
    image: '/images/blog/container-home-prices-hero.webp',
    imageAlt: 'The Elgin Model shipping container home with a covered timber deck and fire pit',
    published: '2026-12-27',
    updated: '2026-12-28',
    primaryKeyword: 'shipping container homes prices',
    keywords: ['shipping container home cost', '20ft container home price', '2 bedroom container home price', 'container house prices'],
    intro: [
      `Shipping container homes prices on our lineup start at ${price(abilene)} for a 20ft home. Two bedroom 40ft homes start at ${price(evergreen)}, and three bedroom multi-unit homes start at ${price(marble)}. These are starting prices before delivery and site work.`,
      'Below you can compare models by size, see which costs sit outside the home price and send us your zip code for a delivered quote.',
    ],
    sections: [
      {
        h2: 'Container home prices by model',
        table: {
          caption: 'Starting prices for selected shipping container home models',
          head: ['Model', 'Size and bedrooms', 'Sleeps', 'Starting price'],
          rows: [
            [{ text: abilene.title, href: `/inventory/${abilene.id}` }, '20ft home', String(abilene.sleeps), price(abilene)],
            [{ text: cleveland.title, href: `/inventory/${cleveland.id}` }, '20ft, 1 bedroom', String(cleveland.sleeps), price(cleveland)],
            [{ text: evergreen.title, href: `/inventory/${evergreen.id}` }, '40ft, 2 bedrooms', String(evergreen.sleeps), price(evergreen)],
            [{ text: redwood.title, href: `/inventory/${redwood.id}` }, '2 bedrooms', String(redwood.sleeps), price(redwood)],
            [{ text: elgin.title, href: `/inventory/${elgin.id}` }, '40ft, 2 bedrooms', String(elgin.sleeps), price(elgin)],
            [{ text: marble.title, href: `/inventory/${marble.id}` }, '40ft plus 20ft, 3 bedrooms', String(marble.sleeps), price(marble)],
            [{ text: casey.title, href: `/inventory/${casey.id}` }, 'Multi-unit, 3 bedrooms', String(casey.sleeps), price(casey)],
          ],
        },
        after: ['See every model on our [shipping container homes for sale](/shipping-container-homes-for-sale) page.'],
        cta: { heading: 'Want a delivered price on a model?', text: 'Send your zip code and the model you like. We reply within 2 business hours.', button: 'Quote a home', unit: evergreen.title },
      },
      {
        h2: '20ft container homes: the entry point',
        paragraphs: [
          `The [${cleveland.title}](/inventory/${cleveland.id}) is an open-plan 20ft home with a sliding glass entry door, one bedroom and room for two, from ${price(cleveland)}. It suits a guest house, a rental or a first build on a small lot.`,
        ],
        image: {
          src: '/images/blog/one-bedroom-container-home.webp',
          alt: 'A one bedroom 20ft shipping container home with sliding glass doors and a roof awning',
          caption: `${cleveland.title}, a 20ft one bedroom home.`,
        },
      },
      {
        h2: 'Two bedroom 40ft homes',
        paragraphs: [
          `Two bedroom models start at ${price(evergreen)} with the [${evergreen.title}](/inventory/${evergreen.id}), which sleeps up to four. The [${redwood.title}](/inventory/${redwood.id}) is priced from ${price(redwood)} and the [${elgin.title}](/inventory/${elgin.id}) from ${price(elgin)}.`,
        ],
        image: {
          src: '/images/blog/two-bedroom-container-home.webp',
          alt: 'A long two bedroom shipping container home with glass doors and an outdoor seating area',
          caption: `${redwood.title}, a two bedroom home.`,
        },
      },
      {
        h2: 'Three bedroom multi-unit homes',
        paragraphs: [
          `Three bedrooms take more than one container. Compare the layouts in our guide to [3 bedroom shipping container homes for sale](/blog/3-bedroom-shipping-container-homes-for-sale). The [${casey.title}](/inventory/${casey.id}) sleeps ${casey.sleeps} and starts at ${price(casey)}.`,
        ],
        image: {
          src: '/images/blog/three-bedroom-container-home.webp',
          alt: 'A two story three bedroom shipping container home in dark blue with a roof deck',
          caption: `${casey.title}, a three bedroom multi-unit home.`,
        },
      },
      {
        h2: 'Costs the starting price does not include',
        list: [
          'Delivery from the closest of our five US depots',
          'A foundation or piers on a level, stable base',
          'Water, power and sewer or septic connections',
          'Permits and inspections required by your county or city',
        ],
        after: ['Building from a bare box? Check the [40 foot shipping container price](/blog/40-foot-shipping-container-price) first.', 'Rules for container homes differ between cities and counties, so confirm your lot allows one before you order.'],
        cta: { heading: 'Have a plan of your own?', text: 'Describe the layout you want and we will quote a custom build.', button: 'Request a custom quote', unit: 'Custom Container Home' },
      },
    ],
    faqs: [
      { q: 'How much does a shipping container home cost?', a: `Our 20ft homes start at ${price(abilene)}, two bedroom 40ft homes at ${price(evergreen)} and three bedroom multi-unit homes at ${price(marble)}, before delivery and site work.` },
      { q: 'Does the price include delivery and foundation?', a: 'No. Delivery, foundation, utility connections and permits are separate. A quote with your zip code gives the delivery cost.' },
      { q: 'How big is the cheapest container home?', a: `The ${abilene.title} is a 20ft home that sleeps ${abilene.sleeps}, starting at ${price(abilene)}.` },
      { q: 'Can I order a custom layout?', a: 'Yes. Request a quote, describe your plan and we will price a custom container home.' },
    ],
    relatedIds: [abilene.id, evergreen.id, marble.id, casey.id],
    relatedPages: ['shipping-container-homes-for-sale', 'shipping-container-prices', 'shipping-containers-for-sale-near-me'],
    formUnits: [abilene.title, cleveland.title, evergreen.title, redwood.title, elgin.title, marble.title, casey.title, 'Custom build to my plan'],
  },
  {
    slug: 'used-40ft-shipping-container-for-sale',
    metaTitle: 'Used 40ft Shipping Container for Sale: Price and Specs',
    metaDescription: `Used 40ft shipping container for sale, cargo worthy, est. ${used40.priceRange} before delivery. Check specs, inspection points and clearance, then get a quote.`,
    h1: 'Used 40ft Shipping Container for Sale',
    category: 'Buying guide',
    excerpt: `Our used 40ft cargo worthy container has an estimated yard price of ${used40.priceRange}. See what you get, what to check and how to order it delivered.`,
    image: '/images/blog/used-40ft-container-yard-hero.webp',
    imageAlt: 'Stacked shipping containers in a container yard, where used 40ft containers are sourced',
    published: '2026-12-28',
    updated: '2027-01-02',
    primaryKeyword: 'used 40ft shipping container for sale',
    keywords: ['used 40 foot shipping container', 'cargo worthy 40ft container', '40ft storage container', 'used 40ft container dimensions'],
    intro: [
      `If you want a used 40ft shipping container for sale, ours is a standard cargo worthy dry van with an estimated yard price of ${used40.priceRange}. Delivery is quoted separately from your zip code.`,
      'This guide sets out the measurements, what cargo worthy means, how a 40ft unit compares with the alternatives and what your site needs before the truck arrives.',
    ],
    sections: [
      {
        h2: 'What you get in a used 40ft container',
        table: {
          caption: 'Specifications of the used 40ft cargo worthy dry van',
          head: ['Specification', used40.title],
          rows: [
            ['Estimated yard price', used40.priceRange],
            ['Outside dimensions', used40.dimensionsExt],
            ['Inside dimensions', used40.dimensionsInt],
            ['Cubic capacity', used40.cubicCapacity],
            ['Maximum payload', used40.weightCapacity],
            ['Empty weight', used40.tareWeight],
            ['Floor', used40.flooring],
          ],
        },
        after: [`Order the [${used40.title}](/inventory/${used40.id}) online, or see every size on our [40ft shipping containers for sale](/40ft-shipping-containers-for-sale) page.`],
        cta: { heading: 'Get your delivered price', text: 'Send your zip code. We add freight from the closest of our five US depots and reply within 2 business hours.', button: 'Quote a used 40ft', unit: used40.title },
      },
      {
        h2: 'What cargo worthy means',
        paragraphs: [
          'A cargo worthy container is structurally sound for ocean export (CSC certifiable) or for commercial storage. Each unit gets a gasket, roof and floor inspection before it leaves the yard, and it is guaranteed wind and watertight.',
          'It is a used box, so expect dents, surface rust and old paint. If looks matter, a one-trip unit is the better buy.',
        ],
        image: {
          src: '/images/blog/40ft-container-side-doors.webp',
          alt: 'The long side of a gray 40ft shipping container fitted with two steel doors and a window',
          caption: 'A 40ft container gives a long side wall for doors and windows.',
        },
      },
      {
        h2: 'Check these on delivery',
        list: [
          'Both cargo doors open, close and lock.',
          'Door seals sit flat with no splits.',
          'No daylight shows through the roof or walls with the doors shut.',
          'The floor is solid, with no soft spots or strong chemical smell.',
          'The corner castings are intact and the box sits level.',
        ],
      },
      {
        h2: 'One 40ft, two 20ft or a high cube',
        table: {
          caption: 'Estimated yard prices compared',
          head: ['Option', 'Estimated yard price', 'Best for'],
          rows: [
            [{ text: used40.title, href: `/inventory/${used40.id}` }, used40.priceRange, 'Most storage for the money'],
            [{ text: 'Two used 20ft containers', href: `/inventory/${used20.id}` }, '$3,500 – $4,500', 'Splitting stock or using two spots'],
            [{ text: hc40.title, href: `/inventory/${hc40.id}` }, hc40.priceRange, 'Tall items and conversions'],
          ],
        },
        after: ['Short on space? Check the [20 foot container price](/blog/20-foot-container-price).', 'Freight differs by option, so ask for landed prices. Read more about the [used 20ft container](/blog/used-20ft-shipping-container-for-sale) or the [high cube shipping container for sale](/blog/high-cube-shipping-container-for-sale).', 'Also searching by the other name? See our [used conex box for sale](/blog/used-conex-box-for-sale) guide.'],
      },
      {
        h2: 'Delivery clearance and base',
        paragraphs: [
          `A 40ft container needs ${CLEARANCE_40} at the drop site. Check gates, wires and tree limbs on the way in.`,
          'Set it on firm, level compacted gravel, concrete piers or railroad ties under each corner. Standard in-stock units typically deliver within 2 to 5 business days.',
        ],
        image: {
          src: '/images/blog/40ft-container-on-site.webp',
          alt: 'A brown 40ft shipping container with a window and door placed on a level paved pad',
          caption: 'A level, firm pad keeps the doors working.',
        },
      },
      {
        h2: 'How to order',
        numbered: [
          'Add the container to your quote, or use the form below.',
          'Enter your delivery zip code.',
          'We reply with a landed quote, freight included.',
          'After you accept, we email payment details and schedule delivery once payment clears.',
        ],
        cta: { heading: 'Ready to order?', text: 'Tell us where it is going and we will price it delivered.', button: 'Get a free quote', unit: used40.title },
      },
    ],
    faqs: [
      { q: 'How much is a used 40ft shipping container?', a: `Our used 40ft cargo worthy container has an estimated yard price of ${used40.priceRange}. Delivery is extra and depends on your zip code.` },
      { q: 'Is a used 40ft container watertight?', a: 'Yes. Our cargo worthy 40ft unit is guaranteed wind and watertight and gets a gasket, roof and floor inspection before release.' },
      { q: 'What are the inside dimensions?', a: `Inside it measures ${used40.dimensionsInt}, with ${used40.cubicCapacity} of capacity.` },
      { q: 'How much room does delivery need?', a: `Allow ${CLEARANCE_40}.` },
    ],
    relatedIds: [used40.id, hc40.id, used20.id],
    relatedPages: ['40ft-shipping-containers-for-sale', 'shipping-container-prices', 'shipping-containers-for-sale-near-me'],
    formUnits: [used40.title, hc40.title, used20.title, 'Not sure yet, please advise'],
  },
  {
    slug: '40-foot-shipping-container-price',
    metaTitle: '40 Foot Shipping Container Price: Used, New and Reefer',
    metaDescription: `40 foot shipping container price: used cargo worthy ${used40.priceRange}, new high cube ${hc40.priceRange}. Compare open top, reefer and office prices.`,
    h1: '40 Foot Shipping Container Price',
    category: 'Price guide',
    excerpt: `A 40 foot shipping container price runs from ${used40.priceRange} used to ${reefer40.priceRange} for a new reefer, before delivery. Compare every type.`,
    image: '/images/blog/40ft-container-price-hero.webp',
    imageAlt: 'A black 40 foot shipping container with glass sliding doors in a gravel yard',
    published: '2026-12-28',
    updated: '2026-12-28',
    primaryKeyword: '40 foot shipping container price',
    keywords: ['40ft shipping container price', 'used 40 foot container cost', '40ft high cube price', '40ft reefer container price'],
    intro: [
      `The 40 foot shipping container price starts at an estimated ${used40.priceRange} for a used cargo worthy unit. A new one-trip high cube is ${hc40.priceRange}, and specialty units cost more.`,
      'These are yard prices before delivery. Below you can compare each type, see what moves the price and request a landed quote for your zip code.',
    ],
    sections: [
      {
        h2: '40ft container prices by type',
        table: {
          caption: 'Estimated yard prices for 40ft containers',
          head: ['Container', 'Condition', 'Estimated yard price'],
          rows: [
            [{ text: used40.title, href: `/inventory/${used40.id}` }, 'Used', used40.priceRange],
            [{ text: hc40.title, href: `/inventory/${hc40.id}` }, 'One-trip', hc40.priceRange],
            [{ text: openTop40.title, href: `/inventory/${openTop40.id}` }, 'New', openTop40.priceRange],
            [{ text: reefer40.title, href: `/inventory/${reefer40.id}` }, 'New', reefer40.priceRange],
          ],
        },
        after: ['Compare 20ft prices too on our [shipping container sizes and prices](/shipping-container-prices) page.'],
        cta: { heading: 'Want the delivered figure?', text: 'Send your zip code and the type you need. We reply within 2 business hours.', button: 'Quote a 40ft', unit: used40.title },
      },
      {
        h2: 'What changes the price',
        list: [
          'Condition: one-trip units cost more than used cargo worthy units.',
          'Height: a high cube adds one foot.',
          'Type: open top and refrigerated units cost more than dry vans.',
          'Distance from the depot to your site.',
          'Modifications such as doors, windows, insulation and power.',
        ],
        after: ['For the used option in detail, read our guide to a [used 40ft shipping container for sale](/blog/used-40ft-shipping-container-for-sale).'],
      },
      {
        h2: 'Delivery is quoted separately',
        paragraphs: [
          'We ship from Los Angeles / Long Beach, Houston, Chicago, Port Newark / New York and Seattle / Tacoma, and quote freight from the closest one. Your quote shows the container and freight as one landed price.',
          `The truck needs ${CLEARANCE_40}. If your site is tighter than that, tell us before you order.`,
        ],
      },
      {
        h2: '40ft container office prices',
        paragraphs: [
          `A finished 40ft office is a complete build, not a bare box. The [${office40.title}](/inventory/${office40.id}) starts at ${price(office40)} and the [${splitOffice40.title}](/inventory/${splitOffice40.id}) at ${price(splitOffice40)}. See all [shipping container offices for sale](/shipping-container-offices-for-sale).`,
        ],
        image: {
          src: '/images/blog/40ft-container-office-build.webp',
          alt: 'A light blue 40 foot container build with two windows and a central sliding door',
          caption: 'A finished 40ft build costs far more than an empty container.',
        },
      },
      {
        h2: '40ft container home prices',
        paragraphs: [
          `One bedroom 40ft homes include the [${alpine.title}](/inventory/${alpine.id}) from ${price(alpine)}. Larger multi-unit homes combine containers, such as the [${horseshoe.title}](/inventory/${horseshoe.id}) from ${price(horseshoe)}. Our guide to [shipping container homes prices](/blog/shipping-container-homes-prices) compares more models.`,
        ],
        image: {
          src: '/images/blog/multi-unit-container-home.webp',
          alt: 'A U-shaped home made from black shipping containers with a patio and palm trees',
          caption: `${horseshoe.title} joins one 40ft and two 20ft containers.`,
        },
        cta: { heading: 'Pricing a bigger project?', text: 'Describe your plan and we will quote it.', button: 'Get a free quote', unit: 'Office, home or custom build' },
      },
    ],
    faqs: [
      { q: 'How much does a 40 foot shipping container cost?', a: `Estimated yard prices are ${used40.priceRange} used cargo worthy and ${hc40.priceRange} for a new one-trip high cube, before delivery.` },
      { q: 'What is the cheapest 40ft container?', a: `The used cargo worthy dry van, at an estimated ${used40.priceRange}.` },
      { q: 'How much is a 40ft refrigerated container?', a: `Our new 40ft high cube reefer has an estimated yard price of ${reefer40.priceRange}.` },
      { q: 'Is delivery included in the price?', a: 'No. Freight is quoted from the closest depot to your zip code and shown with the container as one landed price.' },
    ],
    relatedIds: [used40.id, hc40.id, reefer40.id, openTop40.id],
    relatedPages: ['shipping-container-prices', '40ft-shipping-containers-for-sale', 'shipping-containers-for-sale-near-me'],
    formUnits: [used40.title, hc40.title, openTop40.title, reefer40.title, 'Office, home or custom build'],
  },
  {
    slug: 'one-trip-shipping-container',
    metaTitle: 'One Trip Shipping Container for Sale: 20ft and 40ft Prices',
    metaDescription: `One trip shipping container for sale: 20ft est. ${std20.priceRange}, 40ft high cube ${hc40.priceRange}. See what you get, how it compares and get a free quote.`,
    h1: 'One Trip Shipping Container for Sale',
    category: 'Buying guide',
    excerpt: `A one trip shipping container has made a single ocean voyage. Ours start at an estimated ${std20.priceRange} for a 20ft. See what you get and how to order.`,
    image: '/images/blog/one-trip-20ft-container-hero.webp',
    imageAlt: 'A clean beige 20ft shipping container with cargo doors and an added side door',
    published: '2026-12-30',
    updated: '2026-12-30',
    primaryKeyword: 'one trip shipping container',
    keywords: ['one trip container for sale', 'new one trip 20ft container', 'one trip high cube', 'one trip vs used container'],
    intro: [
      `A one trip shipping container is built, loaded once, shipped to the US and then sold. Our 20ft standard one trip unit has an estimated yard price of ${std20.priceRange}, and the 40ft high cube is ${hc40.priceRange}. Delivery is quoted separately.`,
      'It is the closest thing to a new container. This guide shows the two sizes, what you pay extra for compared with used stock and how to order.',
    ],
    sections: [
      {
        h2: 'One trip container sizes and prices',
        table: {
          caption: 'Our one trip containers compared',
          head: ['Specification', '20ft standard', '40ft high cube'],
          rows: [
            ['Estimated yard price', std20.priceRange, hc40.priceRange],
            ['Inside dimensions', std20.dimensionsInt, hc40.dimensionsInt],
            ['Cubic capacity', std20.cubicCapacity, hc40.cubicCapacity],
            ['Maximum payload', std20.weightCapacity, hc40.weightCapacity],
            ['Floor', std20.flooring, hc40.flooring],
          ],
        },
        after: [`Order the [${std20.title}](/inventory/${std20.id}) or the [${hc40.title}](/inventory/${hc40.id}) online.`],
        cta: { heading: 'Get a delivered price', text: 'Send your zip code. We add freight from the closest of our five US depots and reply within 2 business hours.', button: 'Quote a one trip unit', unit: std20.title },
      },
      {
        h2: 'What you get with a one trip unit',
        list: [
          'A single ocean voyage from the factory, with near-zero structural wear.',
          'A factory-welded steel lockbox on the 20ft unit for padlock protection.',
          '14-gauge Corten anti-corrosion steel on the 20ft unit.',
          'Forklift pockets and ISO corner castings on the 40ft high cube.',
        ],
        image: {
          src: '/images/blog/container-inspection-interior.webp',
          alt: 'The open doors and clean wooden floor inside a shipping container',
          caption: 'Check the floor, seals and doors on arrival.',
        },
      },
      {
        h2: 'One trip vs used',
        table: {
          caption: '20ft estimated yard prices by condition',
          head: ['Condition', 'Estimated yard price', 'Choose it when'],
          rows: [
            [{ text: 'One trip', href: `/inventory/${std20.id}` }, std20.priceRange, 'Looks and long life matter, or you plan a conversion'],
            [{ text: 'Used wind & watertight', href: `/inventory/${used20.id}` }, used20.priceRange, 'You need dry storage at the lowest price'],
          ],
        },
        after: ['Saving money instead? Read about a [used 20ft shipping container for sale](/blog/used-20ft-shipping-container-for-sale). Browse all sizes on our [20ft shipping containers for sale](/20ft-shipping-containers-for-sale) page.'],
      },
      {
        h2: 'A good base for conversions',
        paragraphs: [
          'Fresh steel and paint make a one trip box a clean starting point for doors, windows, insulation and power. Our fabrication bays can fit these before delivery. See [shipping container offices for sale](/shipping-container-offices-for-sale).',
        ],
        image: {
          src: '/images/blog/container-conversion-mini-split.webp',
          alt: 'A green shipping container fitted with glazed double doors and a mini-split air conditioner',
          caption: 'A finished conversion with doors and climate control.',
        },
      },
      {
        h2: 'How to order',
        numbered: [
          'Add the unit to your quote, or use the form below.',
          'Enter your delivery zip code.',
          'We reply with a landed quote, freight included.',
          'After you accept, we email payment details and schedule delivery once payment clears.',
        ],
        cta: { heading: 'Ready to order?', text: 'Tell us the size and where it is going.', button: 'Get a free quote', unit: hc40.title },
      },
    ],
    faqs: [
      { q: 'What does one trip mean for a shipping container?', a: 'The container made a single loaded ocean voyage from the factory before being sold, so it has very little wear.' },
      { q: 'How much is a 20ft one trip container?', a: `Its estimated yard price is ${std20.priceRange}, before delivery.` },
      { q: 'Is a one trip container the same as new?', a: 'It is nearly new. It has carried one load, so it can show light handling marks.' },
      { q: 'How much room does a 20ft delivery need?', a: `Allow ${CLEARANCE_20}.` },
    ],
    relatedIds: [std20.id, hc40.id, used20.id],
    relatedPages: ['20ft-shipping-containers-for-sale', '40ft-shipping-containers-for-sale', 'shipping-container-prices'],
    formUnits: [std20.title, hc40.title, used20.title, 'Not sure yet, please advise'],
  },
  {
    slug: '20-foot-container-price',
    metaTitle: '20 Foot Container Price: Used, One Trip, Reefer and Office',
    metaDescription: `20 foot container price: used ${used20.priceRange}, one trip ${std20.priceRange}. Compare refrigerated and office prices and get a free delivered quote.`,
    h1: '20 Foot Container Price',
    category: 'Price guide',
    excerpt: `A 20 foot container price starts at an estimated ${used20.priceRange} used, before delivery. Compare one trip, refrigerated and office units.`,
    image: '/images/blog/20ft-container-price-hero.webp',
    imageAlt: 'A black 20 foot container with windows and a door loaded on a flatbed trailer for delivery',
    published: '2026-12-30',
    updated: '2026-12-30',
    primaryKeyword: '20 foot container price',
    keywords: ['20ft shipping container price', '20ft container cost', 'used 20 foot container price', '20ft container office price'],
    intro: [
      `The 20 foot container price starts at an estimated ${used20.priceRange} for a used wind & watertight unit. A one trip unit is ${std20.priceRange}, and refrigerated or finished units cost more.`,
      'These are yard prices before delivery. Compare the types below, then send us your zip code for a landed quote.',
    ],
    sections: [
      {
        h2: '20ft container prices by type',
        table: {
          caption: 'Estimated prices for 20ft containers',
          head: ['Container', 'Condition', 'Estimated price'],
          rows: [
            [{ text: used20.title, href: `/inventory/${used20.id}` }, 'Used', used20.priceRange],
            [{ text: std20.title, href: `/inventory/${std20.id}` }, 'One trip', std20.priceRange],
            [{ text: reefer20.title, href: `/inventory/${reefer20.id}` }, 'Used', reefer20.priceRange],
            [{ text: office20.title, href: `/inventory/${office20.id}` }, 'New', office20.priceRange],
          ],
        },
        after: ['For bigger boxes, see the [40 foot shipping container price](/blog/40-foot-shipping-container-price). All sizes are on our [shipping container sizes and prices](/shipping-container-prices) page.'],
        cta: { heading: 'Want it delivered?', text: 'Send your zip code and the type you need. We reply within 2 business hours.', button: 'Quote a 20ft', unit: used20.title },
      },
      {
        h2: 'What changes the price',
        list: [
          'Condition: one trip units cost more than used units.',
          'Type: refrigerated units cost more than dry vans.',
          'Fit-out: doors, windows, insulation and power add to the price.',
          'Distance from the nearest depot to your site.',
        ],
        after: ['Weighing condition? Compare a [one trip shipping container](/blog/one-trip-shipping-container) with used stock.'],
      },
      {
        h2: 'Delivery and site space',
        paragraphs: [
          'We quote freight from the closest of our five US depots: Los Angeles / Long Beach, Houston, Chicago, Port Newark / New York and Seattle / Tacoma.',
          `A 20ft delivery needs ${CLEARANCE_20}.`,
        ],
      },
      {
        h2: '20ft container office prices',
        paragraphs: [
          `Larger fitted builds are priced as complete offices. The [${splitOffice20.title}](/inventory/${splitOffice20.id}) starts at ${price(splitOffice20)} and the [${office20build.title}](/inventory/${office20build.id}) at ${price(office20build)}. See [shipping container offices for sale](/shipping-container-offices-for-sale).`,
        ],
        image: {
          src: '/images/blog/20ft-container-split-office.webp',
          alt: 'A light gray 20 foot container office with a steel door and a barred window',
          caption: `${splitOffice20.title}: workspace and storage in one unit.`,
        },
        cta: { heading: 'Need an office or custom unit?', text: 'Describe the fit-out and we will quote it.', button: 'Get a free quote', unit: 'Office or custom conversion' },
      },
    ],
    faqs: [
      { q: 'How much does a 20 foot container cost?', a: `Estimated yard prices are ${used20.priceRange} used and ${std20.priceRange} one trip, before delivery.` },
      { q: 'How much is a 20ft refrigerated container?', a: `Our used 20ft cold storage unit has an estimated price of ${reefer20.priceRange}.` },
      { q: 'Is delivery included?', a: 'No. Freight is quoted from the closest depot to your zip code and shown with the container as one landed price.' },
      { q: 'What are the inside dimensions of a 20ft container?', a: `Our standard 20ft unit measures ${std20.dimensionsInt} inside.` },
    ],
    relatedIds: [used20.id, std20.id, reefer20.id, office20.id],
    relatedPages: ['shipping-container-prices', '20ft-shipping-containers-for-sale', 'shipping-containers-for-sale-near-me'],
    formUnits: [used20.title, std20.title, reefer20.title, office20.title, 'Office or custom conversion'],
  },
  {
    slug: 'used-conex-box-for-sale',
    metaTitle: 'Used Conex Box for Sale: 20ft and 40ft Prices and Quotes',
    metaDescription: `Used conex box for sale: 20ft est. ${used20.priceRange}, 40ft est. ${used40.priceRange}. Compare sizes, check condition grades and get a free delivered quote.`,
    h1: 'Used Conex Box for Sale',
    category: 'Buying guide',
    excerpt: `A used conex box is a used steel shipping container. Ours start at an estimated ${used20.priceRange} for a 20ft. Compare sizes, check the grade and order online.`,
    image: '/images/blog/used-conex-box-hero.webp',
    imageAlt: 'A navy blue 20ft steel conex box with closed cargo doors in a container yard',
    published: '2027-01-02',
    updated: '2027-01-02',
    primaryKeyword: 'used conex box for sale',
    keywords: ['used conex boxes for sale', 'used conex containers for sale', '20 ft conex box for sale', '40 ft conex box for sale'],
    intro: [
      `Looking for a used conex box for sale? Our 20ft used unit has an estimated yard price of ${used20.priceRange}, and the 40ft used unit is ${used40.priceRange}. Delivery is quoted separately from your zip code.`,
      'Conex box is a common name for a steel shipping container. This guide shows the two used sizes, what each condition grade means and how to order.',
    ],
    sections: [
      {
        h2: 'Used conex boxes for sale by size',
        table: {
          caption: 'Our used conex containers compared',
          head: ['Specification', '20ft used', '40ft used'],
          rows: [
            ['Estimated yard price', used20.priceRange, used40.priceRange],
            ['Condition grade', 'Wind & watertight', 'Cargo worthy'],
            ['Inside dimensions', used20.dimensionsInt, used40.dimensionsInt],
            ['Cubic capacity', used20.cubicCapacity, used40.cubicCapacity],
            ['Maximum payload', used20.weightCapacity, used40.weightCapacity],
            ['Empty weight', used20.tareWeight, used40.tareWeight],
          ],
        },
        after: [`Order the [${used20.title}](/inventory/${used20.id}) or the [${used40.title}](/inventory/${used40.id}) online.`],
        cta: { heading: 'Get a delivered price', text: 'Send your zip code. We add freight from the closest of our five US depots and reply within 2 business hours.', button: 'Quote a used conex', unit: used20.title },
      },
      {
        h2: '20 ft conex box for sale',
        paragraphs: [
          `A 20ft box holds ${used20.cubicCapacity} and fits a single parking space. Its door seals are lubricated and alignment tested before dispatch. It suits tools, household storage and small job sites. See all [20ft shipping containers for sale](/20ft-shipping-containers-for-sale).`,
          'For a deeper look at this size, read our [used 20ft shipping container](/blog/used-20ft-shipping-container-for-sale) guide, which has an inspection checklist.',
        ],
        image: {
          src: '/images/blog/conex-box-open-doors.webp',
          alt: 'A gray steel shipping container with its doors open showing a wooden floor',
          caption: 'Open the doors on arrival and check the floor, seals and roof.',
        },
      },
      {
        h2: '40 ft conex box for sale',
        paragraphs: [
          `A 40ft box holds ${used40.cubicCapacity}, about twice the space of a 20ft. It gets a gasket, roof and floor inspection before it leaves the yard. See all [40ft shipping containers for sale](/40ft-shipping-containers-for-sale), or read the [used 40ft shipping container](/blog/used-40ft-shipping-container-for-sale) guide.`,
        ],
      },
      {
        h2: 'Which condition grade to buy',
        list: [
          'Wind & watertight: guaranteed leak-free for ground storage.',
          'Cargo worthy: passes structural inspection and holds a valid CSC plate.',
          'One trip: a single voyage from the factory, if looks matter more than price.',
        ],
        after: [`A [${std20.title}](/inventory/${std20.id}) in one trip condition is ${std20.priceRange}. Read about the [one trip shipping container](/blog/one-trip-shipping-container), or compare the [used shipping container cost](/blog/used-shipping-container-cost).`],
      },
      {
        h2: 'Turn a conex box into more than storage',
        paragraphs: [
          'Doors, windows, insulation and power can be added by our fabrication bays before delivery. See [shipping container offices for sale](/shipping-container-offices-for-sale).',
        ],
        image: {
          src: '/images/blog/conex-box-roof-deck.webp',
          alt: 'A blue shipping container converted with a side door, windows and a roof railing',
          caption: 'A modified container is priced as a complete build.',
        },
      },
      {
        h2: 'How to order and take delivery',
        numbered: [
          'Add the unit to your quote, or use the form below.',
          'Enter your delivery zip code.',
          'We reply with a landed quote, freight included.',
          'After you accept, we email payment details and schedule delivery once payment clears.',
        ],
        after: [`A 20ft delivery needs ${CLEARANCE_20}. A 40ft delivery needs ${CLEARANCE_40}.`],
        cta: { heading: 'Ready to order?', text: 'Tell us the size and where it is going.', button: 'Get a free quote', unit: used40.title },
      },
    ],
    faqs: [
      { q: 'What is a conex box?', a: 'It is a common name for a steel shipping container, used for storage, job sites and conversions.' },
      { q: 'How much is a used conex box?', a: `Estimated yard prices are ${used20.priceRange} for a 20ft and ${used40.priceRange} for a 40ft, before delivery.` },
      { q: 'Are used conex boxes watertight?', a: 'Our 20ft used unit is guaranteed wind and watertight, and so is our cargo worthy 40ft unit.' },
      { q: 'Can you deliver a used conex box near me?', a: 'We quote freight to your zip code from the closest of our depots in Los Angeles / Long Beach, Houston, Chicago, Port Newark / New York and Seattle / Tacoma.' },
    ],
    relatedIds: [used20.id, used40.id, std20.id],
    relatedPages: ['20ft-shipping-containers-for-sale', '40ft-shipping-containers-for-sale', 'shipping-containers-for-sale-near-me'],
    formUnits: [used20.title, used40.title, std20.title, 'Not sure yet, please advise'],
  },
  {
    slug: 'used-shipping-container-cost',
    metaTitle: 'Used Shipping Container Cost: 20ft, 40ft and Reefer Prices',
    metaDescription: `Used shipping container cost: 20ft est. ${used20.priceRange}, 40ft est. ${used40.priceRange}, used 20ft reefer ${reefer20.priceRange}. Get a free delivered quote.`,
    h1: 'Used Shipping Container Cost',
    category: 'Price guide',
    excerpt: `The used shipping container cost starts at an estimated ${used20.priceRange} for a 20ft. Compare sizes, see what raises the price and get a landed quote.`,
    image: '/images/blog/used-container-cost-hero.webp',
    imageAlt: 'A turquoise shipping container with a white door and two barred windows on a lawn',
    published: '2027-01-02',
    updated: '2027-01-02',
    primaryKeyword: 'used shipping container cost',
    keywords: ['used shipping container price', 'used shipping container prices', 'how much is a used shipping container', 'used container price'],
    intro: [
      `The used shipping container cost starts at an estimated ${used20.priceRange} for a 20ft wind & watertight unit and ${used40.priceRange} for a 40ft cargo worthy unit. These are yard prices before delivery.`,
      'Below you can compare used containers side by side, see how they differ from new ones and request a delivered figure for your zip code.',
    ],
    sections: [
      {
        h2: 'Used shipping container prices by type',
        table: {
          caption: 'Estimated prices for our used containers',
          head: ['Container', 'Grade or use', 'Estimated price'],
          rows: [
            [{ text: used20.title, href: `/inventory/${used20.id}` }, 'Wind & watertight storage', used20.priceRange],
            [{ text: used40.title, href: `/inventory/${used40.id}` }, 'Cargo worthy', used40.priceRange],
            [{ text: reefer20.title, href: `/inventory/${reefer20.id}` }, 'Used cold storage', reefer20.priceRange],
          ],
        },
        cta: { heading: 'Want the delivered figure?', text: 'Send your zip code and the type you need. We reply within 2 business hours.', button: 'Quote a used unit', unit: used20.title },
      },
      {
        h2: 'How much more is a 40ft than a 20ft?',
        paragraphs: [
          `Comparing our estimates, the used 40ft is ${used40.priceRange} against ${used20.priceRange} for the used 20ft. That is a difference of a few hundred dollars for about twice the space (${used40.cubicCapacity} against ${used20.cubicCapacity}).`,
          'Check that your site can take the longer truck before choosing on price alone. Our [40 foot shipping container price](/blog/40-foot-shipping-container-price) and [20 foot container price](/blog/20-foot-container-price) guides cover each size.',
        ],
        image: {
          src: '/images/blog/used-container-long-side.webp',
          alt: 'A dark gray 40 foot container with a roof railing and spiral stairs on a concrete pad',
          caption: 'A longer container needs a longer delivery approach.',
        },
      },
      {
        h2: 'Used compared with new',
        table: {
          caption: 'Used against one trip estimated yard prices',
          head: ['Size', 'Used', 'One trip'],
          rows: [
            ['20ft standard', used20.priceRange, std20.priceRange],
            ['40ft', `${used40.priceRange} (standard height)`, `${hc40.priceRange} (high cube)`],
          ],
        },
        after: [`New options: the [${std20.title}](/inventory/${std20.id}) and the [${hc40.title}](/inventory/${hc40.id}). Read about the [one trip shipping container](/blog/one-trip-shipping-container).`],
      },
      {
        h2: 'What raises or lowers the price',
        list: [
          'Grade: cargo worthy units carry a valid CSC plate.',
          'Type: refrigerated units cost far more than dry vans.',
          'Changes such as doors, windows, insulation and power.',
          'Distance from the depot to your site, which sets the freight.',
        ],
        after: ['See the full range on our [shipping container sizes and prices](/shipping-container-prices) page, or browse our [used conex box for sale](/blog/used-conex-box-for-sale) guide.'],
        image: {
          src: '/images/blog/used-container-duplex.webp',
          alt: 'A black container conversion with a timber front, glass sliding door and hanging ferns',
          caption: 'A fitted conversion costs far more than an empty used box.',
        },
      },
      {
        h2: 'Get your delivered cost',
        numbered: [
          'Pick a container from the table or the cards on this page.',
          'Add it to your quote, or use the form below.',
          'Enter your delivery zip code.',
          'We reply with the container and freight as one landed price.',
        ],
        cta: { heading: 'Know what you will pay', text: 'A free quote shows the delivered cost before you commit.', button: 'Get a free quote', unit: used40.title },
      },
    ],
    faqs: [
      { q: 'How much is a used shipping container?', a: `Estimated yard prices are ${used20.priceRange} for a used 20ft and ${used40.priceRange} for a used 40ft, before delivery.` },
      { q: 'What is the cheapest used container you sell?', a: `The used 20ft wind & watertight unit, at an estimated ${used20.priceRange}.` },
      { q: 'How much is a used refrigerated container?', a: `Our used 20ft cold storage unit has an estimated price of ${reefer20.priceRange}.` },
      { q: 'Is delivery included in the price?', a: 'No. Freight is quoted from the closest depot to your zip code and shown with the container as one landed price.' },
    ],
    relatedIds: [used20.id, used40.id, reefer20.id, std20.id],
    relatedPages: ['shipping-container-prices', '20ft-shipping-containers-for-sale', '40ft-shipping-containers-for-sale'],
    formUnits: [used20.title, used40.title, reefer20.title, std20.title, 'Not sure yet, please advise'],
  },
];

export const blogPath = (slug: string) => `/blog/${slug}`;
export const getPost = (slug: string) => BLOG_POSTS.find((p) => p.slug === slug);

export const wordCount = (post: BlogPost) => {
  const parts: string[] = [...post.intro];
  for (const s of post.sections) {
    parts.push(s.h2, ...(s.paragraphs ?? []), ...(s.list ?? []), ...(s.numbered ?? []), ...(s.after ?? []));
    if (s.table) parts.push(...s.table.head, ...s.table.rows.flat().map((c) => (typeof c === 'string' ? c : c.text)));
  }
  for (const f of post.faqs) parts.push(f.q, f.a);
  return parts.join(' ').split(/\s+/).filter(Boolean).length;
};
export const readMinutes = (post: BlogPost) => Math.max(3, Math.round(wordCount(post) / 200));
export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
