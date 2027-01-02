# Keyword map

Source: Semrush Keyword Magic Tool, US database, December 2026. Selection rule: KD under 25, monthly volume above 100, mostly commercial and transactional intent.
Volume is monthly US searches; KD is keyword difficulty (0 to 100). One primary keyword per page; secondary keywords are variants used naturally in the title, description, headings and body of the same page.

This file lives in `docs/` and is never deployed.

## Page assignments

| Page | URL | Primary keyword (vol / KD) | Secondary keywords |
|---|---|---|---|
| Home | `/` | shipping container for sale (9.9K / 20) | used shipping containers for sale (4.4K / 22), shipping container for sale near me (1.6K / 24), shipping containers for sale used (720 / 16), modified shipping containers for sale (320 / 18) |
| Inventory | `/inventory` | used shipping containers for sale (4.4K / 22) | shipping containers for sale used (720 / 16), used shipping containers for sale near me (1.0K / 14) |
| 20ft | `/20ft-shipping-containers-for-sale` | 20ft shipping container for sale (1.3K / 21) | 20 foot shipping container for sale (720 / 7), 20ft shipping containers for sale (590 / 23), 20 foot ... near me (720 / 21), 20ft ... near me (390 / 6), 20 foot shipping containers for sale (320 / 20), 20ft used shipping container for sale (260 / 15) |
| 40ft | `/40ft-shipping-containers-for-sale` | 40 foot shipping container for sale (1.0K / 12) | 40' shipping container for sale (880 / 15), shipping containers for sale 40ft (480 / 15), 40 foot shipping containers for sale (390 / 14), 40ft shipping containers for sale (320 / 12), shipping container 40 ft for sale (320 / 11), 40 ft shipping containers for sale (260 / 6), high cube shipping container for sale (210 / 6) |
| Refrigerated | `/refrigerated-shipping-containers-for-sale` | refrigerated shipping container for sale (480 / 20) | refrigerated shipping containers for sale (140 / 9), refrigerator shipping containers (140 / 8) |
| Offices | `/shipping-container-offices-for-sale` | shipping container office (2.9K / 21) | shipping container office for sale (480 / 9), shipping container offices for sale (320 / 17) |
| Homes | `/shipping-container-homes-for-sale` | shipping container home for sale (320 / 22) | shipping container homes prices (390 / 2), shipping container homes for sale near me (210 / 23) |
| Prices | `/shipping-container-prices` | shipping container sizes and prices (480 / 0) | ship container price (390 / 0), shipping container homes prices (390 / 2) |
| Near me | `/shipping-containers-for-sale-near-me` | shipping container for sale near me (1.6K / 24) | used shipping containers for sale near me (1.0K / 14), ship containers for sale near me (210 / 1) |
| Houston | `/shipping-containers-for-sale-houston` | shipping containers for sale houston (390 / 3) | in houston (320 / 9), houston tx (210 / 7) |
| Chicago | `/shipping-containers-for-sale-chicago` | shipping containers for sale chicago (320 / 3) | ohio (320 / 11), cincinnati (210 / 4), mn (210 / 9) |
| Los Angeles | `/shipping-containers-for-sale-los-angeles` | shipping containers for sale los angeles (260 / 10) | phoenix (260 / 20), san diego (260 / 6) |
| Newark / New York | `/shipping-containers-for-sale-newark-new-york` | shipping containers for sale in newark (390 / 7) | in new york city (320 / 15), jersey city (320 / 4), nj (260 / 3), used ... nj (260 / 4), new ... new jersey (210 / 4), philadelphia (390 / 6), allentown (320 / 3), bridgeport (260 / 5) |
| Services | `/services` | modified shipping containers for sale (320 / 18) | custom shipping container office |
| Contact | `/contact` | shipping container price quote | buy shipping container near me |
| Product pages | `/inventory/[id]` | "{product} shipping container for sale" | size + condition + type phrasing in title, H1, meta and image alt |

## Excluded by the KD under 25 rule (valuable, not targeted)

- shipping containers for sale (27.1K / 43), shipping container homes (22.2K / 38), shipping container homes for sale (5.4K / 35), shipping containers for sale near me (5.4K / 45), new shipping containers for sale (1.3K / 45), second hand shipping containers for sale (1.3K / 31), 20 ft shipping container for sale (480 / 25), 40 ft shipping container for sale (720 / 25), shipping container price (1.6K / 27).
- Re-check after the pages above rank: these are the next tier.

## Not targeted because we do not sell the product

- 10ft shipping container for sale and variants (880 + 480 + 390 + 320 + 210 / KD under 16): inventory has no 10ft containers. Adding 10ft stock would unlock about 3,000 searches a month.
- 53 ft shipping container for sale (210 / 11), small shipping containers for sale (590 / 31).
- Reefer parts (about 20 searches a month or fewer): too small to build pages for.
- Seattle: the depot has no landing page because no Seattle keyword data was pulled.

## Informational keywords (blog candidates, KD under 25)

- building plans shipping container homes (2.4K / 6), shipping container home designs and plans (2.4K / 20), plans shipping container homes (1.6K / 21).

## On-page rules applied

- Title 50 to 62 characters, primary keyword first. Meta description about 150 to 160 characters with the primary and one secondary keyword.
- Exactly one H1 per page containing the primary keyword. H2s carry secondary keywords.
- Image alt text names the size, condition, type and "for sale".
- Each landing page has a FAQPage and BreadcrumbList JSON-LD block, 3 FAQs, and internal links to related pages and the inventory.
- No fabricated claims: prices, dimensions, dispatch times and coverage all come from the site's own data.

## Blog (buying guides, transactional intent)

Each post owns one primary keyword that no other page targets, so they do not compete with the landing pages. Every post links to the landing pages and products it supports, and those pages link back.

| Post | URL | Primary keyword (vol / KD) | Secondary keywords | Supports |
|---|---|---|---|---|
| 3 Bedroom Shipping Container Homes for Sale | `/blog/3-bedroom-shipping-container-homes-for-sale` | 3 bedroom shipping container homes for sale (880 / 1) | 3 bedroom container home, multi-unit container home for sale | Container homes landing page |
| Shipping Container Sheds for Sale | `/blog/shipping-container-sheds-for-sale` | shipping container sheds for sale (210 / 6) | metal shipping containers for sale (260 / 4), steel shipping containers for sale | 20ft landing page |
| Insulated Shipping Containers for Sale | `/blog/insulated-shipping-containers-for-sale` | insulated shipping containers for sale (210 / 11) | insulated shipping container, spray foam shipping container | Offices and refrigerated landing pages |
| Used 20ft Shipping Container for Sale | `/blog/used-20ft-shipping-container-for-sale` | used 20ft shipping container for sale (260 / 15) | used 20 foot shipping container, wind and watertight container | 20ft landing page |
| Refrigerated Containers: New vs Used | `/blog/refrigerated-shipping-containers-new-vs-used` | refrigerated shipping containers (320 / 21) | refrigerator shipping containers (140 / 8), reefer container | Refrigerated landing page |
| High Cube Shipping Container for Sale | `/blog/high-cube-shipping-container-for-sale` | high cube shipping container for sale (210 / 6) | 40ft high cube container, high cube container dimensions | 40ft landing page |
| Shipping Container Homes Prices | `/blog/shipping-container-homes-prices` | shipping container homes prices (390 / 2) | shipping container home cost, 20ft container home price | Container homes landing page |
| Used 40ft Shipping Container for Sale | `/blog/used-40ft-shipping-container-for-sale` | used 40ft shipping container for sale (390 / 0) | used 40 foot shipping container, cargo worthy 40ft container | 40ft landing page |
| 40 Foot Shipping Container Price | `/blog/40-foot-shipping-container-price` | 40 foot shipping container price (720 / 5) | 40ft shipping container price, 40ft high cube price | Prices and 40ft landing pages |
| One Trip Shipping Container for Sale | `/blog/one-trip-shipping-container` | one trip shipping container (480 / 0) | one trip container for sale, one trip vs used container | 20ft and 40ft landing pages |
| 20 Foot Container Price | `/blog/20-foot-container-price` | 20 foot container price (210 / 0) | 20ft shipping container price, 20ft container cost | Prices and 20ft landing pages |
| Used Conex Box for Sale | `/blog/used-conex-box-for-sale` | used conex box for sale (1.6K / 0) | used conex boxes for sale (1.6K / 17), used conex containers for sale (1.6K / 9), 20 ft conex box for sale (320 / 14), 40 ft conex box for sale (210 / 0) | 20ft and 40ft landing pages |
| Used Shipping Container Cost | `/blog/used-shipping-container-cost` | used shipping container cost (720 / 16) | used shipping container price (720 / 16), how much is a used shipping container (590 / 17), used container price (70 / 5) | Prices landing page |

Where a blog post now owns a keyword listed as secondary on a page in the table above, the post has it.

The 40ft posts onward use OpenSEO (DataForSEO) US figures pulled 28 December 2026; the other rows use Semrush, so volumes are not directly comparable. Also checked and unused: container office for sale (1.0K / 0, too close to the offices page), cargo worthy shipping container (260 / 0).

Next post ideas from the keyword research: shipping container home plans and designs (2.4K / 6 to 20, informational), used vs one-trip containers.
