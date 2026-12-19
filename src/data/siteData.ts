export interface GalleryItem {
  id: string;
  image: string;
  title: string;
  description: string;
  ctaLabel?: string;
  ctaAction?: 'communal';
}

export interface ReviewItem {
  id: string;
  author: string;
  rating: number;
  quote: string;
  initials: string;
  badgeColor: string;
}

export interface ServiceDetail {
  id: string;
  title: string;
  badge: string;
  quoteValue: string;
  summary: string;
  points: string[];
  accentBg: string;
  accentText: string;
  badgeBg: string;
  badgeText: string;
}

/**
 * Resolves `/images/...` cleanly whether hosted at root domain `/`
 * or a GitHub Pages subpath like `/repo-name/`.
 */
export function resolveAssetPath(path: string): string {
  const base = import.meta.env.BASE_URL || '/';
  return `${base}${path.replace(/^\//, '')}`;
}

export const BUSINESS_INFO = {
  name: 'Glisten & Gleam Cleaning',
  shortName: 'Glisten & Gleam',
  tagline: 'Cleaning Services Bristol',
  phoneDisplay: '07780 116220',
  phoneHref: 'tel:07780116220',
  email: 'glistenandgleamcleaning@outlook.com',
  address: '13 Soundwell Rd, Staple Hill, Bristol, BS16 4QG',
  logoSmall: resolveAssetPath('/assets/aistudio/logo.jpg'),
const heroImage = resolveAssetPath('/assets/aistudio/public/images/communal-cleaning.jpeg');
};

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'window-cleaning',
    image: '/assets/aistudio/public/images/window-cleaning.jpeg',
    title: 'Pure-Water Window Cleaning',
    description:
      'Safe, ground-level reach-and-wash pure-water systems leaving upper-storey glass, frames, and sills crystal clear and streak-free.',
  },
  {
    id: 'commercial-cleaning',
    image: '/assets/aistudio/public/images/commercial-cleaning.jpeg',
    title: 'Commercial & Office Cleaning',
    description:
      'Thorough workplace sanitisation, desk disinfection, and contract maintenance tailored to keep Bristol businesses spotless.',
  },
  {
    id: 'carpet-cleaning',
    image: '/assets/aistudio/public/images/carpet-cleaning.jpeg',
    title: 'Deep Carpet Extraction',
    description:
      'High-powered hot-water extraction that lifts embedded dirt, allergens, and stains to revitalise residential and commercial carpets.',
  },
  {
    id: 'gutter-cleaning',
    image: '/assets/aistudio/public/images/gutter-cleaning.jpeg',
    title: 'Gutter, Fascia & Soffit Clearance',
    description:
      'High-reach vacuum clearance of leaves, moss, and debris, plus exterior PVC fascia washing to prevent overflows and damp.',
  },
  {
    id: 'domestic-cleaning',
    image: '/assets/aistudio/public/images/domestic-cleaning.jpeg',
    title: 'Domestic & Deep Home Cleaning',
    description:
      'Tailored weekly, fortnightly, or one-off deep cleans covering kitchens, bathrooms, and end-of-tenancy preparations.',
  },
  {
    id: 'communal-cleaning',
    image: '/assets/aistudio/public/images/communal-cleaning.jpeg',
    title: 'Communal Area & Block Management Cleaning',
    description:
      'Reliable, logged communal cleaning for HMOs, flats, and property management agencies across Bristol & South Wales.',
    ctaLabel: 'Explore Communal Cleaning →',
    ctaAction: 'communal',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'mark-gillow',
    author: 'Mark Gillow',
    rating: 5,
    quote:
      'What a fantastic company. Ashley and her team did an amazing job for us. Our client was very fussy and the level of cleaning was second to none. Would highly recommend.',
    initials: 'MG',
    badgeColor: 'bg-teal-600',
  },
  {
    id: 'jj-grace',
    author: 'JJ Grace',
    rating: 5,
    quote:
      'I would thoroughly recommend Ben, Ashley and their team! Have been using them for years to clean our properties and will continue to do so. Great price, value and friendly service',
    initials: 'JG',
    badgeColor: 'bg-slate-800',
  },
  {
    id: 'marianne-ghaderi',
    author: 'Marianne Ghaderi',
    rating: 5,
    quote:
      'Ben and Ashley are polite, professional and accommodating. The quality of their work is of a high standard and I have always been extremely happy with their level of service. Thank you for always being so responsive - highly recommend 5*!!',
    initials: 'MG',
    badgeColor: 'bg-sky-600',
  },
];

export const CORE_SERVICES: ServiceDetail[] = [
  {
    id: 'domestic',
    title: 'Domestic & Commercial Cleaning',
    badge: 'Includes Regular Communal Cleaning',
    quoteValue: 'Domestic / Commercial Cleaning',
    summary:
      'Our team of trusted, professional cleaners can take the load off your busy routine. Tailored packages for homes, landlords, property management blocks, and after-hours business premises.',
    points: [
      'Regular Communal Area Cleaning: Stairwells, hallways, entrance glass, bin stores & handrails for flats & management companies.',
      'One-Off & End-of-Tenancy Deep Cleans: Floor-to-ceiling spotless cleans when moving in, moving out, or preparing for sale.',
      'Regular Domestic Cleans: Weekly or fortnightly housekeeping tailored to your needs.',
      'Office & Contract Cleans: When you finish working, we begin—after-hours cleaning so your business is fresh for the next day.',
    ],
    accentBg: 'bg-teal-50',
    accentText: 'text-teal-700',
    badgeBg: 'bg-teal-100',
    badgeText: 'text-teal-800',
  },
  {
    id: 'oven',
    title: 'Oven Cleaning',
    badge: 'Ovens, Hobs & Extractors',
    quoteValue: 'Oven Cleaning',
    summary:
      'Restore your kitchen appliances to a sparkling finish. We tackle baked-on grease, carbon deposits, and burnt-on food inside ovens, hobs, grills, and extractor hoods.',
    points: [
      'Single ovens, double ovens, range cookers & Agas.',
      'Removable racks, trays, fan plates & inner door glass cleaned thoroughly.',
      'Gas/ceramic/induction hobs and extractor filters degreased.',
      'Ideal standalone service or paired with a kitchen deep clean / end-of-tenancy.',
    ],
    accentBg: 'bg-amber-50',
    accentText: 'text-amber-600',
    badgeBg: 'bg-amber-100',
    badgeText: 'text-amber-800',
  },
  {
    id: 'carpet',
    title: 'Carpet Cleaning',
    badge: 'Deep Extraction & Stain Removal',
    quoteValue: 'Carpet Cleaning',
    summary:
      'Revitalise tired carpets in homes, rented properties, and offices. Our deep hot-water extraction lifts embedded dirt, allergens, traffic-lane marks, and stubborn odours.',
    points: [
      'Hot-water extraction deep clean that removes deep-seated grit and dust.',
      'Pre-treatment for high-traffic areas, spills, and pet odours.',
      'Fast-drying process safe for families and pets.',
      'Available for bedrooms, lounges, stairs, landings, and communal hallways.',
    ],
    accentBg: 'bg-sky-50',
    accentText: 'text-sky-600',
    badgeBg: 'bg-sky-100',
    badgeText: 'text-sky-800',
  },
  {
    id: 'window',
    title: 'Window Cleaning',
    badge: 'Pure-Water Pole & Traditional',
    quoteValue: 'Window Cleaning',
    summary:
      'Crystal-clear, streak-free windows every time. We clean glass, frames, and sills for houses, flats, and commercial buildings using pure-water reach & wash and traditional methods.',
    points: [
      'Pure-water telescopic pole system reaching upper-storey windows safely from the ground.',
      'Traditional interior window cleaning for streak-free inside glass.',
      'Frames, sills, conservatory roofs & porch glazing included as requested.',
      'Available as a one-off clean or regular 4-weekly / 8-weekly round.',
    ],
    accentBg: 'bg-cyan-50',
    accentText: 'text-cyan-600',
    badgeBg: 'bg-cyan-100',
    badgeText: 'text-cyan-800',
  },
  {
    id: 'gutter',
    title: 'Gutter, Fascia & Soffit Cleaning',
    badge: 'Clearance & Exterior Wash',
    quoteValue: 'Gutter Cleaning',
    summary:
      'Keep your property looking fresh. Do you have mildew growing on your gutters and fascia, or gutters overflowing and blocked with grime? We have all the right tools to make your property look its best once again.',
    points: [
      'Full internal gutter clearance of leaves, moss, and debris to stop overflows & damp.',
      'Downpipe checks to ensure free-flowing rainwater drainage.',
      'External PVC fascia, soffit, and gutter washing to remove green algae & mildew.',
    ],
    accentBg: 'bg-emerald-50',
    accentText: 'text-emerald-700',
    badgeBg: 'bg-emerald-100',
    badgeText: 'text-emerald-800',
  },
];

export const COMMUNAL_PHOTO_PROOF_ITEMS = [
  {
    area: 'Bathrooms',
    description:
      'Mandatory same-day photos of shower heads, trays (silicone & drains), sinks, toilet interiors, and mopped floors.',
    tags: ['Shower heads', 'Trays (silicone & drains)', 'Sinks', 'Toilet interiors', 'Floors'],
  },
  {
    area: 'Kitchens',
    description:
      'Timestamped images verifying sanitised sinks, cooker tops, work surfaces, floors, skirting boards, and dryer filter interiors.',
    tags: ['Sinks & cooker tops', 'Surfaces & floors', 'Skirting boards', 'Dryer filter interiors'],
  },
  {
    area: 'Hallways & Stairs',
    description:
      'Clear photographic confirmation of thoroughly hoovered stairs, landings, and freshly presented entranceways.',
    tags: ['Hoovered stairs', 'Landings', 'Entranceways'],
  },
];

export const COMMUNAL_BENEFITS = [
  {
    number: '01',
    title: 'Maintaining Cleanliness & Presentation',
    description:
      'First impressions protect tenant satisfaction and rental value. Shared hallways, kitchens, and bathrooms stay hygienic, fresh, and welcoming.',
  },
  {
    number: '02',
    title: 'Protecting & Maintaining the Property',
    description:
      'Scheduled care prevents grime build-up, limescale, grease, and moisture damage—extending the lifespan of flooring, fixtures, and paintwork.',
  },
  {
    number: '03',
    title: 'Early Identification of Maintenance Issues',
    description:
      'Regular on-site attendance helps spot leaks, water damage, mould, faulty lighting, and wear & tear before they escalate into costly repairs.',
  },
  {
    number: '04',
    title: 'Photographic Evidence & Reporting',
    description:
      'Every visit includes live timestamped logging and same-day photo proof for clear audit trails, invoice approval, and landlord accountability.',
  },
  {
    number: '05',
    title: 'Consistent Oversight & Peace of Mind',
    description:
      'Reliable scheduling across Bristol & South Wales means block managers and letting agents spend less time chasing contractors and handling complaints.',
  },
];

export const COMMUNAL_CHECKLIST = [
  {
    title: 'Floors & Dusting',
    items: [
      'Hoover and mop all communal areas and bathrooms',
      'Dust skirting boards, ceilings, and light fittings (cobwebs removed)',
      'Clean window sills and blinds monthly',
    ],
  },
  {
    title: 'Communal Kitchens',
    items: [
      'Wipe doors and door handles thoroughly',
      'Clean sinks, taps, and cooker hobs',
      'Wipe tops of communal appliances',
      'Degrease exterior cabinets and handles',
      'Clean communal dining tables and wipe interior windows monthly',
    ],
  },
  {
    title: 'Communal Bathrooms',
    items: [
      'Clean and disinfect toilets, sinks, showers, and baths',
      'Remove limescale and early mould build-up',
      'Leave mirrors and glass screens streak-free',
    ],
  },
  {
    title: 'Other Areas & Safety',
    items: [
      'Wipe light switches across communal zones',
      'Clean the front entrance door monthly',
      'Empty dryer lint filters during each scheduled visit',
      'All cleaning performed strictly between 8:30 a.m. and 5:00 p.m.',
      'Full PPE and safe disinfection protocols followed on every site',
    ],
  },
  {
    title: 'Waste & Issue Reporting',
    items: [
      'Tenant bins and recycling are not emptied by cleaners',
      'Excessive rubbish, overflowing bins, and dumped waste are reported immediately',
      'Access issues or excessive items left in communal areas are flagged promptly',
    ],
    isNotice: true,
  },
];

export const QUOTE_SERVICE_OPTIONS = [
  { value: 'Domestic / Commercial Cleaning', label: 'Domestic / Commercial Cleaning', hint: 'One-off, regular or office cleans' },
  { value: 'Regular Communal Cleaning', label: 'Regular Communal Cleaning', hint: 'Flats, HMOs & block contracts' },
  { value: 'Oven Cleaning', label: 'Oven Cleaning', hint: 'Ovens, hobs & extractors' },
  { value: 'Carpet Cleaning', label: 'Carpet Cleaning', hint: 'Deep extraction & stain removal' },
  { value: 'Window Cleaning', label: 'Window Cleaning', hint: 'Pure-water pole & interior' },
  { value: 'Gutter Cleaning', label: 'Gutter Cleaning', hint: 'Clearance, fascias & soffits' },
];
