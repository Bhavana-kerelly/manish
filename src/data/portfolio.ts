export type PortfolioCategory = 'all' | 'fashion' | 'portraits' | 'editorial' | 'personal';

export type ImageOrientation = 'portrait' | 'landscape' | 'square';

export interface PortfolioProject {
  id: string;
  index: string;
  title: string;
  slug: string;
  category: Exclude<PortfolioCategory, 'all'>;
  categoryLabel: string;
  coverImage: string;
  fallbackImage?: string;
  galleryImages: string[];
  description: string;
  featured: boolean;
  orientation: ImageOrientation;
  aspectRatio: string;
  sizeClass: 'wide' | 'tall' | 'medium' | 'compact';
  location?: string;
}

export interface CollectionOverview {
  id: Exclude<PortfolioCategory, 'all'>;
  number: string;
  title: string;
  tagline: string;
  image: string;
  fallbackImage?: string;
  alt: string;
  aspectRatio: string;
}

export interface CreativeIdentityItem {
  id: string;
  name: string;
  description: string;
  image: string;
  fallbackImage?: string;
  alt: string;
  ctaLabel: string;
  href?: string;
  targetSectionId?: string;
  tone: 'editorial' | 'warm' | 'studio';
}

export const PORTFOLIO_CATEGORIES: { id: PortfolioCategory; label: string }[] = [
  { id: 'all', label: 'All Works' },
  { id: 'fashion', label: 'Fashion' },
  { id: 'portraits', label: 'Portraits' },
  { id: 'editorial', label: 'Editorial' },
  { id: 'personal', label: 'Personal Projects' },
];

export const FEATURED_STORY = {
  eyebrow: '01 / FEATURED STORY',
  title: 'The Art of Expression',
  description: 'A study of personality, light, and visual storytelling.',
  mainImage: {
    src: '/images/portfolio/featured/featured-main.webp',
    fallbackSrc: '/assets/manish/fashion/fashion-01.jpg',
    alt: 'Editorial fashion portrait study in warm natural light',
    aspectRatio: '3 / 4',
  },
  overlapImage: {
    src: '/images/portfolio/featured/featured-overlap.webp',
    fallbackSrc: '/assets/manish/fashion/fashion-07.jpg',
    alt: 'Monochrome portrait detail with directional shadow',
    aspectRatio: '4 / 5',
  },
  lowerImage: {
    src: '/images/portfolio/featured/featured-lower.webp',
    fallbackSrc: '/assets/manish/hero/hero.jpg',
    alt: 'Environmental fashion composition against natural rock formation',
    aspectRatio: '4 / 5',
  },
};

export const COLLECTION_OVERVIEWS: CollectionOverview[] = [
  {
    id: 'fashion',
    number: '01',
    title: 'FASHION',
    tagline: 'Movement. Form. Identity.',
    image: '/images/portfolio/fashion/fashion-cover.webp',
    fallbackImage: '/assets/manish/fashion/fashion-03.jpg',
    alt: 'Fashion photography collection by Manish Linga',
    aspectRatio: '4 / 5',
  },
  {
    id: 'portraits',
    number: '02',
    title: 'PORTRAITS',
    tagline: 'Presence. Character. Light.',
    image: '/images/portfolio/portraits/portraits-cover.webp',
    fallbackImage: '/assets/manish/fashion/fashion-06.jpg',
    alt: 'Portrait photography collection by Manish Linga',
    aspectRatio: '3 / 4',
  },
  {
    id: 'editorial',
    number: '03',
    title: 'EDITORIAL',
    tagline: 'Atmosphere. Narrative. Poise.',
    image: '/images/portfolio/editorial/editorial-cover.webp',
    fallbackImage: '/assets/manish/fashion/fashion-04.jpg',
    alt: 'Editorial photography collection by Manish Linga',
    aspectRatio: '4 / 5',
  },
  {
    id: 'personal',
    number: '04',
    title: 'PERSONAL PROJECTS',
    tagline: 'Observation. Stillness. Form.',
    image: '/images/portfolio/personal/personal-cover.webp',
    fallbackImage: '/assets/manish/fashion/fashion-05.jpg',
    alt: 'Personal photography projects by Manish Linga',
    aspectRatio: '3 / 2',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'archive-01',
    index: '01',
    title: 'Warm Tailoring Study',
    slug: 'warm-tailoring-study',
    category: 'fashion',
    categoryLabel: 'Fashion',
    coverImage: '/images/portfolio/archive/archive-01.webp',
    fallbackImage: '/assets/manish/fashion/fashion-01.jpg',
    galleryImages: ['/assets/manish/fashion/fashion-01.jpg'],
    description: 'Soft studio light across structured brown tailoring.',
    featured: true,
    orientation: 'portrait',
    aspectRatio: '720 / 948',
    sizeClass: 'tall',
    location: 'Hyderabad, India',
  },
  {
    id: 'archive-02',
    index: '02',
    title: 'Print & Checkered Study',
    slug: 'print-checkered-study',
    category: 'editorial',
    categoryLabel: 'Editorial',
    coverImage: '/images/portfolio/archive/archive-02.webp',
    fallbackImage: '/assets/manish/fashion/fashion-02.jpg',
    galleryImages: ['/assets/manish/fashion/fashion-02.jpg'],
    description: 'Editorial portrait balancing pattern, posture, and texture.',
    featured: false,
    orientation: 'portrait',
    aspectRatio: '720 / 944',
    sizeClass: 'medium',
    location: 'Hyderabad, India',
  },
  {
    id: 'archive-03',
    index: '03',
    title: 'After Hours Movement',
    slug: 'after-hours-movement',
    category: 'fashion',
    categoryLabel: 'Fashion',
    coverImage: '/images/portfolio/archive/archive-03.webp',
    fallbackImage: '/assets/manish/fashion/fashion-03.jpg',
    galleryImages: ['/assets/manish/fashion/fashion-03.jpg'],
    description: 'Night flash and motion in an outdoor fashion frame.',
    featured: true,
    orientation: 'portrait',
    aspectRatio: '720 / 884',
    sizeClass: 'tall',
  },
  {
    id: 'archive-04',
    index: '04',
    title: 'Open Terrain',
    slug: 'open-terrain',
    category: 'editorial',
    categoryLabel: 'Editorial',
    coverImage: '/images/portfolio/archive/archive-04.webp',
    fallbackImage: '/assets/manish/fashion/fashion-04.jpg',
    galleryImages: ['/assets/manish/fashion/fashion-04.jpg'],
    description: 'Outdoor editorial session framed against rugged hills.',
    featured: false,
    orientation: 'portrait',
    aspectRatio: '712 / 900',
    sizeClass: 'medium',
  },
  {
    id: 'archive-05',
    index: '05',
    title: 'Afternoon Table',
    slug: 'afternoon-table',
    category: 'personal',
    categoryLabel: 'Personal Projects',
    coverImage: '/images/portfolio/archive/archive-05.webp',
    fallbackImage: '/assets/manish/fashion/fashion-05.jpg',
    galleryImages: ['/assets/manish/fashion/fashion-05.jpg'],
    description: 'Candid environmental portrait in natural daylight.',
    featured: false,
    orientation: 'landscape',
    aspectRatio: '716 / 472',
    sizeClass: 'wide',
  },
  {
    id: 'archive-06',
    index: '06',
    title: 'Silk & Grace',
    slug: 'silk-and-grace',
    category: 'portraits',
    categoryLabel: 'Portraits',
    coverImage: '/images/portfolio/archive/archive-06.webp',
    fallbackImage: '/assets/manish/fashion/fashion-06.jpg',
    galleryImages: ['/assets/manish/fashion/fashion-06.jpg'],
    description: 'Traditional portrait anchored in expression and detail.',
    featured: false,
    orientation: 'portrait',
    aspectRatio: '720 / 892',
    sizeClass: 'medium',
  },
  {
    id: 'archive-07',
    index: '07',
    title: 'Shadow & Smile',
    slug: 'shadow-and-smile',
    category: 'portraits',
    categoryLabel: 'Portraits',
    coverImage: '/images/portfolio/archive/archive-07.webp',
    fallbackImage: '/assets/manish/fashion/fashion-07.jpg',
    galleryImages: ['/assets/manish/fashion/fashion-07.jpg'],
    description: 'Monochrome study shaped by a single beam of light.',
    featured: true,
    orientation: 'portrait',
    aspectRatio: '716 / 892',
    sizeClass: 'tall',
  },
  {
    id: 'archive-08',
    index: '08',
    title: 'Stone Arch Study',
    slug: 'stone-arch-study',
    category: 'personal',
    categoryLabel: 'Personal Projects',
    coverImage: '/images/portfolio/archive/archive-08.webp',
    fallbackImage: '/assets/manish/hero/hero.jpg',
    galleryImages: ['/assets/manish/hero/hero.jpg'],
    description: 'Scale and stillness beneath natural granite formations.',
    featured: true,
    orientation: 'portrait',
    aspectRatio: '4 / 5',
    sizeClass: 'compact',
  },
];

export const FULL_BLEED_MOMENT = {
  src: '/images/portfolio/featured/full-bleed.webp',
  fallbackSrc: '/assets/manish/hero/hero.jpg',
  alt: 'Cinematic editorial photograph under natural rock formation',
  caption: 'A different perspective. Every time.',
};

export const CREATIVE_IDENTITIES: CreativeIdentityItem[] = [
  {
    id: 'manish-linga',
    name: 'MANISH LINGA',
    description: 'Fashion and portrait photography.',
    image: '/images/portfolio/fashion/fashion-cover.webp',
    fallbackImage: '/assets/manish/fashion/fashion-01.jpg',
    alt: 'Manish Linga fashion and portrait photography',
    ctaLabel: 'VIEW ARCHIVE',
    targetSectionId: '#editorial-archive',
    tone: 'editorial',
  },
  {
    id: 'lil-moments',
    name: 'LIL MOMENTS BY MANISH LINGA',
    description: 'Newborn, maternity, toddler, and lifestyle photography.',
    image: '/images/lil-moments/lil-01.webp',
    alt: 'Lil Moments newborn and family photography',
    ctaLabel: 'EXPLORE LIL MOMENTS',
    href: 'https://www.instagram.com/lilmomentsbymanishlinga/',
    tone: 'warm',
  },
  {
    id: 'artsy-studio',
    name: 'ARTSY STUDIO HYDERABAD',
    description: 'Editorial, campaign, and lookbook photography.',
    image: '/images/artsy-studio/artsy-01.webp',
    fallbackImage: '/assets/manish/fashion/fashion-03.jpg',
    alt: 'Artsy Studio editorial and lookbook photography',
    ctaLabel: 'EXPLORE ARTSY STUDIO',
    href: 'https://www.instagram.com/artsystudio.hyderabad/',
    tone: 'studio',
  },
];
