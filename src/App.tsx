/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';

interface QuoteFormErrors {
  services?: boolean;
  propertyType?: boolean;
  bedrooms?: boolean;
  frequency?: boolean;
  postcode?: boolean;
  fullName?: boolean;
  email?: boolean;
  phone?: boolean;
}

interface SubmittedQuote {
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

const SERVICE_OPTIONS = [
  {
    value: 'Domestic / Commercial Cleaning',
    description: 'One-off, regular or office cleans',
  },
  {
    value: 'Regular Communal Cleaning',
    description: 'Flats, hallways & block contracts',
  },
  {
    value: 'Oven Cleaning',
    description: 'Ovens, hobs & extractors',
  },
  {
    value: 'Carpet Cleaning',
    description: 'Deep extraction & stain removal',
  },
  {
    value: 'Window Cleaning',
    description: 'Pure-water pole & interior',
  },
  {
    value: 'Gutter Cleaning',
    description: 'Clearance, fascias & soffits',
  },
];

const GALLERY_ITEMS = [
  {
    title: 'Carpet Clean',
    alt: 'Carpet Clean',
    src: 'https://irp.cdn-website.com//83b0561c/dms3rep/multi/opt/IMG_20180620_093342-1152w.jpg',
    label: 'Carpet Clean',
    category: 'Interior Extraction',
  },
  {
    title: 'Bathroom Deep Clean',
    alt: 'Bathroom Deep Clean',
    src: 'https://irp.cdn-website.com//83b0561c/dms3rep/multi/opt/IMG_20180620_101202-1152w.jpg',
    label: 'Bathroom Deep Clean',
    category: 'Deep Clean',
  },
  {
    title: 'Kitchen Deep Clean',
    alt: 'Kitchen Deep Clean',
    src: 'https://irp.cdn-website.com//83b0561c/dms3rep/multi/opt/IMG_20180620_101809-1152w.jpg',
    label: 'Kitchen Deep Clean',
    category: 'Kitchen & Appliances',
  },
  {
    title: 'Gutter Exterior Clean (Before & After)',
    alt: 'Gutter Exterior Clean Before and After',
    src: 'https://irp.cdn-website.com//83b0561c/dms3rep/multi/opt/IMG_20180615_113838-1152w.jpg',
    label: 'Gutter Exterior Clean',
    category: 'Before & After',
  },
  {
    title: 'PVC Fascia Clean',
    alt: 'PVC fascia clean',
    src: 'https://irp.cdn-website.com//83b0561c/dms3rep/multi/opt/IMG_20180615_101528-1152w.jpg',
    label: 'PVC Fascia Clean',
    category: 'Exterior Wash',
  },
  {
    title: 'Patio Pressure Washing (Before)',
    alt: 'Patio Before Pressure Washing',
    src: 'https://irp.cdn-website.com//83b0561c/dms3rep/multi/opt/IMG_20190222_104240-1152w.jpg',
    label: 'Patio — Before',
    category: 'Before',
  },
  {
    title: 'Patio Pressure Washing (After)',
    alt: 'After - Patio Pressure Washing',
    src: 'https://irp.cdn-website.com//83b0561c/dms3rep/multi/opt/IMG_20190222_120638-1152w.jpg',
    label: 'After — Patio Pressure Washing',
    category: 'After',
  },
  {
    title: 'Professional Car Valeting',
    alt: 'Professional Car Valeting',
    src: 'https://irp.cdn-website.com//83b0561c/dms3rep/multi/opt/nissan+200-1152w.jpg',
    label: 'Professional Car Valeting',
    category: 'Vehicle Valeting',
  },
];

function isValidUKPostcode(pc: string): boolean {
  const regex = /^[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2}$/i;
  return regex.test(pc.trim());
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 14;
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDetails, setOpenDetails] = useState<Record<string, boolean>>({});
  const [lightboxItem, setLightboxItem] = useState<{ src: string; title: string } | null>(null);
  const [failedGalleryImages, setFailedGalleryImages] = useState<Record<string, boolean>>({});

  const [headerLogoError, setHeaderLogoError] = useState(false);
  const [heroLogoError, setHeroLogoError] = useState(false);
  const [footerLogoError, setFooterLogoError] = useState(false);

  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [propertyType, setPropertyType] = useState('');
  const [bedrooms, setBedrooms] = useState('');
  const [frequency, setFrequency] = useState('');
  const [postcode, setPostcode] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<QuoteFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedQuote, setSubmittedQuote] = useState<SubmittedQuote | null>(null);

  const quoteFormRef = useRef<HTMLFormElement | null>(null);
  const confirmationRef = useRef<HTMLDivElement | null>(null);

  const currentYear = new Date().getFullYear();

  useEffect(() => {
    if (lightboxItem) {
      document.body.classList.add('overflow-hidden');
    } else {
      document.body.classList.remove('overflow-hidden');
    }
    return () => {
      document.body.classList.remove('overflow-hidden');
    };
  }, [lightboxItem]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lightboxItem) {
        setLightboxItem(null);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  const toggleDetails = (id: string) => {
    setOpenDetails((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const preselectService = (serviceName: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceName) ? prev : [...prev, serviceName]
    );
    setErrors((prev) => ({ ...prev, services: false }));
    document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' });
  };

  const toggleService = (serviceName: string) => {
    setSelectedServices((prev) => {
      const next = prev.includes(serviceName)
        ? prev.filter((item) => item !== serviceName)
        : [...prev, serviceName];
      if (next.length > 0) {
        setErrors((e) => ({ ...e, services: false }));
      }
      return next;
    });
  };

  const handlePostcodeChange = (raw: string) => {
    let val = raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (val.length > 3) {
      val = val.slice(0, -3) + ' ' + val.slice(-3);
    }
    setPostcode(val);
    if (isValidUKPostcode(val)) {
      setErrors((prev) => ({ ...prev, postcode: false }));
    }
  };

  const getLiveSummaryText = () => {
    if (selectedServices.length === 0 && !propertyType && !bedrooms && !frequency && !postcode.trim()) {
      return 'No services selected yet — choose your options above.';
    }
    const parts: string[] = [];
    parts.push(
      selectedServices.length
        ? `Services: ${selectedServices.join(', ')}`
        : 'No services selected'
    );
    if (propertyType) parts.push(`Property: ${propertyType}`);
    if (bedrooms) parts.push(`Bedrooms: ${bedrooms}`);
    if (frequency) parts.push(`Frequency: ${frequency}`);
    if (postcode.trim()) parts.push(`Postcode: ${postcode.trim()}`);
    return parts.join(' • ');
  };

  const step1Done = selectedServices.length > 0;
  const step2Done = Boolean(propertyType && bedrooms && frequency && isValidUKPostcode(postcode));
  const step3Done = Boolean(
    fullName.trim().length >= 2 && isValidEmail(email.trim()) && isValidPhone(phone.trim())
  );
  const completedStepsCount = [step1Done, step2Done, step3Done].filter(Boolean).length;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const trimmedPostcode = postcode.trim();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedNotes = notes.trim();

    const nextErrors: QuoteFormErrors = {
      services: selectedServices.length === 0,
      propertyType: !propertyType,
      bedrooms: !bedrooms,
      frequency: !frequency,
      postcode: !isValidUKPostcode(trimmedPostcode),
      fullName: trimmedName.length < 2,
      email: !isValidEmail(trimmedEmail),
      phone: !isValidPhone(trimmedPhone),
    };

    setErrors(nextErrors);

    const hasError = Object.values(nextErrors).some(Boolean);
    if (hasError) {
      requestAnimationFrame(() => {
        const firstError = quoteFormRef.current?.querySelector(
          'p.text-rose-600:not(.hidden)'
        );
        if (firstError) {
          firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: '9e7bf7b6-bda8-40b6-b905-565a657f9874',
          subject: `New Quote Request - ${trimmedName} (${trimmedPostcode})`,
          from_name: 'Glisten & Gleam Quote Form',
          replyto: trimmedEmail,
          services: selectedServices.join(', '),
          propertyType,
          bedrooms,
          frequency,
          postcode: trimmedPostcode,
          fullName: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone,
          notes: trimmedNotes || 'None provided',
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setSubmitError(
          result.message || 'Could not send your quote request. Please try again or call 07780 116220.'
        );
        return;
      }

      setSubmittedQuote({
        services: selectedServices,
        propertyType,
        bedrooms,
        frequency,
        postcode: trimmedPostcode,
        fullName: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone,
        notes: trimmedNotes,
      });

      requestAnimationFrame(() => {
        confirmationRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    } catch {
      setSubmitError(
        'Network error while sending your quote. Please check your connection or call 07780 116220.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetQuoteForm = () => {
    setSelectedServices([]);
    setPropertyType('');
    setBedrooms('');
    setFrequency('');
    setPostcode('');
    setFullName('');
    setEmail('');
    setPhone('');
    setNotes('');
    setErrors({});
    setSubmitError(null);
    setSubmittedQuote(null);
  };

  const confirmationRows = submittedQuote
    ? [
        ['Services Selected', submittedQuote.services.join(', ')],
        ['Property Type', submittedQuote.propertyType],
        ['Bedrooms', submittedQuote.bedrooms],
        ['Frequency', submittedQuote.frequency],
        ['UK Postcode', submittedQuote.postcode],
        ['Name', submittedQuote.fullName],
        ['Email', submittedQuote.email],
        ['Phone', submittedQuote.phone],
        ['Additional Notes', submittedQuote.notes || 'None provided'],
      ]
    : [];

  const mailtoHref = submittedQuote
    ? (() => {
        const subject = encodeURIComponent(
          `Quote Request - ${submittedQuote.fullName} (${submittedQuote.postcode})`
        );
        const bodyLines = confirmationRows
          .map(([label, value]) => `${label}: ${value}`)
          .join('\n');
        const body = encodeURIComponent(
          `Hello Glisten & Gleam Cleaning,\n\nPlease find my quote request details below:\n\n${bodyLines}\n\nThank you!`
        );
        return `mailto:glistenandgleamcleaning@outlook.com?subject=${subject}&body=${body}`;
      })()
    : '#';

  return (
    <>
      {/* ==================== TOP INFO BAR (Desktop) ==================== */}
      <div className="hidden lg:block bg-[#081226] text-slate-300 text-xs border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-6 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-teal-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              13 Soundwell Rd, Staple Hill, Bristol, BS16 4QG
            </span>
            <span className="flex items-center gap-1.5 text-emerald-300 font-medium">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              £2M Public Liability Insured
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a href="mailto:glistenandgleamcleaning@outlook.com" className="hover:text-white transition flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-teal-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              glistenandgleamcleaning@outlook.com
            </a>
            <a href="tel:07780116220" className="text-white font-semibold hover:text-teal-300 transition flex items-center gap-1.5 tabular-nums">
              <svg className="w-3.5 h-3.5 text-teal-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              07780 116220
            </a>
          </div>
        </div>
      </div>

      {/* ==================== STICKY HEADER NAVIGATION ==================== */}
      <header id="navbar" className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-20 md:h-24 gap-4">
            {/* Brand Logo */}
            <a href="#top" className="flex items-center shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-lg">
              {!headerLogoError ? (
                <img
                  src="/assets/aistudio/image_a43310fe.jpg"
                  alt="Glisten & Gleam Professional Cleaning"
                  className="h-14 sm:h-16 md:h-14 lg:h-[74px] w-auto object-contain mix-blend-multiply"
                  onError={() => setHeaderLogoError(true)}
                />
              ) : (
                <div className="flex items-center gap-3">
                  <div className="bg-slate-900 rounded-lg px-2.5 py-1.5 flex items-center justify-center shadow-sm">
                    <span id="logo-fallback-text" className="font-heading font-bold text-white text-sm tracking-wide">
                      G&G
                    </span>
                  </div>
                  <div className="leading-tight">
                    <span className="block font-heading font-bold text-slate-950 text-base sm:text-lg tracking-tight group-hover:text-teal-700 transition">
                      Glisten & Gleam
                    </span>
                    <span className="block text-[11px] uppercase tracking-wider text-teal-700 font-semibold">
                      Professional Cleaning
                    </span>
                  </div>
                </div>
              )}
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-5 lg:gap-7 text-sm font-medium text-slate-700" aria-label="Main Navigation">
              <a href="#services" className="hover:text-teal-700 hover:underline underline-offset-8 decoration-teal-500 decoration-2 transition whitespace-nowrap shrink-0">Services</a>
              <a href="#about" className="hover:text-teal-700 hover:underline underline-offset-8 decoration-teal-500 decoration-2 transition whitespace-nowrap shrink-0">About Us</a>
              <a href="#gallery" className="hover:text-teal-700 hover:underline underline-offset-8 decoration-teal-500 decoration-2 transition whitespace-nowrap shrink-0">Our Work</a>
              <a href="#reviews" className="hover:text-teal-700 hover:underline underline-offset-8 decoration-teal-500 decoration-2 transition whitespace-nowrap shrink-0">Reviews</a>
              <a href="#contact" className="hover:text-teal-700 hover:underline underline-offset-8 decoration-teal-500 decoration-2 transition whitespace-nowrap shrink-0">Contact</a>
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden md:flex items-center gap-3 shrink-0">
              <a href="tel:07780116220" className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-teal-700 px-3 py-2 rounded-lg transition whitespace-nowrap shrink-0 tabular-nums">
                <svg className="w-4 h-4 text-teal-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                07780 116220
              </a>
              <a href="#quote" className="inline-flex items-center gap-2 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-sm shadow-teal-600/20 hover:shadow-md hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0">
                Get a Free Quote
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </div>

            {/* Mobile Quick Call + Hamburger */}
            <div className="flex md:hidden items-center gap-2">
              <a href="tel:07780116220" aria-label="Call 07780 116220" className="inline-flex items-center gap-1 bg-teal-50 text-teal-800 border border-teal-200 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0">
                <svg className="w-3.5 h-3.5 text-teal-600" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Call Us
              </a>
              <button
                id="mobile-menu-btn"
                type="button"
                aria-label="Toggle Menu"
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="p-2 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <svg
                  id="menu-icon-open"
                  className={`w-6 h-6 ${mobileMenuOpen ? 'hidden' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
                <svg
                  id="menu-icon-close"
                  className={`w-6 h-6 ${mobileMenuOpen ? '' : 'hidden'}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <div
          id="mobile-menu"
          className={`${mobileMenuOpen ? '' : 'hidden'} md:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-5 space-y-2 shadow-lg`}
        >
          <a href="#services" onClick={() => setMobileMenuOpen(false)} className="mobile-link block px-3 py-2.5 rounded-lg text-base font-medium text-slate-800 hover:bg-teal-50 hover:text-teal-700">Services</a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="mobile-link block px-3 py-2.5 rounded-lg text-base font-medium text-slate-800 hover:bg-teal-50 hover:text-teal-700">About Us & Packages</a>
          <a href="#gallery" onClick={() => setMobileMenuOpen(false)} className="mobile-link block px-3 py-2.5 rounded-lg text-base font-medium text-slate-800 hover:bg-teal-50 hover:text-teal-700">Pictures of Our Work</a>
          <a href="#reviews" onClick={() => setMobileMenuOpen(false)} className="mobile-link block px-3 py-2.5 rounded-lg text-base font-medium text-slate-800 hover:bg-teal-50 hover:text-teal-700">Customer Reviews</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="mobile-link block px-3 py-2.5 rounded-lg text-base font-medium text-slate-800 hover:bg-teal-50 hover:text-teal-700">Contact & Location</a>
          <div className="pt-2 border-t border-slate-100 space-y-2">
            <a href="mailto:glistenandgleamcleaning@outlook.com" className="block px-3 py-2 text-sm text-slate-600 truncate">
              Email: glistenandgleamcleaning@outlook.com
            </a>
            <a href="#quote" onClick={() => setMobileMenuOpen(false)} className="mobile-link block w-full text-center bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white font-semibold py-3 rounded-full shadow">
              Get a Free Quote
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* ==================== HERO SECTION ==================== */}
        <section className="hero-pattern relative overflow-hidden text-white">
          {/* Subtle Kitchen Cleaning Background Photo + Dark/Teal Overlay */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <img
              src="/src/assets/images/hero_kitchen_cleaning_1797102630412.jpg"
              alt=""
              className="w-full h-full object-cover object-center opacity-25 blur-[2px] scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#081226]/92 via-[#0b1f38]/82 to-[#0b3b3c]/85" />
          </div>

          {/* Subtle Sparkle SVG Accents echoing the brand mark */}
          <svg
            aria-hidden="true"
            className="sparkle-accent pointer-events-none hidden lg:block absolute top-14 left-[47%] w-7 h-7 text-teal-300/60"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
          </svg>
          <svg
            aria-hidden="true"
            className="sparkle-accent-delayed pointer-events-none hidden lg:block absolute bottom-16 left-[42%] w-4 h-4 text-sky-300/60"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
          </svg>
          <svg
            aria-hidden="true"
            className="sparkle-accent pointer-events-none hidden md:block absolute top-10 right-10 w-5 h-5 text-emerald-300/45"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
          </svg>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24 lg:py-28">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              {/* Hero Copy */}
              <div className="lg:col-span-7 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 bg-teal-500/15 border border-teal-400/35 text-teal-200 text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
                  <svg className="w-3.5 h-3.5 text-teal-300 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Serving Bristol and surrounding areas
                </div>

                <h1 className="font-heading text-3xl sm:text-4xl lg:text-[3.25rem] font-extrabold tracking-tight leading-[1.13] text-white mb-6 text-balance">
                  We Take Pride in Providing a{' '}
                  <span className="bg-gradient-to-r from-teal-300 via-emerald-300 to-sky-300 bg-clip-text text-transparent">
                    High-Level Cleaning Service
                  </span>{' '}
                  in Bristol
                </h1>

                <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed">
                  From regular domestic, communal, and commercial cleans to specialist oven, carpet, pure-water window, and gutter cleaning—our trusted team keeps your property spotless.
                </p>

                {/* Hero CTAs */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
                  <a
                    href="#quote"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-teal-400 via-emerald-400 to-teal-300 hover:from-teal-300 hover:to-emerald-300 text-slate-950 font-extrabold text-base px-8 py-4 rounded-full shadow-lg shadow-teal-500/30 hover:shadow-xl hover:shadow-teal-400/35 transition-all duration-200 transform hover:-translate-y-0.5 active:scale-[0.98]"
                  >
                    Request a Free Quote
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </a>
                  <a
                    href="tel:07780116220"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/25 hover:border-teal-300/50 text-white font-semibold text-base px-7 py-4 rounded-full backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 tabular-nums"
                  >
                    <svg className="w-5 h-5 text-teal-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    Call 07780 116220
                  </a>
                </div>

                {/* Floating Trust Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2 text-sm">
                  <div className="flex items-center justify-center lg:justify-start gap-2.5 bg-white/8 border border-white/12 rounded-xl px-4 py-3 backdrop-blur-sm">
                    <svg className="w-5 h-5 text-emerald-300 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <span className="font-medium text-slate-100">£2M Insured</span>
                  </div>
                  <div className="flex items-center justify-center lg:justify-start gap-2.5 bg-white/8 border border-white/12 rounded-xl px-4 py-3 backdrop-blur-sm">
                    <svg className="w-5 h-5 text-sky-300 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="font-medium text-slate-100">No-Obligation Quotes</span>
                  </div>
                  <div className="flex items-center justify-center lg:justify-start gap-2.5 bg-white/8 border border-white/12 rounded-xl px-4 py-3 backdrop-blur-sm">
                    <svg className="w-5 h-5 text-amber-300 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01L12 2z" />
                    </svg>
                    <span className="font-medium text-slate-100">Trusted Local Cleaners</span>
                  </div>
                </div>
              </div>

              {/* Hero Brand Visual Card */}
              <div className="lg:col-span-5">
                <div className="relative bg-slate-900/75 backdrop-blur-md border border-teal-400/25 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-slate-950/60">
                  <div className="mb-6 pb-5 border-b border-white/10 flex items-center justify-center">
                    {!heroLogoError && (
                      <img
                        src="/assets/aistudio/image_a43310fe.jpg"
                        alt="Glisten & Gleam Professional Cleaning"
                        className="w-full max-h-36 object-contain [filter:contrast(1.15)_invert(1)_hue-rotate(180deg)_brightness(1.15)] mix-blend-lighten"
                        onError={() => setHeroLogoError(true)}
                      />
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h2 className="font-heading font-bold text-xl text-white">Fast, Competitive Quotes</h2>
                    <span className="text-xs font-semibold text-amber-300 bg-amber-400/15 border border-amber-300/30 px-2.5 py-0.5 rounded-full">
                      Free Estimate
                    </span>
                  </div>
                  <p className="text-slate-300 text-sm mb-5 leading-relaxed">
                    Need a one-off deep clean, regular communal maintenance, or exterior window & gutter clearance? Select your services below for a tailored quotation.
                  </p>
                  <div className="space-y-2.5 text-sm">
                    <a
                      href="#quote"
                      onClick={(e) => {
                        e.preventDefault();
                        preselectService('Domestic / Commercial Cleaning');
                      }}
                      className="group flex items-center justify-between bg-slate-950/60 hover:bg-teal-500/20 border border-slate-700/90 hover:border-teal-400/70 rounded-xl px-4 py-3 text-slate-100 transition-all duration-150 hover:translate-x-0.5"
                    >
                      <span className="font-medium">Domestic, Communal & Office</span>
                      <span className="text-teal-300 group-hover:text-teal-200 font-semibold text-xs">Select →</span>
                    </a>
                    <a
                      href="#quote"
                      onClick={(e) => {
                        e.preventDefault();
                        preselectService('Oven Cleaning');
                      }}
                      className="group flex items-center justify-between bg-slate-950/60 hover:bg-amber-500/15 border border-slate-700/90 hover:border-amber-400/60 rounded-xl px-4 py-3 text-slate-100 transition-all duration-150 hover:translate-x-0.5"
                    >
                      <span className="font-medium">Oven & Carpet Deep Cleaning</span>
                      <span className="text-amber-300 group-hover:text-amber-200 font-semibold text-xs">Select →</span>
                    </a>
                    <a
                      href="#quote"
                      onClick={(e) => {
                        e.preventDefault();
                        preselectService('Window Cleaning');
                      }}
                      className="group flex items-center justify-between bg-slate-950/60 hover:bg-sky-500/20 border border-slate-700/90 hover:border-sky-400/60 rounded-xl px-4 py-3 text-slate-100 transition-all duration-150 hover:translate-x-0.5"
                    >
                      <span className="font-medium">Windows, Gutters & Fascias</span>
                      <span className="text-sky-300 group-hover:text-sky-200 font-semibold text-xs">Select →</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== DEDICATED SERVICES SECTION ==================== */}
        <section id="services" className="py-16 md:py-24 bg-slate-50/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            {/* Section Heading */}
            <div className="max-w-3xl mx-auto text-center mb-14">
              <span className="text-teal-700 font-bold text-xs uppercase tracking-[0.16em]">What We Provide</span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-950 mt-2 mb-4 text-balance">
                Pro Cleaning Services in Bristol
              </h2>
              <p className="text-slate-600 text-lg">
                Every property is different. Explore our core specialist services below—click <strong>"View Details"</strong> on any service or add it directly to your free quote.
              </p>
            </div>

            {/* 5 Dedicated Core Service Cards + Bespoke Card */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
              {/* 1. Domestic & Commercial Cleaning (including Communal) */}
              <article className="group bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:shadow-teal-900/5 hover:-translate-y-1 hover:border-teal-300/80 transition-all duration-200 overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="h-1.5 w-full bg-gradient-to-r from-teal-500 to-emerald-500" />
                  <div className="p-6 sm:p-7 pb-0">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-50 to-emerald-100/70 ring-1 ring-teal-200/70 text-teal-700 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-200">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <h3 className="font-heading text-xl font-bold text-slate-950 mb-1.5">Domestic & Commercial Cleaning</h3>
                    <p className="text-xs font-semibold text-teal-700 tracking-wide uppercase mb-3">
                      Includes Regular Communal Cleaning
                    </p>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4">
                      Our team of trusted, professional cleaners can take the load off your busy routine. Tailored packages for homes, landlords, property management blocks, and after-hours business premises.
                    </p>

                    {/* Expandable Details */}
                    <div id="details-domestic" className={`service-details ${openDetails['details-domestic'] ? 'open' : ''}`}>
                      <div className="pt-3 pb-4 border-t border-slate-100 text-sm text-slate-600 space-y-2">
                        <p className="font-semibold text-slate-900">What's covered:</p>
                        <ul className="space-y-1.5 list-disc list-inside">
                          <li><strong>Regular Communal Area Cleaning:</strong> Stairwells, hallways, entrance glass, bin stores & handrails for flats & management companies.</li>
                          <li><strong>One-Off & End-of-Tenancy Deep Cleans:</strong> Floor-to-ceiling spotless cleans when moving in, moving out, or preparing for sale.</li>
                          <li><strong>Regular Domestic Cleans:</strong> Weekly or fortnightly housekeeping tailored to your needs.</li>
                          <li><strong>Office & Contract Cleans:</strong> When you finish working, we begin—after-hours cleaning so your business is fresh for the next day.</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 sm:px-7 py-4 mt-2 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between gap-3">
                  <button type="button" onClick={() => toggleDetails('details-domestic')} className="text-sm font-semibold text-slate-700 hover:text-teal-700 inline-flex items-center gap-1 cursor-pointer transition-colors">
                    <span>{openDetails['details-domestic'] ? 'Hide Details' : 'View Details'}</span>
                    <svg
                      className="w-4 h-4 transition-transform duration-200"
                      style={{ transform: openDetails['details-domestic'] ? 'rotate(180deg)' : 'rotate(0deg)' }}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <button type="button" onClick={() => preselectService('Domestic / Commercial Cleaning')} className="text-sm font-semibold bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-full shadow-xs hover:shadow transition-all duration-150 active:scale-[0.97] cursor-pointer whitespace-nowrap">
                    Quote This →
                  </button>
                </div>
              </article>

              {/* 2. Oven Cleaning */}
              <article className="group bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:shadow-amber-900/5 hover:-translate-y-1 hover:border-amber-300/80 transition-all duration-200 overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="h-1.5 w-full bg-gradient-to-r from-amber-400 to-orange-500" />
                  <div className="p-6 sm:p-7 pb-0">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-50 to-orange-100/80 ring-1 ring-amber-200/80 text-amber-600 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-200">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
                      </svg>
                    </div>
                    <h3 className="font-heading text-xl font-bold text-slate-950 mb-1.5">Oven Cleaning</h3>
                    <p className="text-xs font-semibold text-amber-700 tracking-wide uppercase mb-3">
                      Ovens, Hobs & Extractors
                    </p>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4">
                      Restore your kitchen appliances to a sparkling finish. We tackle baked-on grease, carbon deposits, and burnt-on food inside ovens, hobs, grills, and extractor hoods.
                    </p>

                    <div id="details-oven" className={`service-details ${openDetails['details-oven'] ? 'open' : ''}`}>
                      <div className="pt-3 pb-4 border-t border-slate-100 text-sm text-slate-600 space-y-2">
                        <p className="font-semibold text-slate-900">What's covered:</p>
                        <ul className="space-y-1.5 list-disc list-inside">
                          <li>Single ovens, double ovens, range cookers & Agas.</li>
                          <li>Removable racks, trays, fan plates & inner door glass cleaned thoroughly.</li>
                          <li>Gas/ceramic/induction hobs and extractor filters degreased.</li>
                          <li>Ideal standalone service or paired with a kitchen deep clean / end-of-tenancy.</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 sm:px-7 py-4 mt-2 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between gap-3">
                  <button type="button" onClick={() => toggleDetails('details-oven')} className="text-sm font-semibold text-slate-700 hover:text-teal-700 inline-flex items-center gap-1 cursor-pointer transition-colors">
                    <span>{openDetails['details-oven'] ? 'Hide Details' : 'View Details'}</span>
                    <svg
                      className="w-4 h-4 transition-transform duration-200"
                      style={{ transform: openDetails['details-oven'] ? 'rotate(180deg)' : 'rotate(0deg)' }}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <button type="button" onClick={() => preselectService('Oven Cleaning')} className="text-sm font-semibold bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-full shadow-xs hover:shadow transition-all duration-150 active:scale-[0.97] cursor-pointer whitespace-nowrap">
                    Quote This →
                  </button>
                </div>
              </article>

              {/* 3. Carpet Cleaning */}
              <article className="group bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:shadow-sky-900/5 hover:-translate-y-1 hover:border-sky-300/80 transition-all duration-200 overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="h-1.5 w-full bg-gradient-to-r from-sky-500 to-cyan-500" />
                  <div className="p-6 sm:p-7 pb-0">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-50 to-cyan-100/80 ring-1 ring-sky-200/80 text-sky-600 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-200">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                      </svg>
                    </div>
                    <h3 className="font-heading text-xl font-bold text-slate-950 mb-1.5">Carpet Cleaning</h3>
                    <p className="text-xs font-semibold text-sky-700 tracking-wide uppercase mb-3">
                      Deep Extraction & Stain Removal
                    </p>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4">
                      Revitalise tired carpets in homes, rented properties, and offices. Our deep hot-water extraction lifts embedded dirt, allergens, traffic-lane marks, and stubborn odours.
                    </p>

                    <div id="details-carpet" className={`service-details ${openDetails['details-carpet'] ? 'open' : ''}`}>
                      <div className="pt-3 pb-4 border-t border-slate-100 text-sm text-slate-600 space-y-2">
                        <p className="font-semibold text-slate-900">What's covered:</p>
                        <ul className="space-y-1.5 list-disc list-inside">
                          <li>Hot-water extraction deep clean that removes deep-seated grit and dust.</li>
                          <li>Pre-treatment for high-traffic areas, spills, and pet odours.</li>
                          <li>Fast-drying process safe for families and pets.</li>
                          <li>Available for bedrooms, lounges, stairs, landings, and communal hallways.</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 sm:px-7 py-4 mt-2 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between gap-3">
                  <button type="button" onClick={() => toggleDetails('details-carpet')} className="text-sm font-semibold text-slate-700 hover:text-teal-700 inline-flex items-center gap-1 cursor-pointer transition-colors">
                    <span>{openDetails['details-carpet'] ? 'Hide Details' : 'View Details'}</span>
                    <svg
                      className="w-4 h-4 transition-transform duration-200"
                      style={{ transform: openDetails['details-carpet'] ? 'rotate(180deg)' : 'rotate(0deg)' }}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <button type="button" onClick={() => preselectService('Carpet Cleaning')} className="text-sm font-semibold bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-full shadow-xs hover:shadow transition-all duration-150 active:scale-[0.97] cursor-pointer whitespace-nowrap">
                    Quote This →
                  </button>
                </div>
              </article>

              {/* 4. Window Cleaning */}
              <article className="group bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:shadow-cyan-900/5 hover:-translate-y-1 hover:border-cyan-300/80 transition-all duration-200 overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="h-1.5 w-full bg-gradient-to-r from-cyan-500 to-teal-500" />
                  <div className="p-6 sm:p-7 pb-0">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-50 to-teal-100/80 ring-1 ring-cyan-200/80 text-cyan-600 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-200">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 5a1 1 0 011-1h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm8-1v16M4 12h16" />
                      </svg>
                    </div>
                    <h3 className="font-heading text-xl font-bold text-slate-950 mb-1.5">Window Cleaning</h3>
                    <p className="text-xs font-semibold text-cyan-700 tracking-wide uppercase mb-3">
                      Pure-Water Pole & Traditional
                    </p>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4">
                      Crystal-clear, streak-free windows every time. We clean glass, frames, and sills for houses, flats, and commercial buildings using pure-water reach & wash and traditional methods.
                    </p>

                    <div id="details-window" className={`service-details ${openDetails['details-window'] ? 'open' : ''}`}>
                      <div className="pt-3 pb-4 border-t border-slate-100 text-sm text-slate-600 space-y-2">
                        <p className="font-semibold text-slate-900">What's covered:</p>
                        <ul className="space-y-1.5 list-disc list-inside">
                          <li>Pure-water telescopic pole system reaching upper-storey windows safely from the ground.</li>
                          <li>Traditional interior window cleaning for streak-free inside glass.</li>
                          <li>Frames, sills, conservatory roofs & porch glazing included as requested.</li>
                          <li>Available as a one-off clean or regular 4-weekly / 8-weekly round.</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 sm:px-7 py-4 mt-2 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between gap-3">
                  <button type="button" onClick={() => toggleDetails('details-window')} className="text-sm font-semibold text-slate-700 hover:text-teal-700 inline-flex items-center gap-1 cursor-pointer transition-colors">
                    <span>{openDetails['details-window'] ? 'Hide Details' : 'View Details'}</span>
                    <svg
                      className="w-4 h-4 transition-transform duration-200"
                      style={{ transform: openDetails['details-window'] ? 'rotate(180deg)' : 'rotate(0deg)' }}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <button type="button" onClick={() => preselectService('Window Cleaning')} className="text-sm font-semibold bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-full shadow-xs hover:shadow transition-all duration-150 active:scale-[0.97] cursor-pointer whitespace-nowrap">
                    Quote This →
                  </button>
                </div>
              </article>

              {/* 5. Gutter Cleaning */}
              <article className="group bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl hover:shadow-emerald-900/5 hover:-translate-y-1 hover:border-emerald-300/80 transition-all duration-200 overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="h-1.5 w-full bg-gradient-to-r from-emerald-500 to-teal-500" />
                  <div className="p-6 sm:p-7 pb-0">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-50 to-teal-100/80 ring-1 ring-emerald-200/80 text-emerald-700 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-200">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                    </div>
                    <h3 className="font-heading text-xl font-bold text-slate-950 mb-1.5">Gutter, Fascia & Soffit Cleaning</h3>
                    <p className="text-xs font-semibold text-emerald-700 tracking-wide uppercase mb-3">
                      Clearance & Exterior Wash
                    </p>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4">
                      Keep your property looking fresh. Do you have mildew growing on your gutters and fascia, or gutters overflowing and blocked with grime? We have all the right tools to make your property look its best once again.
                    </p>

                    <div id="details-gutter" className={`service-details ${openDetails['details-gutter'] ? 'open' : ''}`}>
                      <div className="pt-3 pb-4 border-t border-slate-100 text-sm text-slate-600 space-y-2">
                        <p className="font-semibold text-slate-900">What's covered:</p>
                        <ul className="space-y-1.5 list-disc list-inside">
                          <li>Full internal gutter clearance of leaves, moss, and debris to stop overflows & damp.</li>
                          <li>Downpipe checks to ensure free-flowing rainwater drainage.</li>
                          <li>External PVC fascia, soffit, and gutter washing to remove green algae & mildew.</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 sm:px-7 py-4 mt-2 border-t border-slate-100 bg-slate-50/50 flex items-center justify-between gap-3">
                  <button type="button" onClick={() => toggleDetails('details-gutter')} className="text-sm font-semibold text-slate-700 hover:text-teal-700 inline-flex items-center gap-1 cursor-pointer transition-colors">
                    <span>{openDetails['details-gutter'] ? 'Hide Details' : 'View Details'}</span>
                    <svg
                      className="w-4 h-4 transition-transform duration-200"
                      style={{ transform: openDetails['details-gutter'] ? 'rotate(180deg)' : 'rotate(0deg)' }}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  <button type="button" onClick={() => preselectService('Gutter Cleaning')} className="text-sm font-semibold bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-full shadow-xs hover:shadow transition-all duration-150 active:scale-[0.97] cursor-pointer whitespace-nowrap">
                    Quote This →
                  </button>
                </div>
              </article>

              {/* Additional Services Card (Patio Pressure Washing & More) */}
              <article className="group bg-gradient-to-br from-[#0b152c] via-[#0f1f3d] to-[#0d2f3a] text-white rounded-2xl border border-teal-500/25 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-200 overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="h-1.5 w-full bg-gradient-to-r from-teal-400 via-emerald-400 to-sky-400" />
                  <div className="p-6 sm:p-7 pb-0">
                    <div className="w-12 h-12 rounded-xl bg-teal-400/15 ring-1 ring-teal-400/30 text-teal-300 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-200">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    </div>
                    <h3 className="font-heading text-xl font-bold text-white mb-1.5">Need Something Else?</h3>
                    <p className="text-xs font-semibold text-teal-300 tracking-wide uppercase mb-3">
                      Patios, Valeting & Bespoke Jobs
                    </p>
                    <p className="text-slate-300 text-sm leading-relaxed mb-4">
                      Can't see what you're looking for? We don't list everything we do—including <strong>Patio Pressure Washing</strong>, <strong>Kitchen & Bathroom Deep Cleans</strong>, and <strong>Professional Car Valeting</strong>. Feel free to call us or mention it in your quote!
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 py-4 mt-2 border-t border-white/10 bg-slate-950/30 flex flex-wrap items-center justify-between gap-3">
                  <a href="tel:07780116220" className="text-sm font-semibold text-teal-300 hover:text-white transition tabular-nums">
                    Call 07780 116220
                  </a>
                  <a href="#quote" className="text-sm font-bold bg-gradient-to-r from-teal-400 to-emerald-400 hover:from-teal-300 hover:to-emerald-300 text-slate-950 px-4 py-2 rounded-full shadow-xs hover:shadow transition-all duration-150 whitespace-nowrap">
                    Ask for a Quote →
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ==================== ABOUT US, PACKAGES & INSURANCE ==================== */}
        <section id="about" className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            {/* Why Choose Us / Guarantees */}
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="text-teal-700 font-bold text-xs uppercase tracking-[0.16em]">Why Choose Glisten & Gleam</span>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-950 mt-2 mb-5 text-balance">
                  Friendly Support & Complete Peace of Mind
                </h2>
                <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6">
                  Our number 1 aim is to ensure our customers are always happy by providing a high level of service. If something isn't right, our friendly team are more than happy to help resolve any issues promptly.
                </p>
                <div className="bg-gradient-to-br from-teal-50/90 to-emerald-50/60 border border-teal-200/80 rounded-2xl p-6 shadow-xs">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-teal-600 to-emerald-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-heading font-bold text-slate-950 text-lg mb-1">Fully Insured — £2 Million Public Liability Cover</h3>
                      <p className="text-slate-700 text-sm leading-relaxed">
                        Caring for your property is our main concern when cleaning. However, in the unlikely event that we damage something, we will do our best to resolve any issues at that time. Our Public Liability cover is <strong>£2 million</strong>.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cleaning Packages Summary */}
              <div className="space-y-4">
                <h3 className="font-heading text-xl font-bold text-slate-950 mb-2">Flexible Cleaning Packages</h3>
                <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/80 hover:bg-white hover:border-teal-300 hover:shadow-md transition-all duration-200">
                  <h4 className="font-heading font-bold text-slate-950 mb-1">Once-Off Deep Clean</h4>
                  <p className="text-sm text-slate-600">
                    Particularly good if you are moving in or out of a property and want it spotless to live in or for sale. With our one-off cleans, we ensure your property is as clean as it can be from floor to ceiling.
                  </p>
                </div>
                <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/80 hover:bg-white hover:border-teal-300 hover:shadow-md transition-all duration-200">
                  <h4 className="font-heading font-bold text-slate-950 mb-1">Regular Clean</h4>
                  <p className="text-sm text-slate-600">
                    Time waits for no one! So why spend it cleaning? With our professional team of trusted cleaners, you can be confident we will stay on top of your cleaning requirements. All packages can be tailored to your needs.
                  </p>
                </div>
                <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/80 hover:bg-white hover:border-teal-300 hover:shadow-md transition-all duration-200">
                  <h4 className="font-heading font-bold text-slate-950 mb-1">Office, Commercial & Communal Contract Clean</h4>
                  <p className="text-sm text-slate-600">
                    We also cover cleans for businesses and communal blocks. When you finish working, we begin! With our after-hours team, we make sure your place of business or residential block is fresh for the next day.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== PICTURES OF OUR WORK (GALLERY) ==================== */}
        <section id="gallery" className="gallery-glow py-16 md:py-24 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <span className="text-teal-300 font-bold text-xs uppercase tracking-[0.16em]">Real Results Across Bristol</span>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white mt-2">Pictures of Our Work</h2>
              </div>
              <p className="text-slate-300 text-sm sm:text-base max-w-md">
                Click any photo to inspect our before-and-after transformations across interiors, gutters, fascias, and patios.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {GALLERY_ITEMS.map((item) => {
                const imgFailed = failedGalleryImages[item.title];
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setLightboxItem({ src: item.src, title: item.title })}
                    className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-800 border border-slate-700/80 hover:border-teal-400/70 hover:ring-2 hover:ring-teal-400/40 shadow-lg text-left focus:outline-none focus:ring-2 focus:ring-teal-400 transition-all duration-300 cursor-pointer"
                  >
                    {!imgFailed ? (
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() => setFailedGalleryImages((prev) => ({ ...prev, [item.title]: true }))}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-slate-800 to-slate-900 flex flex-col items-center justify-center p-4 text-center">
                        <svg className="w-8 h-8 text-teal-400 mb-2" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span className="text-xs text-slate-300 font-medium">{item.label}</span>
                      </div>
                    )}

                    {/* Top highlight framing: Category pill + Zoom indicator */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                      <span className="bg-slate-950/75 backdrop-blur-sm border border-white/15 text-teal-200 text-[11px] font-semibold px-2.5 py-0.5 rounded-full">
                        {item.category}
                      </span>
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 w-7 h-7 rounded-full bg-teal-400 text-slate-950 flex items-center justify-center shadow">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1010.5 18a7.5 7.5 0 006.15-3.35z" />
                        </svg>
                      </span>
                    </div>

                    {/* Scrim & Label */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/25 to-transparent flex items-end p-4">
                      <span className="font-heading font-semibold text-sm text-white group-hover:text-teal-200 transition-colors">
                        {item.label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ==================== TESTIMONIALS ==================== */}
        <section id="reviews" className="py-16 md:py-24 bg-slate-50/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="max-w-2xl mx-auto text-center mb-14">
              <span className="text-teal-700 font-bold text-xs uppercase tracking-[0.16em]">Testimonials</span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-950 mt-2 mb-3 text-balance">
                Trusted by Homeowners & Businesses Across Bristol
              </h2>
              <p className="text-slate-600">See what our local customers across Bristol and surrounding areas say about our work.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-7">
              {/* Review 1 */}
              <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm hover:shadow-md hover:border-teal-200 transition-all duration-200 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex text-amber-400 text-base tracking-wide" aria-label="5 out of 5 stars">
                      ★★★★★
                    </div>
                    <span className="text-xs font-semibold text-teal-700">Verified Local Client</span>
                  </div>
                  <blockquote className="text-slate-700 italic leading-relaxed mb-6">
                    “I have tried other cleaning companies, but this one is certainly the best of them all. It brings efficiency to a new level of simplicity.”
                  </blockquote>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-500 to-emerald-600 text-white font-heading font-bold flex items-center justify-center text-sm">JF</div>
                  <div>
                    <p className="font-heading font-bold text-slate-950 text-sm">Jane Faber</p>
                    <p className="text-xs text-slate-500">Bristol</p>
                  </div>
                </div>
              </div>

              {/* Review 2 */}
              <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm hover:shadow-md hover:border-teal-200 transition-all duration-200 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex text-amber-400 text-base tracking-wide" aria-label="5 out of 5 stars">
                      ★★★★★
                    </div>
                    <span className="text-xs font-semibold text-teal-700">Verified Local Client</span>
                  </div>
                  <blockquote className="text-slate-700 italic leading-relaxed mb-6">
                    “If you are looking for a high quality service, I highly recommend this one. They are the very best in the field, no compromise.”
                  </blockquote>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-800 to-slate-950 text-white font-heading font-bold flex items-center justify-center text-sm">JS</div>
                  <div>
                    <p className="font-heading font-bold text-slate-950 text-sm">John Smith</p>
                    <p className="text-xs text-slate-500">Kingswood</p>
                  </div>
                </div>
              </div>

              {/* Review 3 */}
              <div className="bg-white rounded-2xl border border-slate-200 p-7 shadow-sm hover:shadow-md hover:border-teal-200 transition-all duration-200 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex text-amber-400 text-base tracking-wide" aria-label="5 out of 5 stars">
                      ★★★★★
                    </div>
                    <span className="text-xs font-semibold text-teal-700">Verified Local Client</span>
                  </div>
                  <blockquote className="text-slate-700 italic leading-relaxed mb-6">
                    “The first time I tried their services, I was very pleased. Everything was so fabulous and easy. I'll never go back to working with anyone else.”
                  </blockquote>
                </div>
                <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-500 to-cyan-600 text-white font-heading font-bold flex items-center justify-center text-sm">MT</div>
                  <div>
                    <p className="font-heading font-bold text-slate-950 text-sm">Madelaine Taylor</p>
                    <p className="text-xs text-slate-500">Keynsham</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== INTERACTIVE CUSTOMER QUOTE REQUEST ==================== */}
        <section id="quote" className="py-16 md:py-24 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-teal-700 font-bold text-xs uppercase tracking-[0.16em]">Free No-Obligation Estimate</span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-slate-950 mt-2 mb-3">
                Request a Free Quote
              </h2>
              <p className="text-slate-600">
                Tell us which services you need and a few details about your property. Prefer to chat? Call us directly on{' '}
                <a href="tel:07780116220" className="font-semibold text-teal-700 hover:underline tabular-nums">07780 116220</a>.
              </p>
            </div>

            <div className="bg-slate-50/90 border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm">
              {/* Interactive Step Progress Header */}
              {!submittedQuote && (
                <div className="mb-8 pb-6 border-b border-slate-200">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex flex-wrap items-center gap-3 sm:gap-5 text-xs font-semibold">
                      <span className={`inline-flex items-center gap-1.5 transition-colors ${step1Done ? 'text-teal-700' : 'text-slate-600'}`}>
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold transition-colors ${step1Done ? 'bg-teal-600 text-white' : 'bg-slate-200 text-slate-700'}`}>
                          {step1Done ? '✓' : '1'}
                        </span>
                        Services
                      </span>
                      <span className="text-slate-300" aria-hidden="true">/</span>
                      <span className={`inline-flex items-center gap-1.5 transition-colors ${step2Done ? 'text-teal-700' : 'text-slate-600'}`}>
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold transition-colors ${step2Done ? 'bg-teal-600 text-white' : 'bg-slate-200 text-slate-700'}`}>
                          {step2Done ? '✓' : '2'}
                        </span>
                        Property
                      </span>
                      <span className="text-slate-300" aria-hidden="true">/</span>
                      <span className={`inline-flex items-center gap-1.5 transition-colors ${step3Done ? 'text-teal-700' : 'text-slate-600'}`}>
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-bold transition-colors ${step3Done ? 'bg-teal-600 text-white' : 'bg-slate-200 text-slate-700'}`}>
                          {step3Done ? '✓' : '3'}
                        </span>
                        Contact
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-slate-500 tabular-nums">
                      {completedStepsCount} of 3 steps complete
                    </span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-all duration-300 rounded-full"
                      style={{ width: `${(completedStepsCount / 3) * 100}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Quote Form */}
              {!submittedQuote && (
                <form id="quote-form" ref={quoteFormRef} onSubmit={handleSubmit} noValidate className="space-y-8">
                  {/* Step 1: Service Selection */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="font-heading font-bold text-slate-950 text-lg">
                        1. Select Services Needed <span className="text-rose-600">*</span>
                      </label>
                      <span className="text-xs font-medium text-slate-500">
                        {selectedServices.length > 0 ? `${selectedServices.length} selected` : 'Select one or more'}
                      </span>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {SERVICE_OPTIONS.map((option) => {
                        const checked = selectedServices.includes(option.value);
                        return (
                          <label
                            key={option.value}
                            className={`service-checkbox-card flex items-start justify-between gap-3 p-4 rounded-xl border cursor-pointer transition-all duration-150 ${
                              checked
                                ? 'border-teal-600 bg-teal-50/85 ring-2 ring-teal-500/30 shadow-xs'
                                : 'border-slate-200 bg-white hover:border-teal-400 hover:bg-teal-50/20'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <input
                                type="checkbox"
                                name="services"
                                value={option.value}
                                checked={checked}
                                onChange={() => toggleService(option.value)}
                                className="mt-1 h-4 w-4 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
                              />
                              <div>
                                <span className={`block font-semibold text-sm ${checked ? 'text-teal-950' : 'text-slate-900'}`}>
                                  {option.value}
                                </span>
                                <span className="block text-xs text-slate-500">{option.description}</span>
                              </div>
                            </div>
                            {checked && (
                              <span className="shrink-0 text-[11px] font-bold text-teal-700 bg-teal-100 px-2 py-0.5 rounded-full">
                                Added
                              </span>
                            )}
                          </label>
                        );
                      })}
                    </div>
                    <p id="err-services" className={`${errors.services ? '' : 'hidden'} text-rose-600 text-xs font-medium mt-2`}>
                      Please select at least one service.
                    </p>
                  </div>

                  {/* Step 2: Property Details */}
                  <div>
                    <h3 className="font-heading font-bold text-slate-950 text-lg mb-4">2. Property Details</h3>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div>
                        <label htmlFor="property-type" className="block text-sm font-medium text-slate-700 mb-1.5">
                          Property Type <span className="text-rose-600">*</span>
                        </label>
                        <select
                          id="property-type"
                          name="propertyType"
                          value={propertyType}
                          onChange={(e) => {
                            setPropertyType(e.target.value);
                            if (e.target.value) setErrors((prev) => ({ ...prev, propertyType: false }));
                          }}
                          required
                          className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-colors ${
                            propertyType ? 'border-teal-500 bg-teal-50/40 font-medium' : 'border-slate-300 bg-white'
                          }`}
                        >
                          <option value="">Select type...</option>
                          <option value="House">House</option>
                          <option value="Flat/Apartment">Flat / Apartment</option>
                          <option value="Communal Block">Communal Block</option>
                          <option value="Commercial Premises">Commercial Premises</option>
                        </select>
                        <p id="err-propertyType" className={`${errors.propertyType ? '' : 'hidden'} text-rose-600 text-xs mt-1`}>
                          Please choose a property type.
                        </p>
                      </div>

                      <div>
                        <label htmlFor="bedrooms" className="block text-sm font-medium text-slate-700 mb-1.5">
                          Number of Bedrooms <span className="text-rose-600">*</span>
                        </label>
                        <select
                          id="bedrooms"
                          name="bedrooms"
                          value={bedrooms}
                          onChange={(e) => {
                            setBedrooms(e.target.value);
                            if (e.target.value) setErrors((prev) => ({ ...prev, bedrooms: false }));
                          }}
                          required
                          className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-colors ${
                            bedrooms ? 'border-teal-500 bg-teal-50/40 font-medium' : 'border-slate-300 bg-white'
                          }`}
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
                        <p id="err-bedrooms" className={`${errors.bedrooms ? '' : 'hidden'} text-rose-600 text-xs mt-1`}>
                          Please select bedrooms or N/A.
                        </p>
                      </div>

                      <div>
                        <label htmlFor="frequency" className="block text-sm font-medium text-slate-700 mb-1.5">
                          Cleaning Frequency <span className="text-rose-600">*</span>
                        </label>
                        <select
                          id="frequency"
                          name="frequency"
                          value={frequency}
                          onChange={(e) => {
                            setFrequency(e.target.value);
                            if (e.target.value) setErrors((prev) => ({ ...prev, frequency: false }));
                          }}
                          required
                          className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-colors ${
                            frequency ? 'border-teal-500 bg-teal-50/40 font-medium' : 'border-slate-300 bg-white'
                          }`}
                        >
                          <option value="">Select frequency...</option>
                          <option value="One-off">One-off</option>
                          <option value="Weekly">Weekly</option>
                          <option value="Fortnightly">Fortnightly</option>
                          <option value="Monthly">Monthly</option>
                        </select>
                        <p id="err-frequency" className={`${errors.frequency ? '' : 'hidden'} text-rose-600 text-xs mt-1`}>
                          Please select frequency.
                        </p>
                      </div>

                      <div>
                        <label htmlFor="postcode" className="block text-sm font-medium text-slate-700 mb-1.5">
                          UK Postcode <span className="text-rose-600">*</span>
                        </label>
                        <input
                          type="text"
                          id="postcode"
                          name="postcode"
                          placeholder="e.g. BS16 4QG"
                          maxLength={8}
                          value={postcode}
                          onChange={(e) => handlePostcodeChange(e.target.value)}
                          required
                          className={`w-full rounded-xl border px-3.5 py-2.5 text-sm uppercase text-slate-900 placeholder:normal-case focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-colors ${
                            isValidUKPostcode(postcode) ? 'border-teal-500 bg-teal-50/40 font-medium' : 'border-slate-300 bg-white'
                          }`}
                        />
                        <p id="err-postcode" className={`${errors.postcode ? '' : 'hidden'} text-rose-600 text-xs mt-1`}>
                          Enter a valid UK postcode (e.g. BS16 4QG).
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Step 3: Contact Details */}
                  <div>
                    <h3 className="font-heading font-bold text-slate-950 text-lg mb-4">3. Your Contact Details</h3>
                    <div className="grid sm:grid-cols-3 gap-4 mb-4">
                      <div>
                        <label htmlFor="full-name" className="block text-sm font-medium text-slate-700 mb-1.5">
                          Full Name <span className="text-rose-600">*</span>
                        </label>
                        <input
                          type="text"
                          id="full-name"
                          name="fullName"
                          placeholder="Your full name"
                          value={fullName}
                          onChange={(e) => {
                            setFullName(e.target.value);
                            if (e.target.value.trim().length >= 2) setErrors((prev) => ({ ...prev, fullName: false }));
                          }}
                          required
                          className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-colors ${
                            fullName.trim().length >= 2 ? 'border-teal-500 bg-teal-50/40' : 'border-slate-300 bg-white'
                          }`}
                        />
                        <p id="err-fullName" className={`${errors.fullName ? '' : 'hidden'} text-rose-600 text-xs mt-1`}>
                          Please enter your full name.
                        </p>
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1.5">
                          Email Address <span className="text-rose-600">*</span>
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          placeholder="you@example.co.uk"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (isValidEmail(e.target.value.trim())) setErrors((prev) => ({ ...prev, email: false }));
                          }}
                          required
                          className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-colors ${
                            isValidEmail(email.trim()) ? 'border-teal-500 bg-teal-50/40' : 'border-slate-300 bg-white'
                          }`}
                        />
                        <p id="err-email" className={`${errors.email ? '' : 'hidden'} text-rose-600 text-xs mt-1`}>
                          Please enter a valid email address.
                        </p>
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1.5">
                          Phone Number <span className="text-rose-600">*</span>
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          placeholder="07700 900123"
                          value={phone}
                          onChange={(e) => {
                            setPhone(e.target.value);
                            if (isValidPhone(e.target.value.trim())) setErrors((prev) => ({ ...prev, phone: false }));
                          }}
                          required
                          className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-colors ${
                            isValidPhone(phone.trim()) ? 'border-teal-500 bg-teal-50/40' : 'border-slate-300 bg-white'
                          }`}
                        />
                        <p id="err-phone" className={`${errors.phone ? '' : 'hidden'} text-rose-600 text-xs mt-1`}>
                          Please enter a valid UK phone number.
                        </p>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="notes" className="block text-sm font-medium text-slate-700 mb-1.5">
                        Additional Notes <span className="text-slate-400 font-normal">(Optional)</span>
                      </label>
                      <textarea
                        id="notes"
                        name="notes"
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Tell us about specific areas (e.g. conservatory windows, number of carpets, parking access, preferred dates, or patio pressure washing)..."
                        className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Live Selection Summary Bar */}
                  <div
                    id="live-summary"
                    className={`rounded-2xl p-4 sm:p-5 text-sm border transition-all duration-200 ${
                      selectedServices.length > 0 || propertyType || bedrooms || frequency || postcode.trim()
                        ? 'bg-teal-50/60 border-teal-200'
                        : 'bg-white border-slate-200'
                    }`}
                  >
                    <p className="font-semibold text-slate-950 mb-1">Quote Summary:</p>
                    <p id="live-summary-text" className="text-slate-700">{getLiveSummaryText()}</p>
                  </div>

                  {submitError && (
                    <div role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                      {submitError}
                    </div>
                  )}

                  {/* Submit Button */}
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-slate-500">
                      Free, no-obligation quotation. We respect your privacy and will never share your details.
                    </p>
                    <button
                      type="submit"
                      id="submit-quote-btn"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 disabled:opacity-60 disabled:pointer-events-none text-white font-bold px-8 py-4 rounded-full shadow-md shadow-teal-600/20 hover:shadow-lg hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-150 cursor-pointer"
                    >
                      <span>{isSubmitting ? 'Sending Request...' : 'Submit Quote Request'}</span>
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </button>
                  </div>
                </form>
              )}

              {/* Confirmation State */}
              {submittedQuote && (
                <div id="quote-confirmation" ref={confirmationRef} className="text-center py-6 space-y-6">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-teal-100 to-emerald-100 text-teal-700 flex items-center justify-center mx-auto ring-4 ring-teal-50">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-slate-950 mb-2">Thank You! Your Quote Request is Sent</h3>
                    <p className="text-slate-600 max-w-lg mx-auto text-sm sm:text-base">
                      We have sent your details through and will get back to you as soon as possible. You can also send a direct email copy or call us right away for urgent bookings.
                    </p>
                  </div>

                  {/* Submitted Summary Box */}
                  <div id="submitted-summary-box" className="bg-white border border-slate-200 rounded-2xl p-6 text-left max-w-xl mx-auto text-sm space-y-2 shadow-sm">
                    {confirmationRows.map(([label, value]) => (
                      <div key={label} className="flex flex-col sm:flex-row sm:justify-between gap-1 py-1.5 border-b border-slate-100 last:border-0">
                        <span className="font-semibold text-slate-700">{label}:</span>
                        <span className="text-slate-950 sm:text-right">{value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <a
                      id="mailto-fallback-link"
                      href={mailtoHref}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white font-semibold px-6 py-3 rounded-full shadow-sm hover:-translate-y-0.5 transition-all duration-150"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      Send via Your Email App
                    </a>
                    <button
                      type="button"
                      onClick={resetQuoteForm}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 font-semibold px-6 py-3 rounded-full transition cursor-pointer"
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ==================== CONTACT & SERVICE AREA MAP ==================== */}
        <section id="contact" className="py-16 md:py-20 bg-slate-50/80 border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="grid lg:grid-cols-12 gap-8 items-stretch">
              {/* Contact Info Card */}
              <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-7 sm:p-8 shadow-sm flex flex-col justify-between">
                <div>
                  <span className="text-teal-700 font-bold text-xs uppercase tracking-[0.16em]">Get in Touch</span>
                  <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-950 mt-2 mb-4">Contact Glisten & Gleam</h2>
                  <p className="text-slate-600 text-sm mb-6">
                    We'd love to hear from you. Call us now for a FREE quotation or reach out by email—we'll get back to you as soon as we can.
                  </p>

                  <div className="space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 font-medium uppercase">Phone</p>
                        <a href="tel:07780116220" className="font-bold text-slate-950 text-base hover:text-teal-700 tabular-nums">07780 116220</a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 font-medium uppercase">Email</p>
                        <a href="mailto:glistenandgleamcleaning@outlook.com" className="font-semibold text-slate-950 break-all hover:text-teal-700">
                          glistenandgleamcleaning@outlook.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xs text-slate-500 font-medium uppercase">Address</p>
                        <p className="font-medium text-slate-950">13 Soundwell Rd, Staple Hill, Bristol, BS16 4QG</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-100">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1.5">Primary Service Areas</p>
                  <p className="text-sm font-semibold text-teal-700">Bristol and surrounding areas</p>
                </div>
              </div>

              {/* Embedded Google Map */}
              <div className="lg:col-span-7 rounded-2xl overflow-hidden border border-slate-200 shadow-sm min-h-[450px] bg-slate-200">
                <iframe
                  title="Glisten & Gleam Cleaning Location Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d50386370.16966982!2d-28.97031240435688!3d39.574487557118054!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48718f9130494f81%3A0x4e0524c1b76374b0!2sGlisten%20%26%20Gleam%20Cleaning!5e0!3m2!1sen!2sie!4v1797099302741!5m2!1sen!2sie"
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="w-full h-full min-h-[450px]"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ==================== FOOTER ==================== */}
      <footer className="bg-[#081226] text-slate-300 pt-14 pb-8 border-t border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-slate-800">
            {/* Brand Info */}
            <div>
              {!footerLogoError && (
                <img
                  src="/assets/aistudio/image_a43310fe.jpg"
                  alt="Glisten & Gleam Professional Cleaning"
                  className="h-14 sm:h-16 w-auto object-contain mb-4 [filter:contrast(1.15)_invert(1)_hue-rotate(180deg)_brightness(1.15)] mix-blend-lighten"
                  onError={() => setFooterLogoError(true)}
                />
              )}
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                We take pride in providing a high-level cleaning service in Bristol and surrounding areas. Fully insured with £2 million Public Liability cover.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-4">Quick Links</h4>
              <ul className="space-y-2.5 text-sm">
                <li><a href="#services" className="hover:text-teal-400 transition">Our Services</a></li>
                <li><a href="#about" className="hover:text-teal-400 transition">About Us & Packages</a></li>
                <li><a href="#gallery" className="hover:text-teal-400 transition">Pictures of Our Work</a></li>
                <li><a href="#reviews" className="hover:text-teal-400 transition">Customer Reviews</a></li>
                <li><a href="#quote" className="hover:text-teal-400 transition">Request a Free Quote</a></li>
              </ul>
            </div>

            {/* Services & Areas */}
            <div>
              <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-4">Services & Areas</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>Domestic, Commercial & Communal</li>
                <li>Oven, Hob & Extractor Cleaning</li>
                <li>Carpet Deep Extraction</li>
                <li>Pure-Water Window Cleaning</li>
                <li>Gutter, Fascia & Soffit Clearance</li>
                <li className="pt-1 text-teal-400 font-medium">Bristol and surrounding areas</li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-heading font-bold text-white text-sm uppercase tracking-wider mb-4">Contact Us</h4>
              <address className="not-italic text-sm space-y-2 text-slate-400">
                <p>13 Soundwell Rd<br />Staple Hill, Bristol<br />BS16 4QG</p>
                <p className="pt-1">
                  <a href="tel:07780116220" className="text-white font-semibold hover:text-teal-400 transition tabular-nums">07780 116220</a>
                </p>
                <p>
                  <a href="mailto:glistenandgleamcleaning@outlook.com" className="hover:text-teal-400 transition break-all">
                    glistenandgleamcleaning@outlook.com
                  </a>
                </p>
              </address>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
            <p>© <span id="year">{currentYear}</span> Glisten & Gleam Cleaning. All rights reserved.</p>
            <p>Professional Cleaning Services in Bristol and surrounding areas</p>
          </div>
        </div>
      </footer>

      {/* ==================== LIGHTBOX MODAL FOR GALLERY ==================== */}
      {lightboxItem && (
        <div
          id="lightbox"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxItem(null);
          }}
          className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
        >
          <div className="relative max-w-4xl w-full bg-slate-900 rounded-2xl overflow-hidden border border-slate-700 shadow-2xl">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-800">
              <h3 id="lightbox-title" className="font-heading font-bold text-white text-base">{lightboxItem.title}</h3>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image preview"
                className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition cursor-pointer"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-2 bg-black flex items-center justify-center">
              <img
                id="lightbox-img"
                src={lightboxItem.src}
                alt={lightboxItem.title}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
