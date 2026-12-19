import React from 'react';
import Link from 'next/link';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { BLOG_POSTS, BlogPost, BlogSection, TableCell, blogPath, formatDate, readMinutes } from '../data/blog';
import { CONTAINERS, CONTAINER_BUILDS } from '../data/containers';
import { getLanding, landingPath } from '../data/landing';
import { ContainerCard } from '../components/ContainerCard';
import { BuildCard } from '../components/BuildCard';
import { ResilientImage } from '../components/ResilientImage';
import { QuoteButton } from '../components/QuoteButton';
import { PHONE_DISPLAY, PHONE_TEL, WHATSAPP_URL } from '../data/contact';

// Turns [text](/path) into internal links so posts can link to products and landing pages.
function Inline({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\((\/[^)]*)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(
      <Link key={m.index} href={m[2]} className="font-semibold text-[#0A2342] underline decoration-[#ED8936] underline-offset-2 hover:text-[#B45309]">
        {m[1]}
      </Link>
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
}

function Cell({ cell }: { cell: TableCell }) {
  return typeof cell === 'string' ? (
    <>{cell}</>
  ) : (
    <Link href={cell.href} className="font-semibold text-[#0A2342] underline decoration-[#ED8936] underline-offset-2 hover:text-[#B45309]">
      {cell.text}
    </Link>
  );
}

function Section({ s }: { s: BlogSection }) {
  return (
    <section className="mt-10">
      <h2 className="font-display font-bold text-2xl text-[#0A2342] text-balance">{s.h2}</h2>
      {s.paragraphs?.map((p) => (
        <p key={p} className="mt-3 text-[#4A5568] leading-relaxed">
          <Inline text={p} />
        </p>
      ))}
      {s.table && (
        <div className="mt-5 overflow-x-auto bg-white border border-slate-200 rounded-lg">
          <table className="w-full text-sm text-left">
            <caption className="sr-only">{s.table.caption}</caption>
            <thead>
              <tr className="text-xs uppercase tracking-wider text-slate-500 border-b border-slate-200">
                {s.table.head.map((h) => (
                  <th key={h} scope="col" className="px-4 py-3 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 align-top">
              {s.table.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) =>
                    j === 0 ? (
                      <th key={j} scope="row" className="px-4 py-3 font-semibold text-[#0A2342]">
                        <Cell cell={cell} />
                      </th>
                    ) : (
                      <td key={j} className="px-4 py-3 text-[#4A5568]">
                        <Cell cell={cell} />
                      </td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {s.list && (
        <ul className="mt-4 space-y-2 list-disc pl-5 text-[#4A5568] leading-relaxed marker:text-[#ED8936]">
          {s.list.map((li) => (
            <li key={li}>
              <Inline text={li} />
            </li>
          ))}
        </ul>
      )}
      {s.numbered && (
        <ol className="mt-4 space-y-2 list-decimal pl-5 text-[#4A5568] leading-relaxed marker:font-semibold marker:text-[#0A2342]">
          {s.numbered.map((li) => (
            <li key={li}>
              <Inline text={li} />
            </li>
          ))}
        </ol>
      )}
      {s.after?.map((p) => (
        <p key={p} className="mt-4 text-[#4A5568] leading-relaxed">
          <Inline text={p} />
        </p>
      ))}
    </section>
  );
}

export const BlogPostView: React.FC<{ post: BlogPost }> = ({ post }) => {
  const containers = post.relatedIds.map((id) => CONTAINERS.find((c) => c.id === id)).filter(Boolean) as typeof CONTAINERS;
  const builds = post.relatedIds.map((id) => CONTAINER_BUILDS.find((b) => b.id === id)).filter(Boolean) as typeof CONTAINER_BUILDS;
  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug);

  return (
    <>
      <section className="bg-[#0A2342] text-white py-10 sm:py-14 border-b border-slate-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-300 mb-4 flex-wrap">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <Link href="/blog" className="hover:text-white">Blog</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-white">{post.h1}</span>
          </nav>
          <p className="text-xs font-semibold text-[#B45309] uppercase tracking-wider mb-2">{post.category}</p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-balance">{post.h1}</h1>
          <p className="mt-4 text-xs text-slate-300">
            By US Container Solutions · Published <time dateTime={post.published}>{formatDate(post.published)}</time>
            {post.updated !== post.published && (
              <>
                {' '}
                · Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
              </>
            )}{' '}
            · {readMinutes(post)} min read
          </p>
        </div>
      </section>

      <article className="bg-[#F8FAFC] py-10 sm:py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="aspect-[16/9] w-full rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
            <ResilientImage
              src={post.image}
              alt={post.imageAlt}
              fallbackLabel={post.h1}
              className="w-full h-full object-cover"
              priority
              sizes="(min-width: 768px) 768px, 100vw"
            />
          </div>

          <div className="mt-8 space-y-4 text-lg text-[#1B2320] leading-relaxed">
            {post.intro.map((p) => (
              <p key={p}>
                <Inline text={p} />
              </p>
            ))}
          </div>

          {post.sections.map((s) => (
            <Section key={s.h2} s={s} />
          ))}

          {(containers.length > 0 || builds.length > 0) && (
            <section className="mt-12">
              <h2 className="font-display font-bold text-2xl text-[#0A2342]">Units mentioned in this guide</h2>
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {containers.map((c) => (
                  <ContainerCard key={c.id} container={c} />
                ))}
                {builds.map((b) => (
                  <BuildCard key={b.id} build={b} />
                ))}
              </div>
            </section>
          )}

          <section className="mt-12">
            <h2 className="font-display font-bold text-2xl text-[#0A2342]">Frequently asked questions</h2>
            <div className="mt-5 space-y-3">
              {post.faqs.map((f) => (
                <details key={f.q} className="group bg-white border border-slate-200 rounded-lg">
                  <summary className="flex items-center justify-between gap-4 px-5 py-4 cursor-pointer list-none font-semibold text-sm text-[#0A2342]">
                    <span>{f.q}</span>
                    <ChevronDown className="w-4 h-4 shrink-0 text-[#B45309] transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="px-5 pb-4 text-sm text-[#4A5568] leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className="mt-12 rounded-xl bg-[#0A2342] text-white p-6 sm:p-8">
            <h2 className="font-display font-bold text-2xl text-balance">Ready for a delivered price?</h2>
            <p className="mt-2 text-slate-300 text-sm sm:text-base leading-relaxed">
              Send your delivery zip code and the unit you want. We reply with a landed quote, freight included.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <QuoteButton className="px-5 py-3 bg-[#ED8936] hover:bg-[#dd7824] text-[#0A2342] text-sm font-semibold rounded-md cursor-pointer">
                Request a Quote
              </QuoteButton>
              <a href={PHONE_TEL} className="px-5 py-3 bg-white/10 hover:bg-white/20 border border-white/30 text-sm font-semibold rounded-md font-mono-tabular">
                Call {PHONE_DISPLAY}
              </a>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="px-5 py-3 bg-white/10 hover:bg-white/20 border border-white/30 text-sm font-semibold rounded-md">
                WhatsApp Us
              </a>
            </div>
          </section>

          <section className="mt-12">
            <h2 className="font-display font-bold text-xl text-[#0A2342]">Keep reading and browsing</h2>
            <ul className="mt-4 grid sm:grid-cols-2 gap-3 text-sm">
              {post.relatedPages.map((slug) => {
                const p = getLanding(slug);
                return p ? (
                  <li key={slug}>
                    <Link href={landingPath(slug)} className="block px-4 py-3 bg-white border border-slate-200 rounded-md font-semibold text-[#0A2342] hover:border-[#0A2342]">
                      {p.h1}
                    </Link>
                  </li>
                ) : null;
              })}
              {otherPosts.map((p) => (
                <li key={p.slug}>
                  <Link href={blogPath(p.slug)} className="block px-4 py-3 bg-white border border-slate-200 rounded-md font-semibold text-[#0A2342] hover:border-[#0A2342]">
                    Guide: {p.h1}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>
    </>
  );
};
