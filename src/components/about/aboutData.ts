export const ABOUT_HERO_DATA = {
  eyebrow: 'THE PERSON BEHIND THE LENS',
  headingLines: [
    { lead: 'Not just capturing' },
    { lead: 'moments.' },
    { lead: '', emphasis: 'Creating perspectives.' },
  ],
  supporting: ['Fashion & Portrait Photographer', 'Hyderabad, India.'],
  image: '/images/about/manish-hero.webp',
  alt: 'Manish Linga holding a camera during a fashion photography shoot',
};

export const PHILOSOPHY_DATA = {
  label: 'THE PHILOSOPHY',
  statementSegments: [
    { text: '“Every', italic: false },
    { text: 'photograph', italic: false },
    { text: 'has', italic: false },
    { text: 'a', italic: false },
    { text: 'story.', italic: true, breakAfter: true },
    { text: 'My', italic: false },
    { text: 'perspective', italic: true },
    { text: 'brings', italic: false },
    { text: 'it', italic: false },
    { text: 'to', italic: false },
    { text: 'life.”', italic: true },
  ],
  supportingParagraph:
    'Photography is not simply about capturing what is in front of the lens. It is about understanding the mood, discovering the details and creating images that communicate something beyond the frame.',
};

export const PERSONAL_INTRO_DATA = {
  eyebrow: 'MEET MANISH LINGA',
  headingLines: ['Behind the lens,', 'beyond the frame.'],
  paragraphs: [
    'Manish Linga is a fashion and portrait photographer based in Hyderabad, driven by a passion for visual storytelling and creative expression.',
    'His work explores people, personality, style and the emotions that make every frame distinctive.',
    'Through photography, he brings together perspective, composition, light and creativity to create imagery that leaves a lasting impression.',
  ],
  signature: 'MANISH LINGA',
  roleLines: ['Fashion & Portrait Photographer', 'Hyderabad, India.'],
  ctaLabel: 'EXPLORE MY WORK',
  ctaTo: '/work',
  image: '/images/about/manish-portrait.webp',
  fallbackImage: '/assets/manish/portrait/manish-portrait.jpg',
  alt: 'Portrait of Manish Linga, fashion and portrait photographer',
};

export const CREATIVE_JOURNEY_DATA = {
  eyebrow: 'THE CREATIVE JOURNEY',
  headingLead: 'A journey shaped',
  headingEmphasis: 'by creativity.',
  supporting:
    'Every creative journey evolves through curiosity, experimentation and the desire to see things differently.',
  frames: [
    {
      id: 'journey-01',
      caption: '01 — THE VISION',
      image: '/images/about/journey-01.webp',
      fallbackImage: '/assets/manish/hero/camera-lens.jpg',
      alt: 'Manish Linga working with his camera',
      aspectRatio: '3 / 4',
    },
    {
      id: 'journey-02',
      caption: '02 — THE PROCESS',
      image: '/images/about/journey-02.webp',
      fallbackImage: '/assets/manish/hero/hero.jpg',
      alt: 'Fashion portrait photoshoot session in natural landscape',
      aspectRatio: '4 / 3',
    },
    {
      id: 'journey-03',
      caption: '03 — THE FRAME',
      image: '/images/about/journey-03.webp',
      fallbackImage: '/assets/manish/fashion/fashion-02.jpg',
      alt: 'Behind-the-scenes creative production moment',
      aspectRatio: '4 / 5',
    },
  ],
};

export const CREATIVE_VENTURES_DATA = {
  label: 'BEYOND THE LENS',
  headingLines: ['Different visions.', 'One creative spirit.'],
  supporting:
    "Beyond individual photography projects, Manish's creative vision extends into two distinct spaces, each built around a different approach to visual storytelling.",
  lilMoments: {
    brand: 'LIL MOMENTS',
    taglineLines: ['Little moments.', 'Forever stories.'],
    description:
      'A photography experience dedicated to newborn, maternity, toddler and lifestyle photography, preserving the meaningful moments that families treasure.',
    ctaLabel: 'EXPLORE LIL MOMENTS',
    href: 'https://www.instagram.com/lilmomentsbymanishlinga/',
    images: [
      {
        src: '/images/lil-moments/lil-01.webp',
        alt: 'Newborn portrait by Lil Moments',
        aspectRatio: '4 / 5',
      },
      {
        src: '/images/lil-moments/lil-02.webp',
        alt: 'Intimate family lifestyle photograph by Lil Moments',
        aspectRatio: '3 / 4',
      },
    ],
  },
  artsyStudio: {
    brand: 'ARTSY STUDIO',
    taglineLead: 'Designed for fashion.',
    taglineEmphasis: 'Built for creativity.',
    description:
      'A creative space in Hyderabad focused on editorial photography, fashion campaigns and lookbook productions.',
    ctaLabel: 'EXPLORE ARTSY STUDIO',
    href: 'https://www.instagram.com/artsystudio.hyderabad/',
    images: [
      {
        src: '/images/artsy-studio/artsy-01.webp',
        fallbackImage: '/assets/manish/fashion/fashion-03.jpg',
        alt: 'Editorial fashion campaign photograph by Artsy Studio',
        aspectRatio: '4 / 5',
      },
      {
        src: '/images/artsy-studio/artsy-02.webp',
        fallbackImage: '/assets/manish/fashion/fashion-01.jpg',
        alt: 'Studio fashion lookbook portrait by Artsy Studio',
        aspectRatio: '3 / 4',
      },
    ],
  },
};

export const BEHIND_SCENES_DATA = {
  eyebrow: 'BEHIND THE SCENES',
  headingLead: 'The moments',
  headingEmphasis: 'between the frames.',
  statement:
    'Behind every finished photograph is a process of observation, experimentation and creativity.',
  images: [
    {
      id: 'bts-01',
      src: '/images/about/bts-01.webp',
      alt: 'Wide behind-the-scenes moment on set',
      aspectRatio: '16 / 10',
    },
    {
      id: 'bts-02',
      src: '/images/about/bts-02.webp',
      alt: 'Portrait framing preparation during fashion shoot',
      aspectRatio: '3 / 4',
    },
    {
      id: 'bts-03',
      src: '/images/about/bts-03.webp',
      alt: 'Lighting and pose adjustment between frames',
      aspectRatio: '4 / 5',
    },
    {
      id: 'bts-04',
      src: '/images/about/bts-04.webp',
      alt: 'Camera lens detail between shots',
      aspectRatio: '1 / 1',
    },
    {
      id: 'bts-05',
      src: '/images/about/bts-05.webp',
      alt: 'Creative studio direction in progress',
      aspectRatio: '16 / 11',
    },
  ],
};

export const SELECTED_WORKS_DATA = {
  headingLead: 'A few frames.',
  headingEmphasis: 'A thousand stories.',
  ctaLabel: 'VIEW COMPLETE PORTFOLIO',
  ctaTo: '/work',
  works: [
    {
      id: 'work-01',
      index: '01',
      category: 'FASHION / PORTRAIT',
      src: '/images/portfolio/work-01.webp',
      fallbackImage: '/assets/manish/fashion/fashion-01.jpg',
      alt: 'Editorial fashion portrait in warm blazer',
      aspectRatio: '3 / 4',
    },
    {
      id: 'work-02',
      index: '02',
      category: 'EDITORIAL',
      src: '/images/portfolio/work-02.webp',
      fallbackImage: '/assets/manish/fashion/fashion-02.jpg',
      alt: 'Editorial fashion study in checkered tailoring',
      aspectRatio: '3 / 4',
    },
    {
      id: 'work-03',
      index: '03',
      category: 'FASHION / NIGHT',
      src: '/images/portfolio/work-03.webp',
      fallbackImage: '/assets/manish/fashion/fashion-03.jpg',
      alt: 'Night editorial fashion portrait',
      aspectRatio: '4 / 5',
    },
    {
      id: 'work-04',
      index: '04',
      category: 'OUTDOOR / EDITORIAL',
      src: '/images/portfolio/work-04.webp',
      fallbackImage: '/assets/manish/fashion/fashion-04.jpg',
      alt: 'Outdoor editorial composition',
      aspectRatio: '4 / 5',
    },
    {
      id: 'work-05',
      index: '05',
      category: 'MONOCHROME / PORTRAIT',
      src: '/images/portfolio/work-05.webp',
      fallbackImage: '/assets/manish/fashion/fashion-07.jpg',
      alt: 'Monochrome portrait study in directional shadow',
      aspectRatio: '4 / 5',
    },
  ],
};
