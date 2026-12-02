export type CreativeIdentityId = 'manish' | 'lil-moments' | 'artsy-studio';

export type PreferredContactMethod = 'email' | 'phone' | 'whatsapp';
export type PreferredContactTime = 'morning' | 'afternoon' | 'evening' | 'flexible';

export interface CreativeIdentityOption {
  id: CreativeIdentityId;
  number: string;
  title: string;
  categoryLabel: string;
  description: string;
  selectionLabel: string;
  image: string;
  fallbackSrc?: string;
  alt: string;
  aspectRatio: string;
}

export interface CommonEnquiryValues {
  fullName: string;
  email: string;
  phone: string;
  preferredContactMethod: PreferredContactMethod | '';
  preferredContactTime: PreferredContactTime | '';
  message: string;
}

export interface ManishSpecificValues {
  interest: string;
  preferredDate: string;
  additionalDetails: string;
}

export interface LilMomentsSpecificValues {
  interest: string;
  expectedOrBirthDate: string;
  preferredSessionPeriod: string;
  additionalDetails: string;
}

export interface ArtsySpecificValues {
  projectType: string;
  brandName: string;
  estimatedDate: string;
  referenceLink: string;
}

export interface BrandSpecificState {
  manish: ManishSpecificValues;
  'lil-moments': LilMomentsSpecificValues;
  'artsy-studio': ArtsySpecificValues;
}

export interface EnquirySubmissionPayload {
  identity: CreativeIdentityId;
  identityTitle: string;
  common: CommonEnquiryValues;
  details: ManishSpecificValues | LilMomentsSpecificValues | ArtsySpecificValues;
  submittedAt: string;
  sourceUrl: string;
}

export type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error' | 'unconfigured';

export interface SubmissionResult {
  ok: boolean;
  status: Exclude<SubmissionStatus, 'idle' | 'submitting'>;
  message: string;
}

export const INITIAL_COMMON_VALUES: CommonEnquiryValues = {
  fullName: '',
  email: '',
  phone: '',
  preferredContactMethod: '',
  preferredContactTime: '',
  message: '',
};

export const INITIAL_BRAND_SPECIFIC_VALUES: BrandSpecificState = {
  manish: {
    interest: '',
    preferredDate: '',
    additionalDetails: '',
  },
  'lil-moments': {
    interest: '',
    expectedOrBirthDate: '',
    preferredSessionPeriod: '',
    additionalDetails: '',
  },
  'artsy-studio': {
    projectType: '',
    brandName: '',
    estimatedDate: '',
    referenceLink: '',
  },
};

export const CONTACT_HERO_DATA = {
  eyebrow: 'GET IN TOUCH',
  headingLineOne: 'Every great story',
  headingLineTwoLead: 'starts with a ',
  headingEmphasis: 'conversation.',
  supporting:
    "Whether you're planning a portrait session, celebrating a new arrival, or creating something for your brand, we'd love to hear what you have in mind.",
  metadata: 'MANISH LINGA · LIL MOMENTS · ARTSY STUDIO',
  scrollCue: "TELL US WHAT YOU'RE CREATING ↓",
  image: {
    src: '/images/contact/hero/contact-hero-portrait.jpg',
    fallbackSrc: '/assets/manish/portrait/manish-portrait.jpg',
    alt: 'Manish Linga, fashion and portrait photographer based in Hyderabad',
    aspectRatio: '4 / 5',
  },
};

export const CREATIVE_IDENTITIES: CreativeIdentityOption[] = [
  {
    id: 'manish',
    number: '01',
    title: 'Manish Linga',
    categoryLabel: 'FASHION & PORTRAIT PHOTOGRAPHY',
    description:
      'For portrait sessions, fashion photography, editorial concepts, and personal creative projects.',
    selectionLabel: 'ENQUIRE ABOUT PHOTOGRAPHY',
    image: '/images/contact/brands/brand-manish-linga.jpg',
    fallbackSrc: '/assets/manish/fashion/fashion-01.jpg',
    alt: 'Fashion and editorial portrait photography by Manish Linga',
    aspectRatio: '4 / 5',
  },
  {
    id: 'lil-moments',
    number: '02',
    title: 'Lil Moments',
    categoryLabel: 'NEWBORN · MATERNITY · TODDLER · FAMILY',
    description:
      'For expecting parents, newborn sessions, childhood portraits, and meaningful family moments.',
    selectionLabel: 'ENQUIRE ABOUT LIL MOMENTS',
    image: '/images/contact/brands/brand-lil-moments.jpg',
    alt: 'Maternity, newborn, and family portraiture by Lil Moments',
    aspectRatio: '4 / 5',
  },
  {
    id: 'artsy-studio',
    number: '03',
    title: 'Artsy Studio',
    categoryLabel: 'EDITORIAL · CAMPAIGN · LOOKBOOK',
    description:
      'For fashion designers, brands, campaigns, lookbooks, and creative collaborations.',
    selectionLabel: 'START A CREATIVE PROJECT',
    image: '/images/contact/brands/brand-artsy-studio.jpg',
    alt: 'Editorial and commercial campaign production by Artsy Studio Hyderabad',
    aspectRatio: '4 / 5',
  },
];

export const MANISH_INTEREST_OPTIONS = [
  'Fashion',
  'Portrait',
  'Editorial',
  'Personal Project',
  'Other',
];

export const LIL_MOMENTS_INTEREST_OPTIONS = [
  'Maternity',
  'Newborn',
  'Toddler',
  'Family & Lifestyle',
];

export const LIL_MOMENTS_SESSION_PERIODS = ['Morning', 'Afternoon', 'Evening', 'Flexible'];

export const ARTSY_PROJECT_TYPE_OPTIONS = [
  'Editorial',
  'Fashion Campaign',
  'Lookbook',
  'Brand Photography',
  'Creative Collaboration',
  'Other',
];

export const INSTAGRAM_CHANNELS = [
  {
    brand: 'Manish Linga Photography',
    handle: '@manish_linga_photography',
    url: 'https://www.instagram.com/manish_linga_photography/',
  },
  {
    brand: 'Lil Moments by Manish Linga',
    handle: '@lilmomentsbymanishlinga',
    url: 'https://www.instagram.com/lilmomentsbymanishlinga/',
  },
  {
    brand: 'Artsy Studio Hyderabad',
    handle: '@artsystudio.hyderabad',
    url: 'https://www.instagram.com/artsystudio.hyderabad/',
  },
];

// Environment-driven contact configuration (null when unconfigured — never fabricated)
const env = import.meta.env ?? {};

export const STUDIO_DIRECT_CONFIG = {
  email: typeof env.VITE_STUDIO_EMAIL === 'string' && env.VITE_STUDIO_EMAIL.trim()
    ? env.VITE_STUDIO_EMAIL.trim()
    : null,
  phone: typeof env.VITE_STUDIO_PHONE === 'string' && env.VITE_STUDIO_PHONE.trim()
    ? env.VITE_STUDIO_PHONE.trim()
    : null,
  whatsappNumber:
    typeof env.VITE_WHATSAPP_NUMBER === 'string' && env.VITE_WHATSAPP_NUMBER.replace(/\D/g, '')
      ? env.VITE_WHATSAPP_NUMBER.replace(/\D/g, '')
      : null,
  contactEndpoint:
    typeof env.VITE_CONTACT_ENDPOINT === 'string' && env.VITE_CONTACT_ENDPOINT.trim()
      ? env.VITE_CONTACT_ENDPOINT.trim()
      : null,
};

export const CONTACT_CLOSING_DATA = {
  heading: 'The best stories begin somewhere.',
  supporting: "Let's make yours worth remembering.",
  image: {
    src: '/images/contact/closing/closing-camera-moment.jpg',
    fallbackSrc: '/assets/manish/hero/camera-lens.jpg',
    alt: 'Atmospheric close-up of camera optics preparing for the next photograph',
  },
};

/**
 * Normalizes `?type=` or `?enquiry=` query parameters into one of the three creative identities.
 */
export function resolveIdentityFromQuery(searchParams: URLSearchParams): CreativeIdentityId {
  const raw = (searchParams.get('type') ?? searchParams.get('enquiry') ?? '').toLowerCase().trim();
  if (raw === 'lil-moments' || raw === 'lilmoments') return 'lil-moments';
  if (raw === 'artsy-studio' || raw === 'artsy' || raw === 'commercial') return 'artsy-studio';
  return 'manish';
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validates Indian (+91 / 10-digit starting 6-9) and international phone numbers (8-15 digits).
 */
export function isValidPhoneNumber(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (!/^[+\d\s\-().]+$/.test(trimmed)) return false;

  const digits = trimmed.replace(/\D/g, '');
  if (digits.length === 10) {
    return /^[6-9]\d{9}$/.test(digits);
  }
  if (digits.length === 12 && digits.startsWith('91')) {
    return /^[6-9]\d{9}$/.test(digits.slice(2));
  }
  return digits.length >= 8 && digits.length <= 15;
}

export interface EnquiryFieldErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  message?: string;
  brandInterest?: string;
  referenceLink?: string;
}

export function validateEnquiryForm(
  identity: CreativeIdentityId,
  common: CommonEnquiryValues,
  brandValues: BrandSpecificState
): EnquiryFieldErrors {
  const errors: EnquiryFieldErrors = {};

  if (!common.fullName.trim() || common.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!common.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(common.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!common.phone.trim()) {
    errors.phone = 'Please enter a phone number.';
  } else if (!isValidPhoneNumber(common.phone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile or international phone number.';
  }

  if (!common.message.trim() || common.message.trim().length < 10) {
    errors.message = 'Please share a brief overview of your project or session (at least 10 characters).';
  }

  if (identity === 'manish' && !brandValues.manish.interest) {
    errors.brandInterest = 'Please select your photography interest.';
  } else if (identity === 'lil-moments' && !brandValues['lil-moments'].interest) {
    errors.brandInterest = 'Please select a session category.';
  } else if (identity === 'artsy-studio') {
    if (!brandValues['artsy-studio'].projectType) {
      errors.brandInterest = 'Please select a project type.';
    }
    const link = brandValues['artsy-studio'].referenceLink.trim();
    if (link && !/^https?:\/\/\S+$/i.test(link)) {
      errors.referenceLink = 'Please enter a full URL starting with http:// or https://.';
    }
  }

  return errors;
}

/**
 * Configurable enquiry submission adapter.
 * Connects cleanly to `VITE_CONTACT_ENDPOINT` when set; refuses to fake a success message
 * when live delivery is not yet configured, preserving all entered visitor input.
 */
export async function submitStudioEnquiry(
  payload: EnquirySubmissionPayload
): Promise<SubmissionResult> {
  const endpoint = STUDIO_DIRECT_CONFIG.contactEndpoint;

  if (!endpoint) {
    return {
      ok: false,
      status: 'unconfigured',
      message:
        'Live form delivery is not configured yet (VITE_CONTACT_ENDPOINT is unset). Connect your form endpoint or backend handler in src/data/contactConfig.ts — none of your details have been cleared.',
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return {
        ok: false,
        status: 'error',
        message: `We could not send your enquiry right now (server responded with status ${response.status}). Your entered information has been preserved — please try again or reach out directly below.`,
      };
    }

    return {
      ok: true,
      status: 'success',
      message: "Thank you for reaching out. Your enquiry has been received. We'll be in touch soon.",
    };
  } catch {
    return {
      ok: false,
      status: 'error',
      message:
        'A network error interrupted your submission. Your entered details have been kept intact — please retry or connect with us directly via Instagram.',
    };
  }
}
