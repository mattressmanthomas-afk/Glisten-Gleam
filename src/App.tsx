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
    if (Object.keys(errs).length > 0) return;

    setIsSubmitting(true);
    setSubmitError('');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '9e7bf7b6-bda8-40b6-b905-565a657f9874',
          subject: `New Quote Request - ${quoteData.fullName} (${quoteData.postcode})`,
          from_name: 'Glisten & Gleam Website',
          services: quoteData.services.join(', '),
          property_type: quoteData.propertyType,
          bedrooms: quoteData.bedrooms,
          frequency: quoteData.frequency,
          postcode: quoteData.postcode,
          name: quoteData.fullName,
          email: quoteData.email,
          phone: quoteData.phone,
          notes: quoteData.notes || 'None provided',
        }),
      });

      const result = await response.json();
      if (!result.success) {
        throw new Error(result.message || 'Submission failed');
      }

      setSubmittedQuote(quoteData);
      window.setTimeout(() => {
        document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 50);
    } catch {
      setSubmitError(
        'Sorry, we could not send your request right now. Please call us or email us directly.'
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
            <div className="pt-
