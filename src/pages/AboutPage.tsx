import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { IMAGES, LEADERSHIP_TEAM, TRUSTPILOT_REVIEWS } from '../data/containers';
import { PageSEO } from '../components/PageSEO';
import { ResilientImage } from '../components/ResilientImage';

const CORE_VALUES = [
  {
    number: '01',
    title: 'Integrity',
    description:
      'Every container quote lists exact yard grade, structural plate status, and all-in delivery cost up front—zero hidden depot lift fees or bait-and-switch unit grades.',
  },
  {
    number: '02',
    title: 'Speed',
    description:
      'Direct contracts with maritime carriers across LA, Houston, New York, Chicago, and Seattle let us dispatch stocked units within 2 to 5 business days nationwide.',
  },
  {
    number: '03',
    title: 'Quality',
    description:
      'Before any container is loaded onto a truck, certified yard inspectors verify door gaskets, marine bamboo flooring, roof weld integrity, and CSC safety compliance.',
  },
];

const REVIEW_CATEGORIES = ['All', 'Delivery', 'Used Units', 'Modifications'] as const;

export const AboutPage: React.FC = () => {
  const [reviewFilter, setReviewFilter] = useState<(typeof REVIEW_CATEGORIES)[number]>('All');

  const visibleReviews =
    reviewFilter === 'All'
      ? TRUSTPILOT_REVIEWS
      : TRUSTPILOT_REVIEWS.filter((r) => r.category === reviewFilter);

  return (
    <>
      <PageSEO
        title="About US Container Solutions | 50,000+ Containers Delivered Since 2010"
        description="Founded in 2010, US Container Solutions has delivered over 50,000 new, used, and custom-modified shipping containers across the US. Read verified Trustpilot reviews."
        keywords="about US Container Solutions, shipping container supplier reviews, Trustpilot shipping containers"
      />

      {/* Page Header */}
      <section className="bg-[#0A2342] text-white py-12 sm:py-16 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#ED8936] uppercase tracking-wider mb-2">
            Our Heritage &amp; Standards
          </p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-balance">
            Built on Maritime Logistics Precision
          </h1>
          <p className="text-slate-300 mt-2 max-w-2xl text-sm sm:text-base leading-relaxed">
            Founded in 2010, US Container Solutions has delivered over 50,000 units to contractors, logistics operators, farms, and retailers across all 50 states.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-semibold text-[#ED8936] uppercase tracking-wider">
                  Our Story
                </p>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0A2342] text-balance">
                  From Single Port Brokerage to Five National Intermodal Hubs
                </h2>
                <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
                  Founded in 2010, US Container Solutions has delivered over 50,000 units by eliminating the fragmented broker markups that used to plague industrial container buying. Starting out of a single terminal yard in Houston, our team built direct purchasing agreements with global shipping lines to secure factory one-trip and inspected cargo-worthy equipment straight off the vessel.
                </p>
                <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed">
                  Today, we operate full-service inventory depots and steel modification bays spanning Los Angeles, Houston, New York, Chicago, and Seattle—combining institutional-grade structural inspection with transparent, GPS-tracked tilt-bed delivery.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200">
                <div>
                  <p className="font-mono-tabular font-bold text-2xl sm:text-3xl text-[#0A2342]">50,000+</p>
                  <p className="text-xs text-[#4A5568] mt-1">Units Delivered Since 2010</p>
                </div>
                <div>
                  <p className="font-mono-tabular font-bold text-2xl sm:text-3xl text-[#0A2342]">98.4%</p>
                  <p className="text-xs text-[#4A5568] mt-1">On-Time Dispatch Rate</p>
                </div>
                <div>
                  <p className="font-mono-tabular font-bold text-2xl sm:text-3xl text-[#0A2342]">5 Hubs</p>
                  <p className="text-xs text-[#4A5568] mt-1">Coast-to-Coast Depots</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[320px] rounded-lg overflow-hidden border border-slate-200">
                <ResilientImage
                  src={IMAGES.heroTerminal}
                  alt="US Container Solutions intermodal port yard operations"
                  fallbackLabel="US Container Solutions Port Operations"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#ED8936] uppercase tracking-wider mb-1">
              Operating Principles
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0A2342]">
              Our Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {CORE_VALUES.map((val) => (
              <div
                key={val.title}
                className="bg-white border border-slate-200 rounded-lg p-7 space-y-3"
              >
                <span className="font-mono-tabular text-sm font-bold text-[#ED8936] block">
                  {val.number}
                </span>
                <h3 className="font-display font-bold text-xl text-[#0A2342]">
                  {val.title}
                </h3>
                <p className="text-sm text-[#4A5568] leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold text-[#ED8936] uppercase tracking-wider mb-1">
              Executive Leadership
            </p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0A2342]">
              The Team Behind Every Dispatch
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {LEADERSHIP_TEAM.map((leader) => (
              <article
                key={leader.name}
                className="border border-slate-200 rounded-lg p-6 bg-[#F8FAFC] flex flex-col justify-between space-y-4"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div
                      aria-hidden="true"
                      className="w-14 h-14 rounded-md bg-[#0A2342] text-[#ED8936] font-display font-bold text-lg flex items-center justify-center shrink-0"
                    >
                      {leader.initials}
                    </div>
                    <div>
                      <h3 className="font-display font-bold text-lg text-[#0A2342]">
                        {leader.name}
                      </h3>
                      <p className="text-xs font-semibold text-[#4A5568]">{leader.role}</p>
                    </div>
                  </div>
                  <p className="text-sm text-[#4A5568] leading-relaxed">{leader.bio}</p>
                </div>
                <p className="text-xs font-mono-tabular text-[#0A2342] pt-3 border-t border-slate-200">
                  {leader.tenure}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Trustpilot Reviews */}
      <section id="reviews" className="py-16 sm:py-20 bg-[#F8FAFC] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="inline-flex items-center gap-1.5 font-display font-bold text-base text-[#0A2342]">
                  <span className="w-5 h-5 bg-[#00B67A] text-white flex items-center justify-center text-xs rounded-[2px]">
                    ★
                  </span>
                  <span>Trustpilot</span>
                </span>
                <span className="text-xs text-[#4A5568]">·</span>
                <span className="text-xs font-mono-tabular font-semibold text-[#0A2342]">
                  4.9 / 5.0 Excellent (1,428 Verified Reviews)
                </span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#0A2342] text-balance">
                Verified Customer Reviews
              </h2>
            </div>

            {/* Category Filter Tabs */}
            <div className="flex flex-wrap gap-1.5 bg-white border border-slate-200 p-1 rounded-md">
              {REVIEW_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setReviewFilter(cat)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer whitespace-nowrap ${
                    reviewFilter === cat
                      ? 'bg-[#0A2342] text-white'
                      : 'text-[#4A5568] hover:text-[#0A2342]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {visibleReviews.map((review) => (
              <article
                key={review.id}
                className="bg-white border border-slate-200 rounded-lg p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-1" aria-label={`${review.rating} out of 5 stars on Trustpilot`}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span
                          key={star}
                          className="w-5 h-5 bg-[#00B67A] text-white flex items-center justify-center text-xs font-bold rounded-[2px]"
                          aria-hidden="true"
                        >
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="text-xs text-[#4A5568] font-mono-tabular">
                      {review.date}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-base text-[#0A2342]">
                    {review.headline}
                  </h3>
                  <p className="text-sm text-[#4A5568] leading-relaxed">
                    “{review.quote}”
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div>
                    <p className="font-semibold text-[#0A2342]">
                      {review.author} — {review.role}
                    </p>
                    <p className="text-[#4A5568] inline-flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-[#ED8936]" />
                      <span>
                        {review.company} · {review.location}
                      </span>
                    </p>
                  </div>
                  <span className="font-mono-tabular text-[#0A2342] font-medium">
                    {review.unitPurchased}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#ED8936] hover:bg-[#dd7824] text-[#0A2342] font-semibold text-sm rounded-md transition-colors"
            >
              <span>Request Your Delivered Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
