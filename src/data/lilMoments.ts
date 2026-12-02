export type LilMomentsCategory = 'all' | 'maternity' | 'newborn' | 'toddler' | 'family';

export interface ExperienceItem {
  id: Exclude<LilMomentsCategory, 'all'>;
  number: string;
  label: string;
  title: string;
  description: string;
  ctaLabel: string;
  route: string;
  image: string;
  alt: string;
  aspectRatio: string;
}

export interface GalleryFrameItem {
  id: string;
  category: Exclude<LilMomentsCategory, 'all'>;
  categoryLabel: string;
  title: string;
  src: string;
  alt: string;
  aspectRatio: string;
  layoutVariant: 'tall' | 'detail' | 'wide' | 'portrait';
}

export interface ExperienceStageItem {
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  aspectRatio: string;
}

export const LIL_MOMENTS_CATEGORIES: { id: LilMomentsCategory; label: string }[] = [
  { id: 'all', label: 'All Moments' },
  { id: 'maternity', label: 'Maternity' },
  { id: 'newborn', label: 'Newborn' },
  { id: 'toddler', label: 'Toddler' },
  { id: 'family', label: 'Lifestyle & Family' },
];

export const LIL_MOMENTS_HERO = {
  eyebrow: 'A LITTLE WORLD OF BEAUTIFUL MEMORIES',
  titleLead: 'Little moments.',
  titleEmphasis: 'Forever memories.',
  supporting:
    'From the first heartbeat to the little steps that follow, every chapter deserves to be remembered.',
  primaryCta: 'EXPLORE THE EXPERIENCE',
  secondaryCta: 'BOOK A SESSION',
  bookingRoute: '/contact?enquiry=lil-moments',
  metaLeft: 'NEWBORN · MATERNITY · TODDLER · LIFESTYLE',
  metaRight: 'HYDERABAD, INDIA',
  mainImage: {
    src: '/assets/lil-moments/hero/maternity-hero.jpg',
    alt: 'Expecting mother in a champagne gold silk saree holding warm traditional incense',
    aspectRatio: '4 / 5',
  },
  overlapImage: {
    src: '/assets/lil-moments/newborn/newborn-portrait-01.jpg',
    alt: 'Sleeping newborn baby in a cream knit romper beside a crochet bunny',
    aspectRatio: '11 / 12',
  },
};

export const LIL_MOMENTS_PHILOSOPHY = {
  headingStart: 'Some moments are too ',
  headingEmphasis: 'precious',
  headingEnd: ' to let time take away.',
  paragraphs: [
    'Childhood moves quietly and beautifully. The tiny fingers, the first smiles, the little movements, and the love that surrounds them become memories we wish we could hold forever.',
    'At Lil Moments, we create photographs that let you return to those feelings, long after the moment has passed.',
  ],
  image: {
    src: '/assets/lil-moments/family/mother-baby-portrait.jpg',
    alt: 'Monochrome backlit portrait of a smiling mother holding her newborn baby',
    aspectRatio: '4 / 5',
  },
};

export const PHOTOGRAPHY_EXPERIENCES: ExperienceItem[] = [
  {
    id: 'maternity',
    number: '01',
    label: 'THE WAITING DAYS',
    title: 'Maternity',
    description: 'Celebrate the beauty of motherhood and the beginning of a new chapter.',
    ctaLabel: 'EXPLORE MATERNITY',
    route: '/lil-moments/maternity',
    image: '/assets/lil-moments/maternity/maternity-01.jpg',
    alt: 'Expecting mother in a flowing black chiffon gown against a soft studio backdrop',
    aspectRatio: '4 / 5',
  },
  {
    id: 'newborn',
    number: '02',
    label: 'THE FIRST DAYS',
    title: 'Newborn',
    description: 'Preserve the earliest days of a life that has already changed yours forever.',
    ctaLabel: 'EXPLORE NEWBORN',
    route: '/lil-moments/newborn',
    image: '/assets/lil-moments/newborn/newborn-portrait-01.jpg',
    alt: 'Peaceful sleeping newborn baby curled in soft rose fleece and white knitwear',
    aspectRatio: '11 / 12',
  },
  {
    id: 'toddler',
    number: '03',
    label: 'THE LITTLE ADVENTURES',
    title: 'Toddler',
    description:
      'Capture the little personalities, discoveries, and expressions that make childhood unforgettable.',
    ctaLabel: 'EXPLORE TODDLER',
    route: '/lil-moments/toddler',
    image: '/assets/lil-moments/toddler/toddler-lifestyle-01.jpg',
    alt: 'Playful toddler chef in a white apron dusted with flour holding a wooden spoon',
    aspectRatio: '4 / 5',
  },
  {
    id: 'family',
    number: '04',
    label: 'TOGETHER, ALWAYS',
    title: 'Lifestyle & Family',
    description: 'Beautifully honest photographs of the people and moments that make a family.',
    ctaLabel: 'EXPLORE FAMILY',
    route: '/lil-moments/family',
    image: '/assets/lil-moments/family/family-moment-01.jpg',
    alt: 'Parents sitting on a woven rug laughing and playing with their toddler daughter',
    aspectRatio: '3 / 2',
  },
];

export const LIL_MOMENTS_GALLERY: GalleryFrameItem[] = [
  {
    id: 'lm-gal-01',
    category: 'newborn',
    categoryLabel: 'Newborn',
    title: 'Quiet First Days',
    src: '/assets/lil-moments/newborn/newborn-portrait-01.jpg',
    alt: 'Sleeping newborn wrapped softly with lace pillow and knit toy',
    aspectRatio: '11 / 12',
    layoutVariant: 'tall',
  },
  {
    id: 'lm-gal-02',
    category: 'newborn',
    categoryLabel: 'Newborn',
    title: 'Curled in Warmth',
    src: '/assets/lil-moments/experience/experience-memories.jpg',
    alt: 'Baby resting on an ochre chunky-knit blanket holding a small teddy bear',
    aspectRatio: '1 / 1',
    layoutVariant: 'detail',
  },
  {
    id: 'lm-gal-03',
    category: 'maternity',
    categoryLabel: 'Maternity',
    title: 'Grace in Motion',
    src: '/assets/lil-moments/maternity/maternity-01.jpg',
    alt: 'Expecting mother cradling her bump in flowing black silk chiffon',
    aspectRatio: '4 / 5',
    layoutVariant: 'tall',
  },
  {
    id: 'lm-gal-04',
    category: 'family',
    categoryLabel: 'Lifestyle & Family',
    title: 'Home & Laughter',
    src: '/assets/lil-moments/family/family-moment-01.jpg',
    alt: 'Warm sunlit living-room moment with mother, father, and child playing together',
    aspectRatio: '3 / 2',
    layoutVariant: 'wide',
  },
  {
    id: 'lm-gal-05',
    category: 'toddler',
    categoryLabel: 'Toddler',
    title: 'Little Baker',
    src: '/assets/lil-moments/toddler/toddler-lifestyle-01.jpg',
    alt: 'Curious toddler in an apron blowing kisses amidst playful kitchen flour',
    aspectRatio: '4 / 5',
    layoutVariant: 'portrait',
  },
  {
    id: 'lm-gal-06',
    category: 'family',
    categoryLabel: 'Lifestyle & Family',
    title: 'Mother & Child',
    src: '/assets/lil-moments/family/mother-baby-portrait.jpg',
    alt: 'Intimate black-and-white silhouette of mother smiling down at her newborn',
    aspectRatio: '4 / 5',
    layoutVariant: 'portrait',
  },
  {
    id: 'lm-gal-07',
    category: 'maternity',
    categoryLabel: 'Maternity',
    title: 'Golden Waiting',
    src: '/assets/lil-moments/hero/maternity-hero.jpg',
    alt: 'Maternity portrait in champagne gold drape glowing amidst aromatic smoke',
    aspectRatio: '4 / 5',
    layoutVariant: 'detail',
  },
];

export const EXPERIENCE_STAGES: ExperienceStageItem[] = [
  {
    number: '01',
    title: 'THE CONNECTION',
    description:
      'We begin by understanding your family, your expectations, and the moments you want to preserve.',
    image: '/assets/lil-moments/experience/experience-connection.jpg',
    alt: 'Portrait of parents smiling closely together with their two children',
    aspectRatio: '1 / 1',
  },
  {
    number: '02',
    title: 'THE EXPERIENCE',
    description:
      'A calm and thoughtful session where natural expressions, genuine interactions, and little details take centre stage.',
    image: '/assets/lil-moments/behind-the-scenes/photographer-behind-the-scenes.jpg',
    alt: 'Playful unscripted first-birthday cake smash moment during a studio session',
    aspectRatio: '3 / 2',
  },
  {
    number: '03',
    title: 'THE MEMORIES',
    description:
      "Carefully created photographs that become part of your family's story for years to come.",
    image: '/assets/lil-moments/experience/experience-memories.jpg',
    alt: 'Warm newborn keepsake portrait cradled in chunky golden-ochre knitwear',
    aspectRatio: '1 / 1',
  },
];

export const PARENTS_NOTE_DATA = {
  headingStart: 'One day, these little moments will be the ',
  headingEmphasis: 'big memories.',
  paragraphs: [
    'The tiny hands that reach for yours. The little smile that lights up the room. The way your child fits perfectly in your arms. These moments may feel ordinary today, but they become extraordinary with time.',
    "Let's preserve them beautifully.",
  ],
  accentNote: 'With warmth, always.',
  image: {
    src: '/assets/lil-moments/family/mother-baby-portrait.jpg',
    alt: 'Mother gazing warmly at her newborn baby held gently in her arms',
    aspectRatio: '4 / 5',
  },
};

export const PHOTOGRAPHER_INTRO_DATA = {
  headingLead: 'A thoughtful eye for ',
  headingEmphasis: 'little stories.',
  paragraphs: [
    'Lil Moments is a creative photography world by Manish Linga, dedicated to capturing the beauty of motherhood, childhood, and family connections.',
    'With a thoughtful approach to light, expression, and composition, each session is designed to preserve the moments that matter most.',
  ],
  brandMark: 'LIL MOMENTS BY MANISH LINGA',
  ctaLabel: 'MEET THE PHOTOGRAPHER',
  ctaTo: '/about',
  photographerImage: {
    src: '/assets/manish/portrait/manish-portrait.jpg',
    fallbackSrc: '/assets/manish/portrait/manish-portrait.jpg',
    alt: 'Manish Linga, founder and photographer of Lil Moments',
    aspectRatio: '1 / 1',
  },
  detailImage: {
    src: '/assets/lil-moments/newborn/newborn-portrait-01.jpg',
    alt: 'Intimate newborn portrait from Lil Moments',
    aspectRatio: '11 / 12',
  },
};

export const LIL_MOMENTS_CTA_DATA = {
  headingLead: "Let's preserve your ",
  headingEmphasis: 'little moments.',
  supporting:
    "Every chapter of your family's story deserves to be remembered. We'd love to help you preserve yours.",
  ctaLabel: 'BOOK YOUR SESSION',
  ctaTo: '/contact?enquiry=lil-moments',
  meta: 'NEWBORN · MATERNITY · TODDLER · FAMILY',
  image: {
    src: '/assets/lil-moments/experience/experience-connection.jpg',
    alt: 'Warm studio portrait of parents holding their young children together',
    aspectRatio: '1 / 1',
  },
};
