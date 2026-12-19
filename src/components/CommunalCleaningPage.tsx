import React from 'react';
import {
  BUSINESS_INFO,
  COMMUNAL_BENEFITS,
  COMMUNAL_CHECKLIST,
  COMMUNAL_PHOTO_PROOF_ITEMS,
  resolveAssetPath,
} from '../data/siteData';

interface CommunalCleaningPageProps {
  onRequestProposal: () => void;
  onBackHome: () => void;
}

export const CommunalCleaningPage: React.FC<CommunalCleaningPageProps> = ({
  onRequestProposal,
  onBackHome,
}) => {
  const heroImage = resolveAssetPath('public/assets/aistudio/public/images/communal-area-cleaning.jpeg');

  return (
    <div className="bg-white">
      {/* ==================== HERO ==================== */}
      <section className="relative overflow-hidden bg-slate-900 text-white py-16 md:py-24">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(at 80% 10%, rgba(13, 148, 136, 0.28) 0px, transparent 50%), radial-gradient(at 10% 85%, rgba(2, 132, 199, 0.22) 0px, transparent 50%)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          {/* Breadcrumb */}
          <nav className="mb-8 text-xs sm:text-sm text-slate-300 flex items-center gap-2" aria-label="Breadcrumb">
            <button
              type="button"
              onClick={onBackHome}
              className="hover:text-teal-300 transition cursor-pointer"
            >
              Home
            </button>
            <span className="text-slate-500">/</span>
            <span className="text-teal-300 font-medium">Communal Area &amp; Block Management Cleaning</span>
          </nav>

          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 bg-teal-500/15 border border-teal-400/30 text-teal-300 text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
                <span className="w-2 h-2 rounded-full bg-teal-400" />
                Bristol &amp; South Wales • HMOs, Flats &amp; Block Management
              </div>

              <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white mb-6">
                Communal Area &amp; Block Management Cleaning
              </h1>

              <p className="text-lg text-slate-300 max-w-2xl mb-8 leading-relaxed">
                Dependable, fully insured communal cleaning designed for property managers, letting agents, landlords, and block management agencies. Every visit is logged in real time with mandatory{' '}
                <strong className="text-white">same-day photographic proof</strong> for complete audit peace of mind.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-10">
                <button
                  type="button"
                  onClick={onRequestProposal}
                  className="inline-flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-base px-8 py-4 rounded-full shadow-lg shadow-teal-500/20 transition cursor-pointer"
                >
                  Request a Tailored Proposal
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-base px-7 py-4 rounded-full transition"
                >
                  <svg className="w-5 h-5 text-teal-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Call {BUSINESS_INFO.phoneDisplay}
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-800 text-sm text-slate-300">
                <div className="flex items-center gap-2.5">
                  <svg className="w-5 h-5 text-teal-400 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>8:30 a.m. – 5:00 p.m. Visits</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <svg className="w-5 h-5 text-teal-400 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>Same-Day Photo Proof</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <svg className="w-5 h-5 text-teal-400 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <span>£2M Public Liability Cover</span>
                </div>
              </div>
            </div>

            {/* Hero Featured Image */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border border-slate-700/80 shadow-2xl bg-slate-800">
                <img
                  src={heroImage}
                  alt="Communal Area and Block Management Cleaning"
                  className="w-full h-[320px] sm:h-[380px] object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/60 to-transparent p-6">
                  <div className="flex items-center gap-2 text-teal-300 text-xs font-semibold uppercase tracking-wider mb-1">
                    <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                    Verified Attendance Logging
                  </div>
                  <p className="font-heading font-bold text-white text-base">
                    Accountability built into every single scheduled visit.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== LIVE LOGGING & SAME-DAY PHOTO PROOF ==================== */}
      <section className="py-16 md:py-24 bg-teal-50/50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-teal-700 font-semibold text-sm uppercase tracking-wider">
              Our Key Point of Difference
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900 mt-2 mb-4">
              Live Logging &amp; Same-Day Photo Proof
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Every communal clean is logged in real time with timestamps and mandatory{' '}
              <strong className="text-slate-900">same-day photographic proof</strong>—giving block managers, letting agents, and landlords transparent verification for invoice approval and full audit peace of mind.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-7">
            {COMMUNAL_PHOTO_PROOF_ITEMS.map((item, idx) => (
              <div
                key={item.area}
                className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm hover:border-teal-400 hover:shadow-md transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-teal-600 text-white flex items-center justify-center">
                      {idx === 0 && (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      )}
                      {idx === 1 && (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                        </svg>
                      )}
                      {idx === 2 && (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      )}
                    </div>
                    <span className="text-xs font-semibold bg-teal-100 text-teal-800 px-3 py-1 rounded-full">
                      Mandatory Photo Set
                    </span>
                  </div>

                  <h3 className="font-heading text-xl font-bold text-slate-900 mb-2">
                    {item.area}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-5">
                    {item.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-medium bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 5 BENEFITS OF REGULAR COMMUNAL CLEANING ==================== */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mb-12">
            <span className="text-teal-700 font-semibold text-sm uppercase tracking-wider">
              Why It Matters for Your Portfolio
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900 mt-2 mb-3">
              The 5 Benefits of Regular Communal Area Cleaning
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Proactive communal care protects your assets, keeps tenants satisfied, and gives property managers total visibility across every block.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMMUNAL_BENEFITS.map((benefit, index) => (
              <div
                key={benefit.number}
                className={`rounded-2xl border border-slate-200 p-7 bg-slate-50/70 hover:bg-white hover:border-teal-300 hover:shadow-md transition ${
                  index === 4 ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="w-11 h-11 rounded-xl bg-teal-50 text-teal-700 border border-teal-100 flex items-center justify-center">
                    {index === 0 && (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                      </svg>
                    )}
                    {index === 1 && (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    )}
                    {index === 2 && (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    )}
                    {index === 3 && (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      </svg>
                    )}
                    {index === 4 && (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </span>
                  <span className="font-heading font-extrabold text-2xl text-slate-200">
                    {benefit.number}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-bold text-slate-900 mb-2">
                  {benefit.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}

            {/* Highlight Card */}
            <div className="rounded-2xl bg-slate-900 text-white p-7 flex flex-col justify-between border border-slate-800">
              <div>
                <span className="inline-block text-xs font-semibold bg-teal-500/20 text-teal-300 px-3 py-1 rounded-full mb-4">
                  Proactive Issue Flagging
                </span>
                <h3 className="font-heading text-xl font-bold text-white mb-2">
                  Catch Maintenance Issues Early
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  We keep an eye out for leaks, water damage, damp or mould patches, blown communal lighting, and general wear &amp; tear—reporting concerns quickly before they grow costly.
                </p>
              </div>
              <button
                type="button"
                onClick={onRequestProposal}
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-teal-300 hover:text-white transition cursor-pointer"
              >
                Discuss your block schedule &rarr;
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== OUR STANDARDS & CHECKLIST ==================== */}
      <section className="py-16 md:py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-teal-700 font-semibold text-sm uppercase tracking-wider">
              Clear Service Scope
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900 mt-2 mb-3">
              Our Standards &amp; Cleaning Checklist
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Transparent, consistent specifications so property managers and residents know exactly what is completed on every scheduled visit.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COMMUNAL_CHECKLIST.map((section) => (
              <div
                key={section.title}
                className={`rounded-2xl p-7 border shadow-sm ${
                  section.isNotice
                    ? 'bg-amber-50/70 border-amber-200 md:col-span-2 lg:col-span-2'
                    : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2.5 mb-4">
                  <span
                    className={`w-2.5 h-2.5 rounded-full ${
                      section.isNotice ? 'bg-amber-500' : 'bg-teal-600'
                    }`}
                  />
                  <h3 className="font-heading text-lg font-bold text-slate-900">
                    {section.title}
                  </h3>
                </div>
                <ul className="space-y-3">
                  {section.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                      <svg
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          section.isNotice ? 'text-amber-600' : 'text-teal-600'
                        }`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2.5}
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== PROPOSAL CTA BANNER ==================== */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-800 relative overflow-hidden">
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  'radial-gradient(at 90% 20%, rgba(13, 148, 136, 0.35) 0px, transparent 55%)',
              }}
            />
            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <span className="inline-block text-xs font-semibold uppercase tracking-wider text-teal-300 mb-3">
                  Property &amp; Block Managers
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-4">
                  Ready for Reliable, Photo-Verified Communal Cleaning?
                </h2>
                <p className="text-slate-300 text-base leading-relaxed mb-5">
                  Send us your block list, HMO addresses, or preferred cleaning frequency for a clear, tailored proposal covering Bristol &amp; South Wales.
                </p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-200">
                  <a href={BUSINESS_INFO.phoneHref} className="font-semibold hover:text-teal-300 transition">
                    Call: {BUSINESS_INFO.phoneDisplay}
                  </a>
                  <a
                    href={`mailto:${BUSINESS_INFO.email}`}
                    className="font-medium hover:text-teal-300 transition break-all"
                  >
                    Email: {BUSINESS_INFO.email}
                  </a>
                </div>
              </div>

              <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col gap-3">
                <button
                  type="button"
                  onClick={onRequestProposal}
                  className="inline-flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-base px-8 py-4 rounded-full shadow-lg shadow-teal-500/20 transition cursor-pointer"
                >
                  Request a Proposal
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={onBackHome}
                  className="inline-flex items-center justify-center text-sm font-semibold text-slate-300 hover:text-white border border-slate-700 hover:border-slate-500 px-6 py-3 rounded-full transition cursor-pointer"
                >
                  &larr; Back to All Services
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
