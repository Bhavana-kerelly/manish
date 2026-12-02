export interface CollagePhotoItem {
  id: 'main' | 'side-left' | 'side-top' | 'side-bottom';
  src: string;
  fallbackSrc: string;
  alt: string;
  monochromeFallback?: boolean;
  restRotateZ: number;
  parallaxStrength: {
    x: number;
    y: number;
  };
}

export const COLLAGE_PHOTOS: CollagePhotoItem[] = [
  {
    id: 'main',
    src: '/images/portfolio/wedding-main.webp',
    fallbackSrc: '/assets/manish/fashion/fashion-07.jpg',
    alt: 'Black and white wedding portrait of bride and groom sharing an intimate moment',
    monochromeFallback: true,
    restRotateZ: -2,
    parallaxStrength: { x: 8, y: 6 },
  },
  {
    id: 'side-left',
    src: '/images/portfolio/wedding-side-left.webp',
    fallbackSrc: '/assets/manish/fashion/fashion-01.jpg',
    alt: 'Woman in an elegant white dress standing outdoors',
    monochromeFallback: true,
    restRotateZ: -1.5,
    parallaxStrength: { x: 13, y: 8 },
  },
  {
    id: 'side-top',
    src: '/images/portfolio/wedding-side-top.webp',
    fallbackSrc: '/assets/manish/fashion/fashion-02.jpg',
    alt: 'Outdoor editorial wedding portrait',
    monochromeFallback: true,
    restRotateZ: 1,
    parallaxStrength: { x: -10, y: 10 },
  },
  {
    id: 'side-bottom',
    src: '/images/portfolio/wedding-side-bottom.webp',
    fallbackSrc: '/assets/manish/hero/hero.jpg',
    alt: 'Black and white silhouette of a child running in an open landscape',
    monochromeFallback: true,
    restRotateZ: -3,
    parallaxStrength: { x: -14, y: -8 },
  },
];
