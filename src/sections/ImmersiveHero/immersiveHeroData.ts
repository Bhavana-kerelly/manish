export interface CreativeWorldItem {
  id: string;
  position: 'left' | 'center' | 'right';
  brand: string;
  trademark?: boolean;
  descriptionLines: string[];
  ctaLabel: string;
  image: string;
  fallbackImage?: string;
  alt: string;
  targetSectionId: string;
}

export const HERO_MAIN_PORTRAIT = {
  src: '/images/hero/manish-hero.webp',
  fallbackSrc: '/assets/manish/fashion/fashion-01.jpg',
  alt: 'Fashion editorial portrait in warm champagne light',
};

export const CREATIVE_WORLDS: CreativeWorldItem[] = [
  {
    id: 'manish-linga',
    position: 'left',
    brand: 'MANISH LINGA',
    trademark: true,
    descriptionLines: ['Photography', 'Fashion · Portraits'],
    ctaLabel: 'Explore',
    image: '/images/hero/manish-panel.webp',
    fallbackImage: '/assets/manish/fashion/fashion-01.jpg',
    alt: 'Woman in an elegant black outfit — Manish Linga fashion portrait',
    targetSectionId: '#the-frame',
  },
  {
    id: 'lil-moments',
    position: 'center',
    brand: 'Lil Moments',
    descriptionLines: ['Newborn · Maternity · Toddler'],
    ctaLabel: 'Explore',
    image: '/images/hero/lil-moments-panel.webp',
    alt: 'Newborn baby sleeping in a soft cream knitted blanket — Lil Moments',
    targetSectionId: '#lil-moments',
  },
  {
    id: 'artsy-studio',
    position: 'right',
    brand: 'Artsy Studio',
    descriptionLines: ['Editorial · Campaign', 'Lookbook Shoots'],
    ctaLabel: 'Explore',
    image: '/images/hero/artsy-panel.webp',
    fallbackImage: '/assets/manish/fashion/fashion-03.jpg',
    alt: 'Editorial fashion model in a dramatic red gown — Artsy Studio',
    targetSectionId: '#the-frame',
  },
];
