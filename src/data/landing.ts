import { CONTAINERS, US_HUBS } from './containers';
import type { BuildGroup, ContainerType } from '../types/container';

export interface LandingFaq {
  q: string;
  a: string;
}

export interface LandingSection {
  h2: string;
  body: string[];
}

export interface LandingPage {
  slug: string;
  kind: 'size' | 'reefer' | 'offices' | 'homes' | 'prices' | 'near-me' | 'city';
  metaTitle: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  intro: string[];
  primaryKeyword: string;
  keywords: string[];
  itemsHeading?: string;
  containerFilter?: { ids?: string[]; size?: '20ft' | '40ft'; type?: ContainerType };
  buildGroups?: BuildGroup[];
  threeBedroomHeading?: string;
  hubId?: string;
  sections: LandingSection[];
  faqs: LandingFaq[];
  related: string[];
  relatedPosts?: string[];
}

const c = (id: string) => {
  const found = CONTAINERS.find((x) => x.id === id);
  if (!found) throw new Error(`landing: unknown container ${id}`);
  return found;
};

const hub = (id: string) => {
  const found = US_HUBS.find((x) => x.id === id);
  if (!found) throw new Error(`landing: unknown hub ${id}`);
  return found;
};

const std20 = c('20ft-std-onetrip');
const used20 = c('20ft-used-wwt');
const hc40 = c('40ft-hc-onetrip');
const used40 = c('40ft-std-used-cw');
const reefer40 = c('40ft-reefer-new');
const reefer20 = c('20ft-reefer-used');
const office20 = c('20ft-custom-office');

const CLEARANCE_20 =
  'A 20ft container needs at least 60 feet of straight-line clearance in front of the drop spot, 12 feet of width and 14 feet of overhead clearance, free of power lines and low branches.';
const CLEARANCE_40 =
  'A 40ft container needs 100 to 110 feet of straight clearance for a safe roll-off, plus the same 12 feet of width and 14 feet of overhead clearance as a 20ft unit.';
const GRADES =
  'One-Trip units make a single cargo voyage from the factory and arrive with fresh paint and a factory lockbox. Cargo Worthy used units pass structural inspection and hold a valid CSC plate. Wind & Watertight used units are guaranteed leak-free for ground storage.';

export const LANDING_PAGES: LandingPage[] = [
  {
    slug: '20ft-shipping-containers-for-sale',
    kind: 'size',
    metaTitle: '20ft Shipping Container for Sale | US Container Solutions',
    metaDescription:
      'Buy a 20ft shipping container for sale: new one-trip and used wind & watertight units from 5 US hubs. Est. yard prices from $1,750. Free delivered quote.',
    h1: '20ft Shipping Containers for Sale',
    eyebrow: '20 Foot Containers · New & Used',
    primaryKeyword: '20ft shipping container for sale',
    keywords: [
      '20 foot shipping container for sale',
      '20ft shipping containers for sale',
      '20 foot shipping container for sale near me',
      '20ft shipping container for sale near me',
      '20 foot shipping containers for sale',
    ],
    intro: [
      'Looking for a 20ft shipping container for sale? We stock new one-trip and used 20 foot containers at five US hubs and deliver to your site by tilt-bed truck. Every unit is graded and priced up front, so you can compare a one-trip container with a used wind & watertight unit before you request a quote.',
      `A standard 20ft container measures ${std20.dimensionsExt} outside and ${std20.dimensionsInt} inside, with a ${std20.weightCapacity} payload and ${std20.cubicCapacity} of cargo space. That is enough for tools, equipment, stock or a small workshop.`,
    ],
    itemsHeading: '20ft containers in stock',
    containerFilter: { size: '20ft' },
    sections: [
      {
        h2: '20 foot shipping container for sale near me',
        body: [
          'If you search for a 20 foot shipping container for sale near me, the answer is the closest of our five hubs: Los Angeles / Long Beach, Houston, Chicago, New York / Newark and Seattle. Standard in-stock units typically deliver within 2 to 5 business days.',
          'Freight is priced from the nearest hub to your delivery zip code, so your quote is a delivered price rather than a yard price you then have to add shipping to.',
        ],
      },
      {
        h2: 'New one-trip or used 20ft shipping containers',
        body: [
          GRADES,
          `Estimated yard prices run ${used20.priceRange} for a used wind & watertight 20ft container and ${std20.priceRange} for a new one-trip unit, before delivery. A used 20ft container is the lowest-cost way to get secure ground storage.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'How much does a 20ft shipping container cost?',
        a: `Estimated yard prices run ${used20.priceRange} for a used wind & watertight 20ft container and ${std20.priceRange} for a new one-trip unit, before delivery. Freight depends on your delivery zip code, so request a quote for a landed price.`,
      },
      {
        q: 'What are the dimensions of a 20ft shipping container?',
        a: `A standard 20ft container is ${std20.dimensionsExt} on the outside and ${std20.dimensionsInt} on the inside, with ${std20.cubicCapacity} of cubic capacity and a ${std20.weightCapacity} maximum payload.`,
      },
      {
        q: 'How much room does the truck need to deliver a 20ft container?',
        a: CLEARANCE_20,
      },
    ],
    related: ['40ft-shipping-containers-for-sale', 'shipping-container-prices', 'shipping-containers-for-sale-near-me'],
    relatedPosts: ['used-conex-box-for-sale', 'one-trip-shipping-container', 'used-20ft-shipping-container-for-sale', 'shipping-container-sheds-for-sale'],
  },
  {
    slug: '40ft-shipping-containers-for-sale',
    kind: 'size',
    metaTitle: '40 Foot Shipping Container for Sale | US Container Solutions',
    metaDescription:
      'Buy a 40 foot shipping container for sale: standard and high cube, new and used, delivered from 5 US hubs. Est. yard prices from $2,150. Get a free quote.',
    h1: '40ft Shipping Containers for Sale',
    eyebrow: '40 Foot Containers · Standard & High Cube',
    primaryKeyword: '40 foot shipping container for sale',
    keywords: [
      "40' shipping container for sale",
      'shipping containers for sale 40ft',
      '40 foot shipping containers for sale',
      '40ft shipping containers for sale',
      'shipping container 40 ft for sale',
      '40 ft shipping containers for sale',
    ],
    intro: [
      'Need a 40 foot shipping container for sale? Our 40ft range covers standard cargo worthy containers, 40ft high cube units, refrigerated reefers and open top containers for tall or heavy equipment. We deliver nationwide from five US hubs.',
      `A 40ft high cube container measures ${hc40.dimensionsExt} outside, with ${hc40.cubicCapacity} of cargo space and a ${hc40.weightCapacity} payload. A standard 40ft container gives the same footprint at a lower price when you do not need the extra foot of height.`,
    ],
    itemsHeading: '40ft containers in stock',
    containerFilter: { size: '40ft' },
    sections: [
      {
        h2: 'High cube shipping container for sale',
        body: [
          `A high cube container is one foot taller than a standard unit, which suits pallet racking, tall machinery and converting a container into a workspace. Our 40ft high cube one-trip container has an estimated yard price of ${hc40.priceRange}.`,
        ],
      },
      {
        h2: 'Used 40ft shipping containers for sale',
        body: [
          `A used 40ft cargo worthy container passes structural inspection and holds a valid CSC plate, with an estimated yard price of ${used40.priceRange}. It is the practical choice for storage, farm use and job sites where appearance matters less than space.`,
          GRADES,
        ],
      },
    ],
    faqs: [
      {
        q: 'How much does a 40ft shipping container cost?',
        a: `Estimated yard prices run ${used40.priceRange} for a used cargo worthy 40ft container and ${hc40.priceRange} for a new one-trip high cube, before delivery. Your quote includes freight from the closest hub to your zip code.`,
      },
      {
        q: 'What is the difference between a 40ft standard and a 40ft high cube container?',
        a: `A high cube container is 9 feet 6 inches tall outside, one foot taller than a standard 40ft unit. That extra interior height helps with tall pallets, racking and conversions, and a standard unit costs less when you do not need it.`,
      },
      {
        q: 'How much clearance does a 40ft container delivery need?',
        a: CLEARANCE_40,
      },
    ],
    related: ['20ft-shipping-containers-for-sale', 'refrigerated-shipping-containers-for-sale', 'shipping-container-prices'],
    relatedPosts: ['used-conex-box-for-sale', 'used-40ft-shipping-container-for-sale', 'high-cube-shipping-container-for-sale'],
  },
  {
    slug: 'refrigerated-shipping-containers-for-sale',
    kind: 'reefer',
    metaTitle: 'Refrigerated Shipping Container for Sale – New & Used',
    metaDescription:
      'Refrigerated shipping container for sale: 40ft high cube reefers and 20ft cold storage units, new and used. Est. yard prices from $7,800. Request a quote.',
    h1: 'Refrigerated Shipping Containers for Sale',
    eyebrow: 'Reefer Containers · Cold Storage',
    primaryKeyword: 'refrigerated shipping container for sale',
    keywords: ['refrigerated shipping containers for sale', 'used refrigerated shipping containers for sale'],
    intro: [
      'A refrigerated shipping container, often called a reefer, is an insulated container with a built-in cooling unit. We sell refrigerated shipping containers for sale in new and used condition for food storage, cold chain logistics and temperature controlled stock.',
      `Our ${reefer40.title} has a stainless steel interior, a food-grade airflow floor and a ThermoKing or Carrier refrigeration unit rated from -20°F to +75°F. For smaller jobs, the ${reefer20.title} gives you dependable cold storage in a 20ft footprint.`,
    ],
    itemsHeading: 'Refrigerated containers in stock',
    containerFilter: { type: 'Refrigerated' },
    sections: [
      {
        h2: 'New and used refrigerated containers',
        body: [
          `Estimated yard prices run ${reefer20.priceRange} for a used 20ft cold storage unit and ${reefer40.priceRange} for a new 40ft high cube reefer, before delivery. Used units are a good fit for static cold storage, while new units suit year-round transport and heavy duty cycles.`,
        ],
      },
      {
        h2: 'Power and installation',
        body: [
          'Reefer containers run on shore power, so plan for a suitable electrical supply at the drop site before delivery. Our 40ft high cube reefer operates on 460V or 230V 3-phase power. Tell us your site details when you request a quote and we will confirm what your location needs.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much does a refrigerated shipping container cost?',
        a: `Estimated yard prices run ${reefer20.priceRange} for a used 20ft refrigerated cold storage unit and ${reefer40.priceRange} for a new 40ft high cube reefer. Delivery is extra and depends on your zip code, so request a quote for a landed price.`,
      },
      {
        q: 'What power does a reefer container need?',
        a: 'Reefer containers need shore power to run the cooling unit. Our 40ft high cube reefer operates on 460V or 230V 3-phase power with a digital telemetry readout, so you should have a matching supply ready at the drop site.',
      },
      {
        q: 'Are used refrigerated containers inspected?',
        a: 'Our refrigerated units are listed with their refrigeration machinery and condition grade, and the new 40ft reefer is pre-trip inspection certified. Ask for the condition details of any used unit when you request your quote.',
      },
    ],
    related: ['40ft-shipping-containers-for-sale', '20ft-shipping-containers-for-sale', 'shipping-container-prices'],
    relatedPosts: ['refrigerated-shipping-containers-new-vs-used', 'insulated-shipping-containers-for-sale'],
  },
  {
    slug: 'shipping-container-offices-for-sale',
    kind: 'offices',
    metaTitle: 'Shipping Container Office for Sale | US Container Solutions',
    metaDescription:
      'Shipping container office for sale: 20ft and 40ft site offices, split-use and double-wide mobile offices, or a custom build. See starting prices and get a quote.',
    h1: 'Shipping Container Offices for Sale',
    eyebrow: 'Container Offices · Site & Mobile',
    primaryKeyword: 'shipping container office',
    keywords: ['shipping container office for sale', 'shipping container offices for sale', 'custom shipping container office'],
    intro: [
      'A shipping container office gives you a finished, climate-ready workspace that arrives on a truck. We sell shipping container offices for sale in 20ft and 40ft sizes, split-use layouts that combine an office with storage, a 40ft by 16ft double-wide mobile office, and fully custom builds designed with our team.',
      'They are popular as job site offices, field command centers, sales offices and extra workspace on a property that cannot easily be built onto. Delivery is by tilt-bed truck from the nearest of our five hubs.',
    ],
    itemsHeading: 'Container offices available',
    containerFilter: { ids: ['20ft-custom-office'] },
    buildGroups: ['Offices'],
    sections: [
      {
        h2: 'Shipping container offices for sale: sizes and layouts',
        body: [
          `Our ${office20.title} starts at an estimated yard price of ${office20.priceRange}. The office range also includes a 20ft standard office, a 20ft split office, a 40ft office, a 40ft split-use office and a 40ft by 16ft double-wide mobile office with two mini-split units.`,
        ],
      },
      {
        h2: 'Custom shipping container office builds',
        body: [
          'If a standard layout does not fit, we can build a custom shipping container office with you. Our Houston and Newark fabrication bays install steel personnel doors, windows, spray-foam insulation, mini-split HVAC and electrical panels before dispatch. Lead time depends on the electrical and HVAC scope, typically 1 to 5 weeks.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much does a shipping container office cost?',
        a: `Our ${office20.title} has an estimated yard price of ${office20.priceRange}. Other office layouts list their starting prices above, and delivery is extra. Request a quote with your zip code for a landed price.`,
      },
      {
        q: 'Can a shipping container office be customized?',
        a: 'Yes. We install steel personnel doors, roll-up doors, dual-pane windows, spray-foam insulation, mini-split HVAC and 100A or 200A breaker panels before the unit ships. Describe what you need in your quote request.',
      },
      {
        q: 'How long does a container office take to build and deliver?',
        a: 'Custom-modified offices typically take 1 to 5 weeks depending on the electrical and HVAC scope, plus delivery time from the hub that builds your unit. We confirm the schedule in your quote.',
      },
    ],
    related: ['shipping-container-homes-for-sale', '20ft-shipping-containers-for-sale', 'shipping-container-prices'],
    relatedPosts: ['insulated-shipping-containers-for-sale'],
  },
  {
    slug: 'shipping-container-homes-for-sale',
    kind: 'homes',
    metaTitle: 'Shipping Container Homes for Sale | US Container Solutions',
    metaDescription:
      'Shipping container homes for sale: 20ft and 40ft models, multi-unit and 3 bedroom container homes. See starting prices and request a delivered quote today.',
    h1: 'Shipping Container Homes for Sale',
    eyebrow: 'Container Homes · 20ft, 40ft & Multi-Unit',
    primaryKeyword: 'shipping container home for sale',
    keywords: [
      'shipping container homes for sale near me',
      'shipping container house for sale',
    ],
    intro: [
      'Browse shipping container homes for sale, from compact 20ft studios and guest houses to 40ft family layouts and multi-unit builds that combine several containers. Each model lists its starting price, bedrooms and sleeping capacity, so you can compare a shipping container home for sale before you speak to us.',
      'Container homes are built from steel shipping containers, finished inside with insulation, flooring, kitchens and bathrooms, and delivered ready to be set on a foundation. Prices are starting prices and vary with options, finishes and delivery.',
    ],
    itemsHeading: 'Container homes by size',
    buildGroups: ['20 ft Homes', '40 ft Homes', 'Multi-Unit Homes'],
    threeBedroomHeading: 'Three-bedroom container home models',
    sections: [
      {
        h2: 'Shipping container homes prices',
        body: [
          'Shipping container homes prices depend on size, layout and finish. A 20ft container home is the entry point, 40ft models add bedrooms and living space, and multi-unit homes join several containers into one larger floor plan. Every listing above shows a starting price in US dollars.',
          'Delivery to your site, foundation work, utility connections and permits are separate from the home itself. Tell us your location in a quote request and we will price delivery from the closest hub.',
        ],
      },
      {
        h2: 'Shipping container homes for sale near me',
        body: [
          'We deliver container homes from our five US hubs in Los Angeles, Houston, Chicago, New York / Newark and Seattle to sites across the country. Check local zoning and building codes for your area before you order, since requirements for container homes vary by city and county.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much does a shipping container home cost?',
        a: 'Container home starting prices vary by model, from compact 20ft homes to large multi-unit builds, and each model above shows its own starting price. Delivery, foundation, utilities and permits are extra. Request a quote for your site.',
      },
      {
        q: 'Do you have 3 bedroom shipping container homes for sale?',
        a: 'Yes. We list three 3 bedroom models: the Marble Falls, the Casey and the two-story Hawthorne. Each is shown above with its starting price and sleeping capacity, and our 3 bedroom container home guide compares them.',
      },
      {
        q: 'Do shipping container homes need a foundation?',
        a: 'Yes. A container home needs a level, stable base such as concrete piers or a slab, and its utilities must be connected on site. Your local building department will confirm the foundation and permit requirements.',
      },
    ],
    related: ['shipping-container-offices-for-sale', '40ft-shipping-containers-for-sale', 'shipping-container-prices'],
    relatedPosts: ['shipping-container-homes-prices', '3-bedroom-shipping-container-homes-for-sale'],
  },
  {
    slug: 'shipping-container-prices',
    kind: 'prices',
    metaTitle: 'Shipping Container Sizes and Prices | US Container Solutions',
    metaDescription:
      'Shipping container sizes and prices: 20ft and 40ft new and used estimated yard prices, plus container office and home starting prices. Get a delivered quote.',
    h1: 'Shipping Container Sizes and Prices',
    eyebrow: 'Price Guide · 20ft & 40ft',
    primaryKeyword: 'shipping container sizes and prices',
    keywords: ['ship container price', 'shipping container price'],
    intro: [
      'This shipping container price guide shows our estimated yard prices for 20ft and 40ft containers in new, used, refrigerated and open top versions. Prices reflect regional yard pickup before delivery is calculated.',
      `A 40 foot shipping container price starts around ${used40.priceRange} for a used cargo worthy unit. A used 20ft container starts around ${used20.priceRange}. Condition grade, size and type are the three things that move the price most.`,
    ],
    sections: [
      {
        h2: 'What affects shipping container prices',
        body: [
          'Condition is the biggest factor: one-trip containers cost more than used cargo worthy units, which cost more than used wind & watertight units. Size, container type such as high cube, refrigerated or open top, and your delivery distance from the nearest hub complete the picture.',
          GRADES,
        ],
      },
      {
        h2: 'Container homes and offices pricing',
        body: [
          'Finished container offices, homes and commercial units are priced as complete builds. Starting prices are listed on each product, and delivery is quoted separately from the closest hub to your site.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much does a 40 foot shipping container cost?',
        a: `Estimated yard prices run ${used40.priceRange} for a used cargo worthy 40ft container and ${hc40.priceRange} for a new one-trip 40ft high cube, before delivery. Freight is quoted from the nearest hub to your zip code.`,
      },
      {
        q: 'What is the price difference between new and used containers?',
        a: `A new one-trip 20ft container is estimated at ${std20.priceRange}, while a used 20ft wind & watertight unit is ${used20.priceRange}. One-trip units have fresh paint and a factory lockbox, and used units trade appearance for a lower price.`,
      },
      {
        q: 'Does the listed price include delivery?',
        a: 'No. Listed prices reflect regional yard pickup. Delivery is calculated from the closest of our five hubs to your delivery zip code, and your quote shows the container and freight together as one landed price.',
      },
    ],
    related: ['20ft-shipping-containers-for-sale', '40ft-shipping-containers-for-sale', 'shipping-container-homes-for-sale'],
    relatedPosts: ['used-shipping-container-cost', '20-foot-container-price', '40-foot-shipping-container-price'],
  },
  {
    slug: 'shipping-containers-for-sale-near-me',
    kind: 'near-me',
    metaTitle: 'Shipping Container for Sale Near Me | 5 US Depots',
    metaDescription:
      'Find a shipping container for sale near me: new and used containers from Houston, Los Angeles, Chicago, New York / Newark and Seattle depots. Get a quote.',
    h1: 'Shipping Containers for Sale Near Me',
    eyebrow: 'Five US Depots · Nationwide Delivery',
    primaryKeyword: 'shipping container for sale near me',
    keywords: ['used shipping containers for sale near me', 'shipping containers near me for sale', 'ship containers for sale near me'],
    intro: [
      'Searching for a shipping container for sale near me? We deliver from five US depots, so the closest one is usually within a day or two of your site. Pick your region below, or send us your zip code and we will quote the nearest depot.',
      'The same range is available at every depot: new one-trip and used 20ft and 40ft containers, refrigerated units, offices and container homes. Standard in-stock units typically deliver within 2 to 5 business days.',
    ],
    sections: [
      {
        h2: 'Used shipping containers for sale near me',
        body: [
          'Used containers are our most-requested option for storage. Wind & Watertight units are guaranteed leak-free for ground storage, and Cargo Worthy units pass structural inspection and hold a valid CSC plate. Ask for the nearest depot stock when you request a quote.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Where are your shipping container depots?',
        a: 'We ship from five US depots: Los Angeles / Long Beach, Houston, Chicago, Port Newark / New York and Seattle / Tacoma. Each depot serves its surrounding region, and we quote from whichever is closest to your delivery address.',
      },
      {
        q: 'Can I pick up a container myself?',
        a: 'Listed prices reflect regional yard pickup before delivery is calculated, so ask us about collection from your nearest depot when you request a quote.',
      },
      {
        q: 'How fast can a container reach me?',
        a: 'Standard in-stock containers typically deliver within 2 to 5 business days from the nearest of our five depots. Custom-modified offices, doors and retail builds take 1 to 5 weeks depending on the work.',
      },
    ],
    related: ['20ft-shipping-containers-for-sale', '40ft-shipping-containers-for-sale', 'shipping-container-prices'],
  },
  {
    slug: 'shipping-containers-for-sale-houston',
    kind: 'city',
    hubId: 'houston',
    metaTitle: 'Shipping Containers for Sale in Houston, TX | New & Used',
    metaDescription:
      'Shipping containers for sale in Houston, TX: new and used 20ft and 40ft containers from our Houston depot, 1–3 business day dispatch. Get a delivered quote.',
    h1: 'Shipping Containers for Sale in Houston, TX',
    eyebrow: 'Houston Bayport Depot',
    primaryKeyword: 'shipping containers for sale houston',
    keywords: ['shipping containers for sale in houston', 'shipping containers for sale houston tx'],
    intro: [
      `We sell new and used shipping containers in Houston, TX from our Houston Bayport depot at ${hub('houston').address}. Standard units dispatch in ${hub('houston').dispatchTime.toLowerCase()}, and the depot serves ${hub('houston').coverageRadius}.`,
      'Houston is also our fabrication hub, so you can buy a plain 20ft or 40ft container or have it fitted out as an office, storage shed or pop-up unit before it leaves the yard.',
    ],
    itemsHeading: 'Containers available from Houston',
    containerFilter: { ids: ['20ft-std-onetrip', '20ft-used-wwt', '40ft-hc-onetrip', '40ft-std-used-cw'] },
    sections: [
      {
        h2: 'Shipping containers for sale in Houston, TX',
        body: [
          'Whether you need a used container for storage on a Gulf Coast job site or a one-trip unit for a business, the Houston depot stocks the full 20ft and 40ft range. Your quote prices freight from Houston to your delivery address.',
        ],
      },
      {
        h2: 'Container modifications in Houston',
        body: [
          'Our Houston fabrication bay installs steel personnel doors, roll-up doors, windows, spray-foam insulation, mini-split HVAC and electrical panels. Modified builds typically take 1 to 5 weeks depending on scope.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How fast can I get a shipping container in Houston?',
        a: `Standard in-stock containers dispatch from the Houston depot in ${hub('houston').dispatchTime.toLowerCase()}, and delivery time depends on your distance from the yard. Modified builds take 1 to 5 weeks.`,
      },
      {
        q: 'Can I buy a used shipping container in Houston?',
        a: `Yes. We sell used 20ft and 40ft containers in Houston as Cargo Worthy or Wind & Watertight. Estimated yard prices start around ${used20.priceRange} for a used 20ft unit and ${used40.priceRange} for a used 40ft unit.`,
      },
      {
        q: 'Do you deliver outside Houston?',
        a: `Yes. The Houston depot serves ${hub('houston').coverageRadius}, and we deliver nationwide from our five depots. Your quote shows the delivered price to your zip code.`,
      },
    ],
    related: ['shipping-containers-for-sale-near-me', '20ft-shipping-containers-for-sale', '40ft-shipping-containers-for-sale'],
  },
  {
    slug: 'shipping-containers-for-sale-chicago',
    kind: 'city',
    hubId: 'chicago',
    metaTitle: 'Shipping Containers for Sale in Chicago, IL | New & Used',
    metaDescription:
      'Shipping containers for sale in Chicago, IL: new and used 20ft and 40ft containers from our Chicago rail depot, 2–4 business day dispatch. Get a free quote.',
    h1: 'Shipping Containers for Sale in Chicago, IL',
    eyebrow: 'Chicago Rail & Intermodal Depot',
    primaryKeyword: 'shipping containers for sale chicago',
    keywords: ['shipping containers for sale ohio', 'shipping containers for sale mn', 'shipping containers for sale cincinnati'],
    intro: [
      `We sell shipping containers in Chicago from our rail and intermodal depot at ${hub('chicago').address}. Standard units dispatch in ${hub('chicago').dispatchTime.toLowerCase()}, serving ${hub('chicago').coverageRadius}.`,
      'Buy a new one-trip container, a used cargo worthy unit or a modified office or storage shed. Your quote prices freight from the Chicago depot to your site.',
    ],
    itemsHeading: 'Containers available from Chicago',
    containerFilter: { ids: ['20ft-std-onetrip', '20ft-used-wwt', '40ft-hc-onetrip', '40ft-std-used-cw'] },
    sections: [
      {
        h2: 'Shipping containers for sale in Chicago and the Midwest',
        body: [
          'The Chicago depot supplies builders, farms, retailers and event teams across the Great Lakes and Upper Midwest. Shipping containers for sale in Ohio, Minnesota and Cincinnati are delivered by tilt-bed truck from this depot, with delivery time depending on your distance.',
        ],
      },
      {
        h2: 'Cold-weather ready containers',
        body: [
          'Midwest winters are hard on stored goods. Insulated and climate-controlled units, including refrigerated containers and modified offices with spray-foam insulation and HVAC, are available on request. Tell us your use in the quote form and we will recommend a unit.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How long does delivery take from the Chicago depot?',
        a: `Standard in-stock units dispatch in ${hub('chicago').dispatchTime.toLowerCase()}. Door-to-door timing depends on how far your site is from the yard, and your quote confirms the schedule.`,
      },
      {
        q: 'Do you sell used shipping containers in Chicago?',
        a: `Yes. Used 20ft and 40ft containers are available as Cargo Worthy or Wind & Watertight, with estimated yard prices from ${used20.priceRange} for a 20ft unit and ${used40.priceRange} for a 40ft unit.`,
      },
      {
        q: 'Do you deliver to Ohio and Minnesota?',
        a: `Yes. The Chicago depot serves ${hub('chicago').coverageRadius}, and we deliver nationwide. Send your zip code and we will quote the closest depot.`,
      },
    ],
    related: ['shipping-containers-for-sale-near-me', '40ft-shipping-containers-for-sale', 'shipping-container-offices-for-sale'],
  },
  {
    slug: 'shipping-containers-for-sale-los-angeles',
    kind: 'city',
    hubId: 'los-angeles',
    metaTitle: 'Shipping Containers for Sale in Los Angeles, CA | New & Used',
    metaDescription:
      'Shipping containers for sale in Los Angeles, CA: new and used 20ft and 40ft containers from our Long Beach depot, 1–3 day dispatch. Get a delivered quote.',
    h1: 'Shipping Containers for Sale in Los Angeles, CA',
    eyebrow: 'LA / Long Beach Intermodal Depot',
    primaryKeyword: 'shipping containers for sale los angeles',
    keywords: ['shipping containers for sale phoenix', 'shipping containers for sale san diego'],
    intro: [
      `We sell shipping containers in Los Angeles from our Long Beach intermodal depot at ${hub('los-angeles').address}. Standard units dispatch in ${hub('los-angeles').dispatchTime.toLowerCase()}, serving ${hub('los-angeles').coverageRadius}.`,
      'As a port-side intermodal yard, Los Angeles is a natural source for new one-trip units as well as used containers for storage and conversion.',
    ],
    itemsHeading: 'Containers available from Los Angeles',
    containerFilter: { ids: ['20ft-std-onetrip', '20ft-used-wwt', '40ft-hc-onetrip', '40ft-std-used-cw'] },
    sections: [
      {
        h2: 'Shipping containers for sale in Los Angeles and Southern California',
        body: [
          'We deliver from Long Beach across Southern California, including San Diego, and east into Arizona and Nevada. Containers for sale in Phoenix and San Diego ship from this depot, and your quote prices freight to your exact zip code.',
        ],
      },
      {
        h2: 'New one-trip and used containers',
        body: [
          GRADES,
          `Estimated yard prices run from ${used20.priceRange} for a used 20ft unit to ${hc40.priceRange} for a new 40ft high cube, before delivery.`,
        ],
      },
    ],
    faqs: [
      {
        q: 'How fast can I get a container in Los Angeles?',
        a: `Standard in-stock containers dispatch from Long Beach in ${hub('los-angeles').dispatchTime.toLowerCase()}. The delivery date depends on your distance from the depot and is confirmed in your quote.`,
      },
      {
        q: 'Do you deliver shipping containers to San Diego and Phoenix?',
        a: `Yes. The Los Angeles depot serves ${hub('los-angeles').coverageRadius}. Send your delivery zip code and we will price freight from Long Beach.`,
      },
      {
        q: 'How much is a used shipping container in Los Angeles?',
        a: `Estimated yard prices start around ${used20.priceRange} for a used wind & watertight 20ft container and ${used40.priceRange} for a used cargo worthy 40ft container, before delivery.`,
      },
    ],
    related: ['shipping-containers-for-sale-near-me', '20ft-shipping-containers-for-sale', 'shipping-container-prices'],
  },
  {
    slug: 'shipping-containers-for-sale-newark-new-york',
    kind: 'city',
    hubId: 'new-york',
    metaTitle: 'Shipping Containers for Sale in Newark & New York',
    metaDescription:
      'Shipping containers for sale in Newark, NJ and New York City: new and used 20ft and 40ft units from Port Newark, 1–3 day dispatch. Get a delivered quote.',
    h1: 'Shipping Containers for Sale in Newark, NJ & New York',
    eyebrow: 'Port Newark / Elizabeth Marine Terminal',
    primaryKeyword: 'shipping containers for sale in newark',
    keywords: [
      'shipping containers for sale in new york city',
      'shipping containers for sale in jersey city',
      'shipping containers for sale in nj',
      'used shipping containers for sale in nj',
      'new shipping containers for sale in new jersey',
      'shipping containers for sale in philadelphia',
      'shipping containers for sale in allentown',
      'shipping containers for sale in bridgeport',
    ],
    intro: [
      `We sell shipping containers in Newark, NJ and New York from our Port Newark depot at ${hub('new-york').address}. Standard units dispatch in ${hub('new-york').dispatchTime.toLowerCase()}, serving the ${hub('new-york').coverageRadius}.`,
      'Buy new one-trip containers, used units for storage, or modified offices and storage sheds finished in our Newark fabrication bay.',
    ],
    itemsHeading: 'Containers available from Newark',
    containerFilter: { ids: ['20ft-std-onetrip', '20ft-used-wwt', '40ft-hc-onetrip', '40ft-std-used-cw'] },
    sections: [
      {
        h2: 'Shipping containers for sale in New Jersey and New York City',
        body: [
          'Whether you need shipping containers for sale in NJ, new containers in New Jersey or a unit delivered to New York City, the Port Newark depot is the closest source. Used and new 20ft and 40ft containers are available, and freight is quoted to your exact address.',
        ],
      },
      {
        h2: 'Delivery across the Northeast and Mid-Atlantic',
        body: [
          'The Newark depot serves the Northeast and Mid-Atlantic corridor, including areas such as Jersey City, Philadelphia, Allentown and Bridgeport. Send your delivery zip code in a quote request and we will confirm the delivered price and timing.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Where do you sell shipping containers in Newark?',
        a: `Our Newark depot is at ${hub('new-york').address}, at Port Newark. Standard in-stock units dispatch in ${hub('new-york').dispatchTime.toLowerCase()}, and we quote delivery from there to your site.`,
      },
      {
        q: 'Do you sell used shipping containers in NJ?',
        a: `Yes. Used 20ft and 40ft containers are available in New Jersey as Cargo Worthy or Wind & Watertight, with estimated yard prices from ${used20.priceRange} for a 20ft unit and ${used40.priceRange} for a 40ft unit.`,
      },
      {
        q: 'Can you deliver a shipping container to New York City?',
        a: `Yes. The Newark depot serves the ${hub('new-york').coverageRadius}. Delivery to a city site depends on street access and truck clearance, so describe the location in your quote request.`,
      },
    ],
    related: ['shipping-containers-for-sale-near-me', '20ft-shipping-containers-for-sale', '40ft-shipping-containers-for-sale'],
  },
];

export const landingPath = (slug: string) => `/${slug}`;
export const getLanding = (slug: string) => LANDING_PAGES.find((p) => p.slug === slug);
export const CITY_LANDINGS = LANDING_PAGES.filter((p) => p.kind === 'city');
export const hubLanding = (hubId: string) => LANDING_PAGES.find((p) => p.hubId === hubId);
