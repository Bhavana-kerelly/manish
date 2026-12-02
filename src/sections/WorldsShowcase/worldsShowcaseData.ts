export interface ShowcaseTitleLine {
  lead: string;
  emphasis?: string;
}

export interface ShowcaseBandItem {
  id: 'lil-moments' | 'artsy-studio';
  eyebrow: string;
  titleLines: ShowcaseTitleLine[];
  ctaLabel: string;
  imageLayout: 'left' | 'right';
  image: string;
  fallbackImages: string[];
  alt: string;
  targetSectionId: string;
}

export const SHOWCASE_BANDS: ShowcaseBandItem[] = [
  {
    id: 'lil-moments',
    eyebrow: 'LIL MOMENTS',
    titleLines: [
      { lead: '', emphasis: 'Little moments.' },
      { lead: '', emphasis: 'Forever stories.' },
    ],
    ctaLabel: 'EXPLORE',
    imageLayout: 'left',
    image: '/assets/lil-moments/newborn/newborn-01.jpg',
    fallbackImages: ['/images/hero/lil-moments-panel.webp'],
    alt: 'Newborn baby sleeping softly in warm cream knitwear — Lil Moments',
    targetSectionId: '#through-my-lens',
  },
  {
    id: 'artsy-studio',
    eyebrow: 'ARTSY STUDIO',
    titleLines: [
      { lead: 'Designed for fashion.' },
      { lead: 'Built for ', emphasis: 'creativity.' },
    ],
    ctaLabel: 'EXPLORE',
    imageLayout: 'right',
    image: '/assets/artsy-studio/editorial/editorial-01.jpg',
    fallbackImages: ['/images/hero/artsy-panel.webp', '/assets/manish/fashion/fashion-01.jpg'],
    alt: 'Fashion editorial portrait in warm architectural light — Artsy Studio',
    targetSectionId: '#the-frame',
  },
];
