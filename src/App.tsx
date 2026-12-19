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
      console.error('Quote form
