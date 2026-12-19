import React, { useEffect, useState } from 'react';
import { CommunalCleaningPage } from './components/CommunalCleaningPage';
import { GallerySection } from './components/GallerySection';
import { ReviewsSection } from './components/ReviewsSection';
import {
  BUSINESS_INFO,
  CORE_SERVICES,
  QUOTE_SERVICE_OPTIONS,
} from './data/siteData';

type RouteView = 'home' | 'communal';

interface QuoteFormData {
  services: string[];
  propertyType: string;
  bedrooms: string;
  frequency: string;
  postcode: string;
  fullName: string;
  email: string;
  phone: string;
  notes: string;
}

const INITIAL_QUOTE: QuoteFormData = {
  services: [],
  propertyType: '',
  bedrooms: '',
  frequency: '',
  postcode: '',
  fullName: '',
  email: '',
  phone: '',
  notes: '',
};

function getRouteFromHash(): RouteView {
  const hash = window.location.hash.toLowerCase();
  if (hash.startsWith('#/communal-cleaning')) {
    return 'communal';
  }
  return 'home';
}

export function App() {
  const [route, setRoute] = useState<RouteView>(() => getRouteFromHash());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedService, setExpandedService] = useState<string | null>(null);

  // Quote Form State
  const [quoteData, setQuoteData] = useState<QuoteFormData>(INITIAL_QUOTE);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submittedQuote, setSubmittedQuote] = useState<QuoteFormData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // Sync route on browser back/forward or manual hash change
  useEffect(() => {
    const onHashChange = () => {
      const nextRoute = getRouteFromHash();
      setRoute(nextRoute);
      if (nextRoute === 'communal') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Navigation helpers (GitHub Pages-safe hash routing)
  const navigateToCommunal = () => {
    setMobileMenuOpen(false);
    setRoute('communal');
    window.location.hash = '#/communal-cleaning';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHomeSection = (sectionId?: string, preselect?: string) => {
    setMobileMenuOpen(false);

    if (preselect) {
      setSubmittedQuote(null);
      setSubmitError('');
      setQuoteData((prev) => ({
        ...prev,
        services: prev.services.includes(preselect)
          ? prev.services
          : [...prev.services, preselect],
        ...(preselect === 'Regular Communal Cleaning' && !prev.propertyType
          ? { propertyType: 'Communal Block' }
          : {}),
      }));
    }

    const wasOnOtherRoute = route !== 'home';
    setRoute('home');

    if (sectionId) {
      window.location.hash = `#/${sectionId}`;
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, wasOnOtherRoute ? 80 : 10);
    } else {
      window.location.hash = '#/';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const toggleServiceSelection = (service: string) => {
    setQuoteData((prev) => {
      const exists = prev.services.includes(service);
      return {
        ...prev,
        services: exists
          ? prev.services.filter((s) => s !== service)
          : [...prev.services, service],
      };
    });
    setFormErrors((prev) => ({ ...prev, services: '' }));
  };

  const handlePostcodeChange = (raw: string) => {
    let val = raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (val.length > 3) {
      val = `${val.slice(0, -3)} ${val.slice(-3)}`;
    }
    setQuoteData((prev) => ({ ...prev, postcode: val }));
  };

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};

    if (quoteData.services.length === 0) {
      errs.services = 'Please select at least one service.';
    }
    if (!quoteData.propertyType) errs.propertyType = 'Please choose a property type.';
    if (!quoteData.bedrooms) errs.bedrooms = 'Please select bedrooms or N/A.';
    if (!quoteData.frequency) errs.frequency = 'Please select frequency.';
    if (!/^[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2}$/i.test(quoteData.postcode.trim())) {
      errs.postcode = 'Enter a valid UK postcode (e.g. BS16 4QG).';
    }
    if (quoteData.fullName.trim().length < 2) {
      errs.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(quoteData.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    const digits = quoteData.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 14) {
      errs.phone = 'Please enter a valid UK phone number.';
    }

    setFormErrors(errs);
    if (Object.keys(errs).length > 0) {
      setSubmitError('Please check the highlighted required fields above.');
      return;
    }

    setIsSubmitting(true);
    setSubmitError('');

    const payload = {
      access_key: '2e077980-e583-4414-a9cc-833ee531d04b',
      subject: `New Quote Request - ${quoteData.fullName} (${quoteData.postcode})`,
      from_name: 'Glisten & Gleam Website',
      replyto: quoteData.email,
      'Services Selected': quoteData.services.join(', '),
      'Property Type': quoteData.propertyType,
      Bedrooms: quoteData.bedrooms,
      Frequency: quoteData.frequency,
      'UK Postcode': quoteData.postcode,
      'Customer Name': quoteData.fullName,
      'Customer Email': quoteData.email,
      'Phone Number': quoteData.phone,
      'Additional Notes': quoteData.notes || 'None provided',
    };

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      console.log('Web3Forms response:', result);

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Web3Forms rejected the submission.');
      }

      setSubmittedQuote(quoteData);
      window.setTimeout(() => {
        document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 50);
    } catch (err) {
      console.error('Quote form error:', err);
      setSubmitError(
        err instanceof Error
          ? `Could not send: ${err.message}`
          : 'Sorry, we could not send your request right now. Please call us or email us directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const buildMailtoLink = (data: QuoteFormData) => {
    const subject = encodeURIComponent(
      `Quote Request - ${data.fullName} (${data.postcode})`
    );
    const body = encodeURIComponent(
      [
        'Hello Glisten & Gleam Cleaning,',
        '',
        'Please find my quote request details below:',
        '',
        `Services Selected: ${data.services.join(', ')}`,
        `Property Type: ${data.propertyType}`,
        `Bedrooms: ${data.bedrooms}`,
        `Frequency: ${data.frequency}`,
        `UK Postcode: ${data.postcode}`,
        `Name: ${data.fullName}`,
        `Email: ${data.email}`,
        `Phone: ${data.phone}`,
        `Additional Notes: ${data.notes || 'None provided'}`,
        '',
        'Thank you!',
      ].join('\n')
    );
    return `mailto:${BUSINESS_INFO.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-700 bg-white antialiased selection:bg-teal-600 selection:text-white">
      {/* ==================== TOP INFO BAR (Desktop) ==================== */}
      <div className="hidden lg:block bg-slate-900 text-slate-300 text-xs border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-teal-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {BUSINESS_INFO.address}
            </span>
            <span className="flex items-center gap-1.5 text-teal-300 font-medium">
              £2M Public Liability Insured
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-white transition">
              {BUSINESS_INFO.email}
            </a>
            <a href={BUSINESS_INFO.phoneHref} className="text-white font-semibold hover:text-teal-300 transition">
              {BUSINESS_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* ==================== STICKY HEADER ==================== */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Brand Logo */}
            <button
              type="button"
              onClick={() => navigateToHomeSection()}
              className="flex items-center gap-3 group text-left cursor-pointer"
            >
              <div className="bg-slate-900 rounded-lg px-2.5 py-1.5 flex items-center justify-center shadow-sm">
                <img
                  src={BUSINESS_INFO.logoSmall}
                  alt="Glisten & Gleam Cleaning Logo"
                  className="h-8 md:h-9 w-auto object-contain"
                />
              </div>
              <div className="leading-tight">
                <span className="block font-heading font-bold text-slate-900 text-base sm:text-lg tracking-tight group-hover:text-teal-700 transition">
                  {BUSINESS_INFO.shortName}
                </span>
                <span className="block text-[11px] uppercase tracking-wider text-teal-700 font-semibold">
                  {BUSINESS_INFO.tagline}
                </span>
              </div>
            </button>

            {/* Desktop Navbar */}
            <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-700" aria-label="Main Navigation">
              <button type="button" onClick={() => navigateToHomeSection('services')} className="hover:text-teal-700 transition cursor-pointer">
                Services
              </button>
              <button
                type="button"
                onClick={navigateToCommunal}
                className={`transition cursor-pointer ${
                  route === 'communal'
                    ? 'text-teal-700 font-bold underline underline-offset-8 decoration-2'
                    : 'hover:text-teal-700'
                }`}
              >
                Communal Cleaning
              </button>
              <button type="button" onClick={() => navigateToHomeSection('gallery')} className="hover:text-teal-700 transition cursor-pointer">
                Our Work
              </button>
              <button type="button" onClick={() => navigateToHomeSection('reviews')} className="hover:text-teal-700 transition cursor-pointer">
                Reviews
              </button>
              <button type="button" onClick={() => navigateToHomeSection('contact')} className="hover:text-teal-700 transition cursor-pointer">
                Contact
              </button>
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden lg:flex items-center gap-3">
              <a href={BUSINESS_INFO.phoneHref} className="text-sm font-semibold text-slate-800 hover:text-teal-700 px-3 py-2 transition">
                {BUSINESS_INFO.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() =>
                  navigateToHomeSection(
                    'quote',
                    route === 'communal' ? 'Regular Communal Cleaning' : undefined
                  )
                }
                className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-sm transition cursor-pointer"
              >
                {route === 'communal' ? 'Request Proposal' : 'Get a Free Quote'}
              </button>
            </div>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center gap-2">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex items-center gap-1 bg-teal-50 text-teal-800 border border-teal-200 px-3 py-1.5 rounded-full text-xs font-bold"
              >
                Call Us
              </a>
              <button
                type="button"
                aria-label="Toggle Menu"
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((open) => !open)}
                className="p-2 rounded-lg text-slate-700 hover:bg-slate-100"
              >
                {mobileMenuOpen ? (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-5 space-y-1.5 shadow-lg">
            <button type="button" onClick={() => navigateToHomeSection('services')} className="block w-full text-left px-3 py-2.5 rounded-lg text-base font-medium text-slate-800 hover:bg-teal-50 hover:text-teal-700">
              Services
            </button>
            <button
              type="button"
              onClick={navigateToCommunal}
              className={`block w-full text-left px-3 py-2.5 rounded-lg text-base font-medium ${
                route === 'communal'
                  ? 'bg-teal-50 text-teal-800 font-bold'
                  : 'text-slate-800 hover:bg-teal-50 hover:text-teal-700'
              }`}
            >
              Communal Cleaning
            </button>
            <button type="button" onClick={() => navigateToHomeSection('gallery')} className="block w-full text-left px-3 py-2.5 rounded-lg text-base font-medium text-slate-800 hover:bg-teal-50 hover:text-teal-700">
              Our Work
            </button>
            <button type="button" onClick={() => navigateToHomeSection('reviews')} className="block w-full text-left px-3 py-2.5 rounded-lg text-base font-medium text-slate-800 hover:bg-teal-50 hover:text-teal-700">
              Reviews
            </button>
            <button type="button" onClick={() => navigateToHomeSection('contact')} className="block w-full text-left px-3 py-2.5 rounded-lg text-base font-medium text-slate-800 hover:bg-teal-50 hover:text-teal-700">
              Contact & Location
            </button>
            <div className="pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() =>
                  navigateToHomeSection(
                    'quote',
                    route === 'communal' ? 'Regular Communal Cleaning' : undefined
                  )
                }
                className="block w-full text-center bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 rounded-full shadow"
              >
                {route === 'communal' ? 'Request Communal Proposal' : 'Get a Free Quote'}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* ==================== PAGE CONTENT ==================== */}
      <main className="flex-1">
        {route === 'communal' ? (
          <CommunalCleaningPage
            onRequestProposal={() =>
              navigateToHomeSection('quote', 'Regular Communal Cleaning')
            }
            onBackHome={() => navigateToHomeSection()}
          />
        ) : (
          <>
            {/* HERO */}
            <section
              className="relative overflow-hidden text-white py-16 md:py-24"
              style={{
                backgroundColor: '#0f172a',
                backgroundImage:
                  'radial-gradient(at 80% 10%, rgba(13, 148, 136, 0.28) 0px, transparent 50%), radial-gradient(at 10% 85%, rgba(2, 132, 199, 0.22) 0px, transparent 50%)',
              }}
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-7 text-center lg:text-left">
                  <div className="inline-flex items-center gap-2 bg-teal-500/15 border border-teal-400/30 text-teal-300 text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
                    <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                    Serving Bristol, South Wales, Staple Hill, Kingswood & Keynsham
                  </div>
                  <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight text-white mb-6">
                    We Take Pride in Providing a{' '}
                    <span className="text-teal-400">High-Level Cleaning Service</span> in Bristol
                  </h1>
                  <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed">
                    From regular domestic, communal, and commercial cleans to specialist oven, carpet, pure-water window, and gutter cleaning—our trusted team keeps your property spotless.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                    <button
                      type="button"
                      onClick={() => navigateToHomeSection('quote')}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-base px-8 py-4 rounded-full shadow-lg shadow-teal-500/20 transition cursor-pointer"
                    >
                      Request a Free Quote →
                    </button>
                    <button
                      type="button"
                      onClick={navigateToCommunal}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold text-base px-7 py-4 rounded-full transition cursor-pointer"
                    >
                      Communal Cleaning
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="bg-slate-800/70 backdrop-blur border border-slate-700 rounded-3xl p-6 sm:p-8 shadow-2xl">
                    <div className="bg-slate-900/90 rounded-2xl p-6 mb-6 flex items-center justify-center border border-slate-700/70">
                      <img
                        src={BUSINESS_INFO.logoHero}
                        alt="Glisten & Gleam Cleaning Bristol"
                        className="max-h-40 w-auto object-contain"
                      />
                    </div>
                    <h2 className="font-heading font-bold text-xl text-white mb-2">
                      Fast, Friendly Bristol Quotes
                    </h2>
                    <p className="text-slate-300 text-sm mb-4">
                      Choose a service below or call{' '}
                      <a href={BUSINESS_INFO.phoneHref} className="text-teal-300 font-semibold hover:underline">
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={navigateToCommunal}
                      className="w-full flex items-center justify-between bg-teal-600/20 hover:bg-teal-600/30 border border-teal-500/40 rounded-xl px-4 py-3 text-teal-200 text-sm font-semibold transition cursor-pointer"
                    >
                      <span>Communal & Block Management</span>
                      <span>Explore →</span>
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* SERVICES */}
            <section id="services" className="py-16 md:py-24 bg-slate-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="max-w-3xl mx-auto text-center mb-14">
                  <span className="text-teal-700 font-semibold text-sm uppercase tracking-wider">
                    What We Provide
                  </span>
                  <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900 mt-2 mb-4">
                    Pro Cleaning Services in Bristol
                  </h2>
                  <p className="text-slate-600 text-lg">
                    Explore our core services below or add them directly to your free quotation.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
                  {CORE_SERVICES.map((service) => {
                    const isOpen = expandedService === service.id;
                    return (
                      <article
                        key={service.id}
                        className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col justify-between p-6 sm:p-7"
                      >
                        <div>
                          <h3 className="font-heading text-xl font-bold text-slate-900 mb-2">
                            {service.title}
                          </h3>
                          <span
                            className={`inline-block text-xs font-semibold ${service.badgeBg} ${service.badgeText} px-2.5 py-0.5 rounded-full mb-3`}
                          >
                            {service.badge}
                          </span>
                          <p className="text-slate-600 text-sm leading-relaxed mb-4">
                            {service.summary}
                          </p>
                          {isOpen && (
                            <ul className="pt-3 pb-4 border-t border-slate-100 text-sm text-slate-600 space-y-1.5 list-disc list-inside">
                              {service.points.map((pt) => (
                                <li key={pt}>{pt}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={() => setExpandedService(isOpen ? null : service.id)}
                            className="text-sm font-semibold text-slate-700 hover:text-teal-700 cursor-pointer"
                          >
                            {isOpen ? 'Hide Details' : 'View Details'}
                          </button>
                          <button
                            type="button"
                            onClick={() => navigateToHomeSection('quote', service.quoteValue)}
                            className="text-sm font-semibold bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-full transition cursor-pointer"
                          >
                            Quote This →
                          </button>
                        </div>
                      </article>
                    );
                  })}

                  {/* Communal Spotlight Card */}
                  <article className="bg-slate-900 text-white rounded-2xl border border-slate-800 shadow-sm flex flex-col justify-between p-6 sm:p-7">
                    <div>
                      <span className="inline-block text-xs font-semibold bg-teal-500/20 text-teal-300 px-2.5 py-0.5 rounded-full mb-3">
                        For Property & Block Managers
                      </span>
                      <h3 className="font-heading text-xl font-bold text-white mb-2">
                        Communal Area Cleaning
                      </h3>
                      <p className="text-slate-300 text-sm leading-relaxed mb-4">
                        Scheduled HMO, flat, and block maintenance across Bristol & South Wales with live timestamped logging and mandatory same-day photo proof.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={navigateToCommunal}
                      className="w-full text-center text-sm font-bold bg-teal-500 hover:bg-teal-400 text-slate-950 px-5 py-3 rounded-full transition cursor-pointer"
                    >
                      Explore Communal Cleaning →
                    </button>
                  </article>
                </div>
              </div>
            </section>

            {/* NEW GALLERY SECTION */}
            <GallerySection onNavigateCommunal={navigateToCommunal} />

            {/* NEW REVIEWS SECTION */}
            <ReviewsSection />

            {/* QUOTE FORM SECTION */}
            <section id="quote" className="py-16 md:py-24 bg-white">
              <div className="max-w-5xl mx-auto px-4 sm:px-6">
                <div className="text-center max-w-2xl mx-auto mb-12">
                  <span className="text-teal-700 font-semibold text-sm uppercase tracking-wider">
                    Free No-Obligation Estimate
                  </span>
                  <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900 mt-2 mb-3">
                    Request a Free Quote
                  </h2>
                  <p className="text-slate-600">
                    Tell us which services you need. Prefer to chat? Call us on{' '}
                    <a href={BUSINESS_INFO.phoneHref} className="font-semibold text-teal-700 hover:underline">
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                    .
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm">
                  {submittedQuote ? (
                    <div className="text-center py-6 space-y-6">
                      <div className="w-16 h-16 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center mx-auto">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <h3 className="font-heading text-2xl font-bold text-slate-900">
                        Thank You! Your Quote Request Has Been Sent
                      </h3>
                      <p className="text-slate-600 text-sm max-w-lg mx-auto">
                        We've received your details and will get back to you shortly. A summary is shown below for your records.
                      </p>
                      <div className="bg-white border border-slate-200 rounded-2xl p-6 text-left max-w-xl mx-auto text-sm space-y-2 shadow-sm">
                        <p><strong>Services:</strong> {submittedQuote.services.join(', ')}</p>
                        <p><strong>Property Type:</strong> {submittedQuote.propertyType}</p>
                        <p><strong>Bedrooms:</strong> {submittedQuote.bedrooms}</p>
                        <p><strong>Frequency:</strong> {submittedQuote.frequency}</p>
                        <p><strong>Postcode:</strong> {submittedQuote.postcode}</p>
                        <p><strong>Name:</strong> {submittedQuote.fullName}</p>
                        <p><strong>Email:</strong> {submittedQuote.email}</p>
                        <p><strong>Phone:</strong> {submittedQuote.phone}</p>
                        <p><strong>Notes:</strong> {submittedQuote.notes || 'None provided'}</p>
                      </div>
                      <div className="flex flex-col sm:flex-row justify-center gap-3">
                        <a
                          href={buildMailtoLink(submittedQuote)}
                          className="inline-flex items-center justify-center bg-teal-600 hover:bg-teal-700 text-white font-semibold px-6 py-3 rounded-full transition"
                        >
                          Send a Copy via Email App
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmittedQuote(null);
                            setQuoteData(INITIAL_QUOTE);
                          }}
                          className="inline-flex items-center justify-center bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 font-semibold px-6 py-3 rounded-full transition cursor-pointer"
                        >
                          Submit Another Request
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleQuoteSubmit} noValidate className="space-y-8">
                      {/* Services Multi-Select */}
                      <div>
                        <label className="block font-heading font-bold text-slate-900 text-lg mb-3">
                          1. Select Services Needed <span className="text-rose-600">*</span>
                        </label>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                          {QUOTE_SERVICE_OPTIONS.map((opt) => {
                            const checked = quoteData.services.includes(opt.value);
                            return (
                              <label
                                key={opt.value}
                                className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition ${
                                  checked
                                    ? 'border-teal-600 bg-teal-50/70 ring-1 ring-teal-500'
                                    : 'border-slate-200 bg-white hover:border-teal-400'
                                }`}
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleServiceSelection(opt.value)}
                                  className="mt-1 h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                                />
                                <div>
                                  <span className="block font-semibold text-slate-900 text-sm">
                                    {opt.label}
                                  </span>
                                  <span className="block text-xs text-slate-500">
                                    {opt.hint}
                                  </span>
                                </div>
                              </label>
                            );
                          })}
                        </div>
                        {formErrors.services && (
                          <p className="text-rose-600 text-xs font-medium mt-2">{formErrors.services}</p>
                        )}
                      </div>

                      {/* Property Details */}
                      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5">Property Type *</label>
                          <select
                            value={quoteData.propertyType}
                            onChange={(e) => setQuoteData({ ...quoteData, propertyType: e.target.value })}
                            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-teal-500"
                          >
                            <option value="">Select type...</option>
                            <option value="House">House</option>
                            <option value="Flat/Apartment">Flat / Apartment</option>
                            <option value="Communal Block">Communal Block</option>
                            <option value="Commercial Premises">Commercial Premises</option>
                          </select>
                          {formErrors.propertyType && <p className="text-rose-600 text-xs mt-1">{formErrors.propertyType}</p>}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5">Bedrooms *</label>
                          <select
                            value={quoteData.bedrooms}
                            onChange={(e) => setQuoteData({ ...quoteData, bedrooms: e.target.value })}
                            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-teal-500"
                          >
                            <option value="">Select...</option>
                            <option value="Studio">Studio</option>
                            <option value="1">1 Bedroom</option>
                            <option value="2">2 Bedrooms</option>
                            <option value="3">3 Bedrooms</option>
                            <option value="4">4 Bedrooms</option>
                            <option value="5+">5+ Bedrooms</option>
                            <option value="N/A (Commercial)">N/A (Commercial / Block)</option>
                          </select>
                          {formErrors.bedrooms && <p className="text-rose-600 text-xs mt-1">{formErrors.bedrooms}</p>}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5">Frequency *</label>
                          <select
                            value={quoteData.frequency}
                            onChange={(e) => setQuoteData({ ...quoteData, frequency: e.target.value })}
                            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-teal-500"
                          >
                            <option value="">Select...</option>
                            <option value="One-off">One-off</option>
                            <option value="Weekly">Weekly</option>
                            <option value="Fortnightly">Fortnightly</option>
                            <option value="Monthly">Monthly</option>
                          </select>
                          {formErrors.frequency && <p className="text-rose-600 text-xs mt-1">{formErrors.frequency}</p>}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5">UK Postcode *</label>
                          <input
                            type="text"
                            value={quoteData.postcode}
                            onChange={(e) => handlePostcodeChange(e.target.value)}
                            maxLength={8}
                            placeholder="BS16 4QG"
                            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm uppercase outline-none focus:border-teal-500"
                          />
                          {formErrors.postcode && <p className="text-rose-600 text-xs mt-1">{formErrors.postcode}</p>}
                        </div>
                      </div>

                      {/* Contact Details */}
                      <div className="grid sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name *</label>
                          <input
                            type="text"
                            value={quoteData.fullName}
                            onChange={(e) => setQuoteData({ ...quoteData, fullName: e.target.value })}
                            placeholder="Your full name"
                            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-teal-500"
                          />
                          {formErrors.fullName && <p className="text-rose-600 text-xs mt-1">{formErrors.fullName}</p>}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5">Email Address *</label>
                          <input
                            type="email"
                            value={quoteData.email}
                            onChange={(e) => setQuoteData({ ...quoteData, email: e.target.value })}
                            placeholder="you@example.co.uk"
                            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-teal-500"
                          />
                          {formErrors.email && <p className="text-rose-600 text-xs mt-1">{formErrors.email}</p>}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-slate-700 mb-1.5">Phone Number *</label>
                          <input
                            type="tel"
                            value={quoteData.phone}
                            onChange={(e) => setQuoteData({ ...quoteData, phone: e.target.value })}
                            placeholder="07700 900123"
                            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-teal-500"
                          />
                          {formErrors.phone && <p className="text-rose-600 text-xs mt-1">{formErrors.phone}</p>}
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Additional Notes (Optional)</label>
                        <textarea
                          rows={3}
                          value={quoteData.notes}
                          onChange={(e) => setQuoteData({ ...quoteData, notes: e.target.value })}
                          placeholder="Number of communal blocks, parking details, preferred days, or specific cleaning requirements..."
                          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-teal-500"
                        />
                      </div>

                      {submitError && (
                        <p className="text-rose-600 text-sm font-medium text-right">{submitError}</p>
                      )}

                      <div className="flex justify-end">
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white font-bold px-8 py-4 rounded-full shadow-md transition cursor-pointer"
                        >
                          {isSubmitting ? 'Sending...' : 'Submit Quote Request'}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </section>

            {/* CONTACT & MAP */}
            <section id="contact" className="py-16 bg-slate-50 border-t border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 items-stretch">
                <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
                  <h2 className="font-heading text-2xl font-bold text-slate-900 mb-4">Contact Glisten & Gleam</h2>
                  <div className="space-y-4 text-sm">
                    <p>
                      <strong className="block text-xs uppercase text-slate-500">Phone</strong>
                      <a href={BUSINESS_INFO.phoneHref} className="font-bold text-slate-900 text-base hover:text-teal-700">
                        {BUSINESS_INFO.phoneDisplay}
                      </a>
                    </p>
                    <p>
                      <strong className="block text-xs uppercase text-slate-500">Email</strong>
                      <a href={`mailto:${BUSINESS_INFO.email}`} className="font-semibold text-slate-900 break-all hover:text-teal-700">
                        {BUSINESS_INFO.email}
                      </a>
                    </p>
                    <p>
                      <strong className="block text-xs uppercase text-slate-500">Address</strong>
                      {BUSINESS_INFO.address}
                    </p>
                  </div>
                </div>
                <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-slate-200 min-h-[300px]">
                  <iframe
                    title="Glisten & Gleam Cleaning Bristol Location"
                    className="w-full h-full min-h-[300px] border-0"
                    loading="lazy"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=-2.5367%2C51.4652%2C-2.4767%2C51.4952&layer=mapnik&marker=51.4802235%2C-2.5067315"
                  />
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* ==================== FOOTER ==================== */}
      <footer className="bg-slate-950 text-slate-300 pt-14 pb-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-slate-800">
            <div>
              <img
                src={BUSINESS_INFO.logoSmall}
                alt="Glisten & Gleam Cleaning"
                className="h-10 w-auto mb-4"
              />
              <p className="text-sm text-slate-400 leading-relaxed">
                High-level domestic, commercial, and communal cleaning across Bristol & South Wales. £2 million Public Liability cover.
              </p>
            </div>

            <div>
              <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-4">Quick Links</h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <button type="button" onClick={() => navigateToHomeSection('services')} className="hover:text-teal-400 transition cursor-pointer">
                    Our Services
                  </button>
                </li>
                <li>
                  <button type="button" onClick={navigateToCommunal} className="text-teal-300 hover:text-teal-200 font-medium transition cursor-pointer">
                    Communal Cleaning
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigateToHomeSection('gallery')} className="hover:text-teal-400 transition cursor-pointer">
                    Our Work
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigateToHomeSection('reviews')} className="hover:text-teal-400 transition cursor-pointer">
                    Customer Reviews
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigateToHomeSection('quote')} className="hover:text-teal-400 transition cursor-pointer">
                    Request a Free Quote
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-4">Services & Areas</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>Domestic & Commercial Cleaning</li>
                <li>Communal & Block Management</li>
                <li>Oven, Carpet & Window Cleaning</li>
                <li>Gutter, Fascia & Soffit Clearance</li>
                <li className="pt-1 text-teal-400 font-medium">Bristol & South Wales</li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-4">Contact Us</h4>
              <address className="not-italic text-sm space-y-2 text-slate-400">
                <p>13 Soundwell Rd<br />Staple Hill, Bristol<br />BS16 4QG</p>
                <p>
                  <a href={BUSINESS_INFO.phoneHref} className="text-white font-semibold hover:text-teal-400 transition">
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a href={`mailto:${BUSINESS_INFO.email}`} className="hover:text-teal-400 transition break-all">
                    {BUSINESS_INFO.email}
                  </a>
                </p>
              </address>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
            <p>Bristol & South Wales Cleaning Specialists</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
