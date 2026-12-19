'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronDown, ChevronRight, MapPin } from 'lucide-react';
import { CONTAINERS, CONTAINER_BUILDS, US_HUBS } from '../data/containers';
import { LandingPage, getLanding, hubLanding, landingPath } from '../data/landing';
import { productPath } from '../data/catalog';
import { blogPath, getPost } from '../data/blog';
import { ContainerCard } from '../components/ContainerCard';
import { BuildCard } from '../components/BuildCard';
import { useQuote } from '../context/QuoteContext';
import { PHONE_DISPLAY, PHONE_TEL } from '../data/contact';

const money = (n: number) => `$${n.toLocaleString('en-US')}`;

export const LandingView: React.FC<{ page: LandingPage }> = ({ page }) => {
  const { openQuoteModal } = useQuote();

  const f = page.containerFilter;
  const containers = f
    ? CONTAINERS.filter(
        (x) =>
          (f.ids ? f.ids.includes(x.id) : true) &&
          (f.size ? x.size === f.size : true) &&
          (f.type ? x.type === f.type : true)
      )
    : [];
  const builds = page.buildGroups ? CONTAINER_BUILDS.filter((b) => page.buildGroups!.includes(b.group)) : [];
  const threeBedroom = page.threeBedroomHeading
    ? builds.filter((b) => b.bedrooms?.startsWith('3') || /3 bedroom/i.test(b.kind))
    : [];
  const mainBuilds = page.kind === 'homes' ? builds.filter((b) => !threeBedroom.includes(b)) : builds;
  const ownHub = page.hubId ? US_HUBS.find((h) => h.id === page.hubId) : undefined;

  const minOf = (group: string) => {
    const prices = CONTAINER_BUILDS.filter((b) => b.group === group && b.fromPrice !== null).map((b) => b.fromPrice as number);
    return prices.length ? Math.min(...prices) : null;
  };

  return (
    <>
      <section className="bg-[#0A2342] text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-300 mb-3 flex-wrap">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/inventory" className="hover:text-white">Inventory</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white">{page.h1}</span>
          </nav>
          <p className="text-xs font-semibold text-[#B45309] uppercase tracking-wider mb-2">{page.eyebrow}</p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-balance">{page.h1}</h1>
          <div className="mt-3 max-w-3xl space-y-3 text-slate-300 text-sm sm:text-base leading-relaxed">
            {page.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => openQuoteModal()}
              className="px-5 py-3 bg-[#ED8936] hover:bg-[#dd7824] text-[#0A2342] text-sm font-semibold rounded-md cursor-pointer"
            >
              Get a Delivered Quote
            </button>
            <a href={PHONE_TEL} className="px-5 py-3 bg-white/10 hover:bg-white/20 border border-white/30 text-sm font-semibold rounded-md font-mono-tabular">
              Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </section>

      {(containers.length > 0 || mainBuilds.length > 0) && (
        <section className="py-12 sm:py-16 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {containers.length > 0 && (
              <div>
                <h2 className="font-display font-bold text-2xl text-[#0A2342]">{page.itemsHeading ?? 'Available now'}</h2>
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {containers.map((x, i) => (
                    <ContainerCard key={x.id} container={x} priority={i === 0} />
                  ))}
                </div>
              </div>
            )}
            {mainBuilds.length > 0 && (
              <div>
                <h2 className="font-display font-bold text-2xl text-[#0A2342]">
                  {page.kind === 'homes' ? page.itemsHeading : 'Container offices available'}
                </h2>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {mainBuilds.map((b, i) => (
                    <BuildCard key={b.id} build={b} priority={i === 0 && containers.length === 0} />
                  ))}
                </div>
              </div>
            )}
            {threeBedroom.length > 0 && (
              <div>
                <h2 className="font-display font-bold text-2xl text-[#0A2342]">{page.threeBedroomHeading}</h2>
                {page.relatedPosts?.[0] && (
                  <p className="mt-2 text-sm text-[#4A5568]">
                    Compare all three in our{' '}
                    <Link href={blogPath(page.relatedPosts[0])} className="font-semibold text-[#0A2342] underline decoration-[#ED8936] underline-offset-2">
                      3 bedroom container home buying guide
                    </Link>
                    .
                  </p>
                )}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {threeBedroom.map((b) => (
                    <BuildCard key={b.id} build={b} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {page.kind === 'prices' && (
        <section className="py-12 sm:py-16 bg-[#F8FAFC]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display font-bold text-2xl text-[#0A2342]">Shipping container prices by size and condition</h2>
            <div className="mt-6 overflow-x-auto bg-white border border-slate-200 rounded-lg">
              <table className="w-full text-sm">
                <caption className="sr-only">Estimated yard prices for shipping containers by size, condition and type</caption>
                <thead>
                  <tr className="text-left text-xs uppercase tracking-wider text-slate-500 border-b border-slate-200">
                    <th scope="col" className="px-4 py-3">Container</th>
                    <th scope="col" className="px-4 py-3">Size</th>
                    <th scope="col" className="px-4 py-3">Condition</th>
                    <th scope="col" className="px-4 py-3">Est. yard price</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {CONTAINERS.map((x) => (
                    <tr key={x.id}>
                      <th scope="row" className="px-4 py-3 text-left font-semibold text-[#0A2342]">
                        <Link href={productPath(x.id)} className="hover:text-[#ED8936]">{x.title}</Link>
                      </th>
                      <td className="px-4 py-3">{x.size}</td>
                      <td className="px-4 py-3">{x.condition}</td>
                      <td className="px-4 py-3 font-mono-tabular">{x.priceRange}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 grid sm:grid-cols-3 gap-4 text-sm">
              {[
                ['Container offices', 'Offices', '/shipping-container-offices-for-sale'],
                ['Container homes', '20 ft Homes', '/shipping-container-homes-for-sale'],
                ['Commercial units', 'Commercial', '/inventory#container-builds'],
              ].map(([label, group, href]) => {
                const min = minOf(group);
                return (
                  <Link key={label} href={href} className="bg-white border border-slate-200 rounded-lg p-4 hover:border-[#0A2342]">
                    <p className="text-xs text-slate-500">{label} from</p>
                    <p className="font-display font-bold text-xl text-[#0A2342] font-mono-tabular">{min ? money(min) : 'Quote'}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {page.sections.map((s, i) => (
        <section key={s.h2} className={`py-12 sm:py-14 border-t border-slate-200 ${i % 2 === 0 ? 'bg-white' : 'bg-[#F8FAFC]'}`}>
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display font-bold text-2xl text-[#0A2342] text-balance">{s.h2}</h2>
            <div className="mt-3 space-y-3 text-[#4A5568] leading-relaxed">
              {s.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </section>
      ))}

      {(page.kind === 'near-me' || page.kind === 'city') && (
        <section className="py-12 sm:py-14 bg-[#F8FAFC] border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display font-bold text-2xl text-[#0A2342]">
              {page.kind === 'city' ? 'This depot and our other US depots' : 'Choose your nearest depot'}
            </h2>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {US_HUBS.map((h) => {
                const target = hubLanding(h.id);
                const isOwn = ownHub?.id === h.id;
                const inner = (
                  <>
                    <MapPin className="w-5 h-5 text-[#B45309]" />
                    <p className="font-display font-bold text-lg text-[#0A2342] mt-3">{h.city}, {h.state}</p>
                    <p className="text-xs text-[#4A5568] mt-1">{h.portName}</p>
                    <p className="text-xs text-[#4A5568] mt-2">Dispatch: {h.dispatchTime}</p>
                    <p className="text-xs text-[#4A5568]">Serves: {h.coverageRadius}</p>
                    {target && !isOwn && (
                      <p className="mt-3 text-xs font-semibold text-[#0A2342] inline-flex items-center gap-1">
                        Containers in {h.city} <ArrowRight className="w-3.5 h-3.5" />
                      </p>
                    )}
                  </>
                );
                return target && !isOwn ? (
                  <Link key={h.id} href={landingPath(target.slug)} className={`bg-white border rounded-lg p-5 hover:border-[#0A2342] border-slate-200`}>
                    {inner}
                  </Link>
                ) : (
                  <div key={h.id} className={`bg-white border rounded-lg p-5 ${isOwn ? 'border-[#ED8936]' : 'border-slate-200'}`}>
                    {inner}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <section className="py-12 sm:py-14 bg-white border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-2xl text-[#0A2342]">Frequently asked questions</h2>
          <div className="mt-6 space-y-3">
            {page.faqs.map((faq) => (
              <details key={faq.q} className="group bg-[#F8FAFC] border border-slate-200 rounded-lg">
                <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none font-semibold text-sm text-[#0A2342]">
                  <span>{faq.q}</span>
                  <ChevronDown className="w-4 h-4 shrink-0 text-[#B45309] transition-transform group-open:rotate-180" />
                </summary>
                <p className="px-5 pb-4 text-sm text-[#4A5568] leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#0A2342] text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-xl">Keep browsing</h2>
          <ul className="mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
            {page.related.map((slug) => {
              const r = getLanding(slug);
              return r ? (
                <li key={slug}>
                  <Link href={landingPath(slug)} className="block px-4 py-3 bg-white/10 hover:bg-white/20 rounded-md">
                    {r.h1}
                  </Link>
                </li>
              ) : null;
            })}
            {(page.relatedPosts ?? []).map((slug) => {
              const p = getPost(slug);
              return p ? (
                <li key={slug}>
                  <Link href={blogPath(slug)} className="block px-4 py-3 bg-white/10 hover:bg-white/20 rounded-md">
                    Guide: {p.h1}
                  </Link>
                </li>
              ) : null;
            })}
            <li>
              <Link href="/inventory" className="block px-4 py-3 bg-white/10 hover:bg-white/20 rounded-md">
                Full container inventory
              </Link>
            </li>
          </ul>
        </div>
      </section>
    </>
  );
};
