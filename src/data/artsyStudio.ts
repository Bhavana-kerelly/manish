export type ArtsyCategory = 'all' | 'editorial' | 'campaigns' | 'lookbooks';

export interface CreativeOfferingItem {
  id: Exclude<ArtsyCategory, 'all'>;
  number: string;
  label: string;
  title: string;
  description: string;
  ctaLabel: string;
  route: string;
  layoutVariant: 'editorial' | 'campaign' | 'lookbook';
  primaryImage: {
    src: string;
    alt: string;
    aspectRatio: string;
    caption: string;
  };
  secondaryImage?: {
    src: string;
    alt: string;
    aspectRatio: string;
  };
}

export interface CreativeWorkFrame {
  id: string;
  category: Exclude<ArtsyCategory, 'all'>;
  metaCode: string;
  title: string;
  src: string;
  alt: string;
  aspectRatio: string;
  alignment: 'dominant' | 'inset' | 'detail' | 'wide' | 'tall' | 'lookbook';
  parallaxSpeed?: number;
}

export interface CreativeProcessStage {
  number: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  aspectRatio: string;
}

export interface StudioBtsFrame {
  id: string;
  label: string;
  caption: string;
  src: string;
  alt: string;
  aspectRatio: string;
  slot: 'environment' | 'lighting' | 'camera' | 'set' | 'bts' | 'collaboration';
  parallaxOffset: number;
}

export interface AudienceCollaborator {
  id: string;
  number: string;
  label: string;
  descriptor: string;
  previewImage: string;
  previewAlt: string;
}

export const ARTSY_CATEGORIES: { id: ArtsyCategory; label: string }[] = [
  { id: 'all', label: 'ALL WORK' },
  { id: 'editorial', label: 'EDITORIAL' },
  { id: 'campaigns', label: 'CAMPAIGNS' },
  { id: 'lookbooks', label: 'LOOKBOOKS' },
];

export const ARTSY_HERO_DATA = {
  eyebrow: 'ARTSY STUDIO HYDERABAD',
  titleLineOne: 'Designed for fashion.',
  titleLineTwo: 'Built for creativity.',
  supporting:
    'A creative space for fashion imagery, visual experimentation, and brand storytelling.',
  primaryCta: 'EXPLORE OUR WORK',
  secondaryCta: 'START A PROJECT',
  bookingRoute: '/contact?enquiry=artsy-studio',
  bottomLeft: 'EDITORIAL · CAMPAIGN · LOOKBOOK',
  bottomRight: 'HYDERABAD, INDIA',
  dominantImage: {
    indexLabel: '01 / CAMPAIGN FRAME',
    src: '/images/artsy-studio/hero/artsy-hero-fashion.jpg',
    alt: 'Artsy Studio Hyderabad bold fashion editorial campaign photograph',
    aspectRatio: '16 / 10',
  },
  overlappingImage: {
    indexLabel: '02 / DETAIL STUDY',
    src: '/images/artsy-studio/editorial/editorial-fashion-01.jpg',
    alt: 'Overlapping sculptural high-fashion editorial detail study',
    aspectRatio: '3 / 4',
  },
};

export const STUDIO_INTRO_DATA = {
  eyebrow: 'THE CREATIVE STUDIO',
  headingLineOne: 'More than a studio.',
  headingLineTwo: 'A space for ideas to ',
  headingEmphasis: 'become imagery.',
  description:
    'Artsy Studio Hyderabad is a creative photography environment built around fashion, visual storytelling, and artistic expression. From editorial concepts to campaign imagery and lookbook productions, we bring ideas into carefully crafted visual form.',
  capabilitiesNotice: 'Studio focus areas (configurable per brief)',
  capabilities: [
    { number: '01', title: 'CREATIVE DIRECTION' },
    { number: '02', title: 'PHOTOGRAPHY' },
    { number: '03', title: 'VISUAL STORYTELLING' },
  ],
  images: {
    wide: {
      src: '/images/artsy-studio/studio/studio-fashion-shoot-wide.jpg',
      alt: 'Wide studio view of a fashion photography shoot in progress',
      aspectRatio: '16 / 10',
      caption: 'FIG 01 — SET ENVIRONMENT',
    },
    detail: {
      src: '/images/artsy-studio/editorial/editorial-detail-01.jpg',
      alt: 'Close-up editorial styling and garment silhouette detail',
      aspectRatio: '4 / 5',
      caption: 'FIG 02 — FORM & DETAIL',
    },
    bts: {
      src: '/images/artsy-studio/behind-the-scenes/studio-behind-the-scenes-01.jpg',
      alt: 'Behind-the-scenes camera and light framing during an editorial shoot',
      aspectRatio: '3 / 4',
      caption: 'FIG 03 — BEHIND THE FRAME',
    },
  },
};

export const CREATIVE_OFFERINGS: CreativeOfferingItem[] = [
  {
    id: 'editorial',
    number: '01',
    label: 'VISUAL EXPRESSION',
    title: 'Editorial',
    description:
      'Concept-driven imagery that explores style, identity, and creative expression.',
    ctaLabel: 'EXPLORE EDITORIAL',
    route: '/artsy-studio/editorial',
    layoutVariant: 'editorial',
    primaryImage: {
      src: '/images/artsy-studio/editorial/editorial-portrait-02.jpg',
      alt: 'High-fashion editorial portrait with sculptural pose and dramatic lighting',
      aspectRatio: '3 / 4',
      caption: '01 / VISUAL EXPRESSION',
    },
  },
  {
    id: 'campaigns',
    number: '02',
    label: 'BRAND STORYTELLING',
    title: 'Campaigns',
    description:
      'Distinctive visual imagery designed to bring brand identities and creative ideas to life.',
    ctaLabel: 'EXPLORE CAMPAIGNS',
    route: '/artsy-studio/campaigns',
    layoutVariant: 'campaign',
    primaryImage: {
      src: '/images/artsy-studio/campaigns/campaign-fashion-01.jpg',
      alt: 'Wide commercial fashion brand campaign frame showcasing designer silhouettes',
      aspectRatio: '21 / 10',
      caption: '02 / BRAND CAMPAIGN',
    },
  },
  {
    id: 'lookbooks',
    number: '03',
    label: 'COLLECTION PRESENTATION',
    title: 'Lookbooks',
    description:
      'Clean, considered photography that presents collections, silhouettes, and details with clarity.',
    ctaLabel: 'EXPLORE LOOKBOOKS',
    route: '/artsy-studio/lookbooks',
    layoutVariant: 'lookbook',
    primaryImage: {
      src: '/images/artsy-studio/lookbooks/lookbook-collection-01.jpg',
      alt: 'Full-length fashion collection lookbook portrait in clean neutral studio light',
      aspectRatio: '4 / 5',
      caption: '03A / SILHOUETTE',
    },
    secondaryImage: {
      src: '/images/artsy-studio/lookbooks/lookbook-detail-01.jpg',
      alt: 'Textural garment tailoring and fabric close-up from designer lookbook',
      aspectRatio: '4 / 5',
    },
  },
];

export const SELECTED_CREATIVE_WORK: CreativeWorkFrame[] = [
  {
    id: 'acw-01',
    category: 'editorial',
    metaCode: 'EDITORIAL / 01',
    title: 'Form & Contrast Study',
    src: '/images/artsy-studio/selected-work/work-editorial-01.jpg',
    alt: 'Full-height vertical fashion editorial portrait in sculpted shadow',
    aspectRatio: '3 / 4',
    alignment: 'tall',
    parallaxSpeed: 18,
  },
  {
    id: 'acw-02',
    category: 'campaigns',
    metaCode: 'CAMPAIGN / 02',
    title: 'Seasonal Collection I',
    src: '/images/artsy-studio/selected-work/work-campaign-01.jpg',
    alt: 'Wide fashion campaign frame with bold directional studio lighting',
    aspectRatio: '16 / 10',
    alignment: 'wide',
    parallaxSpeed: -14,
  },
  {
    id: 'acw-03',
    category: 'lookbooks',
    metaCode: 'LOOKBOOK / 03',
    title: 'Architectural Tailoring',
    src: '/images/artsy-studio/selected-work/work-lookbook-01.jpg',
    alt: 'Studio lookbook portrait highlighting clean garment structure',
    aspectRatio: '4 / 5',
    alignment: 'lookbook',
    parallaxSpeed: 12,
  },
  {
    id: 'acw-04',
    category: 'editorial',
    metaCode: 'EDITORIAL / 04',
    title: 'Drape & Motion Detail',
    src: '/images/artsy-studio/selected-work/work-editorial-detail-02.jpg',
    alt: 'Close-up styling detail emphasizing texture, handwork, and movement',
    aspectRatio: '1 / 1',
    alignment: 'detail',
    parallaxSpeed: -10,
  },
  {
    id: 'acw-05',
    category: 'campaigns',
    metaCode: 'CAMPAIGN / 05',
    title: 'Monochrome Visual Concept',
    src: '/images/artsy-studio/selected-work/work-campaign-02.jpg',
    alt: 'Experimental campaign composition in deep charcoal and studio stone tones',
    aspectRatio: '4 / 5',
    alignment: 'dominant',
    parallaxSpeed: 16,
  },
  {
    id: 'acw-06',
    category: 'lookbooks',
    metaCode: 'LOOKBOOK / 06',
    title: 'Runway Silhouette Series',
    src: '/images/artsy-studio/selected-work/work-lookbook-02.jpg',
    alt: 'Editorial lookbook photograph presenting designer collection proportions',
    aspectRatio: '3 / 4',
    alignment: 'inset',
    parallaxSpeed: -12,
  },
];

export const CREATIVE_PROCESS_STAGES: CreativeProcessStage[] = [
  {
    number: '01',
    title: 'THE IDEA',
    description:
      'Understanding the concept, visual direction, and purpose behind the project.',
    image: '/images/artsy-studio/studio/process-idea.jpg',
    alt: 'Visual moodboard and early creative direction reference study',
    aspectRatio: '4 / 5',
  },
  {
    number: '02',
    title: 'THE DIRECTION',
    description:
      'Defining the visual language, composition, styling direction, and photographic approach.',
    image: '/images/artsy-studio/editorial/process-direction.jpg',
    alt: 'Styling preparation and visual composition planning before shooting',
    aspectRatio: '4 / 5',
  },
  {
    number: '03',
    title: 'THE SHOOT',
    description:
      'Bringing the concept to life through photography, lighting, and creative collaboration.',
    image: '/images/artsy-studio/behind-the-scenes/process-shoot-bts.jpg',
    alt: 'Behind-the-scenes view of active fashion photoshoot and camera direction',
    aspectRatio: '4 / 5',
  },
  {
    number: '04',
    title: 'THE FINAL FRAME',
    description:
      'Refining the selected imagery into a cohesive visual story.',
    image: '/images/artsy-studio/campaigns/process-final-frame.jpg',
    alt: 'Finished editorial fashion campaign photograph',
    aspectRatio: '4 / 5',
  },
];

export const STUDIO_BTS_FRAMES: StudioBtsFrame[] = [
  {
    id: 'bts-01',
    label: 'STUDIO / ENVIRONMENT',
    caption: 'Creative Workspace',
    src: '/images/artsy-studio/studio/bts-studio-environment.jpg',
    alt: 'Minimal studio environment prepared for fashion production',
    aspectRatio: '16 / 10',
    slot: 'environment',
    parallaxOffset: -18,
  },
  {
    id: 'bts-02',
    label: 'STUDIO / LIGHTING',
    caption: 'Directional Light Shaping',
    src: '/images/artsy-studio/behind-the-scenes/bts-lighting-setup.jpg',
    alt: 'Studio lighting setup sculpted for fashion portraiture',
    aspectRatio: '4 / 5',
    slot: 'lighting',
    parallaxOffset: 22,
  },
  {
    id: 'bts-03',
    label: 'EQUIPMENT / OPTICS',
    caption: 'Camera & Lens Precision',
    src: '/images/artsy-studio/behind-the-scenes/bts-camera-detail.jpg',
    alt: 'Close-up camera and lens preparation before an editorial take',
    aspectRatio: '1 / 1',
    slot: 'camera',
    parallaxOffset: -12,
  },
  {
    id: 'bts-04',
    label: 'ON SET / TALENT',
    caption: 'Expression & Movement',
    src: '/images/artsy-studio/behind-the-scenes/bts-model-on-set.jpg',
    alt: 'Model captured mid-pose during a studio fashion shoot',
    aspectRatio: '3 / 4',
    slot: 'set',
    parallaxOffset: 24,
  },
  {
    id: 'bts-05',
    label: 'BEHIND THE SCENES',
    caption: 'Collaboration in Focus',
    src: '/images/artsy-studio/behind-the-scenes/studio-behind-the-scenes-02.jpg',
    alt: 'Behind-the-scenes creative team alignment on set',
    aspectRatio: '4 / 3',
    slot: 'bts',
    parallaxOffset: -16,
  },
];

export const CREATIVE_AUDIENCES: AudienceCollaborator[] = [
  {
    id: 'designers',
    number: '01',
    label: 'Fashion Designers',
    descriptor: 'Signature collection lookbooks & visual narratives',
    previewImage: '/images/artsy-studio/lookbooks/lookbook-collection-01.jpg',
    previewAlt: 'Fashion designer collection lookbook silhouette',
  },
  {
    id: 'labels',
    number: '02',
    label: 'Clothing Labels',
    descriptor: 'Seasonal campaign imagery built for distinct brand identity',
    previewImage: '/images/artsy-studio/campaigns/campaign-fashion-01.jpg',
    previewAlt: 'Clothing label campaign visual direction',
  },
  {
    id: 'brands',
    number: '03',
    label: 'Emerging Brands',
    descriptor: 'Foundational visual languages & launch editorials',
    previewImage: '/images/artsy-studio/editorial/editorial-fashion-01.jpg',
    previewAlt: 'Contemporary visual campaign for an emerging label',
  },
  {
    id: 'models',
    number: '04',
    label: 'Models & Talent',
    descriptor: 'Art-directed editorial portraiture & expressive tests',
    previewImage: '/images/artsy-studio/editorial/editorial-portrait-02.jpg',
    previewAlt: 'Editorial portrait study for fashion talent',
  },
  {
    id: 'teams',
    number: '05',
    label: 'Creative Teams',
    descriptor: 'Collaborative visual experiments between stylists and artists',
    previewImage: '/images/artsy-studio/behind-the-scenes/studio-behind-the-scenes-01.jpg',
    previewAlt: 'Creative team collaboration during an editorial session',
  },
  {
    id: 'agencies',
    number: '06',
    label: 'Agencies',
    descriptor: 'Focused commercial imagery produced with clarity and direction',
    previewImage: '/images/artsy-studio/selected-work/work-campaign-02.jpg',
    previewAlt: 'Commercial agency campaign photograph',
  },
];

export const STUDIO_MANISH_CONNECTION = {
  eyebrow: 'CREATIVE DIRECTION & ORIGIN',
  headingStart: 'A creative vision, brought to life through ',
  headingEmphasis: 'photography.',
  supporting:
    'Artsy Studio Hyderabad is part of the creative world of Manish Linga, bringing together a passion for fashion imagery, visual experimentation, and thoughtful storytelling.',
  ctaLabel: 'DISCOVER MANISH LINGA',
  ctaTo: '/about',
  image: {
    src: '/images/artsy-studio/behind-the-scenes/manish-studio-director.jpg',
    fallbackSrc: '/assets/manish/portrait/manish-portrait.jpg',
    alt: 'Manish Linga behind the camera, founder and creative director of Artsy Studio Hyderabad',
    aspectRatio: '4 / 5',
  },
};

export const ARTSY_CTA_DATA = {
  eyebrow: 'EDITORIAL · CAMPAIGN · LOOKBOOK',
  headingLead: 'Have an idea worth ',
  headingEmphasis: 'creating?',
  supporting:
    "Let's turn your next creative direction into imagery that makes a statement.",
  ctaLabel: 'START A PROJECT',
  ctaTo: '/contact?enquiry=artsy-studio',
  meta: 'ARTSY STUDIO HYDERABAD · COMMERCIAL & EDITORIAL ENQUIRIES',
  image: {
    src: '/images/artsy-studio/campaigns/artsy-cta-campaign.jpg',
    alt: 'High-contrast luxury fashion campaign visual for Artsy Studio Hyderabad',
    aspectRatio: '4 / 5',
  },
};
