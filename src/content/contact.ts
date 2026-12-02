export interface ContactConfig {
  readonly companyName: string;
  readonly email?: string;
  readonly phoneDisplay?: string;
  readonly phoneHref?: string;
  readonly whatsappDigits?: string;
  readonly whatsappDisplay?: string;
  readonly githubUrl?: string;
  readonly linkedinUrl?: string;
  readonly location: string;
  readonly operatingLocations: readonly string[];
  readonly responseNote: string;
}

export interface ContactChannelAvailability {
  readonly whatsappReady: boolean;
  readonly emailReady: boolean;
  readonly phoneReady: boolean;
  readonly githubReady: boolean;
  readonly linkedinReady: boolean;
  readonly anyEnquiryChannelReady: boolean;
}

export interface ProjectEnquiryFormValues {
  service: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  budgetRange: string;
  timeline: string;
  description: string;
}

const STRICT_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Approved official Obimiz public contact defaults (overridable via NEXT_PUBLIC_* env vars)
const OFFICIAL_CONTACT_DEFAULTS = {
  email: 'titusmbanu@gmail.com',
  whatsappNumber: '2347030616144',
  phone: '+2347030616144',
  linkedinUrl: 'https://www.linkedin.com/in/obinna-mbanu',
  githubUrl: 'https://github.com/obimiz',
} as const;

function cleanEnv(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

export function validateContactEmail(value: string | undefined): string | undefined {
  const cleaned = cleanEnv(value);
  if (!cleaned || !STRICT_EMAIL_REGEX.test(cleaned)) {
    return undefined;
  }
  return cleaned;
}

export function validateWhatsAppDigits(value: string | undefined): string | undefined {
  const digits = value?.replace(/[^\d]/g, '');
  if (!digits || digits.length < 8 || digits.length > 15) {
    return undefined;
  }
  return digits;
}

export function validatePhoneNumber(
  value: string | undefined,
): { display: string; href: string } | undefined {
  const cleaned = cleanEnv(value);
  if (!cleaned) {
    return undefined;
  }
  const normalized = cleaned.replace(/[^\d+]/g, '');
  const digitsOnly = normalized.replace(/\D/g, '');
  if (digitsOnly.length < 7 || digitsOnly.length > 15) {
    return undefined;
  }
  return { display: cleaned, href: `tel:${normalized}` };
}

export function validateHttpsUrl(value: string | undefined): string | undefined {
  const cleaned = cleanEnv(value);
  if (!cleaned) {
    return undefined;
  }
  try {
    const parsed = new URL(cleaned);
    return parsed.protocol === 'https:' ? parsed.toString() : undefined;
  } catch {
    return undefined;
  }
}

const rawEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? OFFICIAL_CONTACT_DEFAULTS.email;
const rawPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE ?? OFFICIAL_CONTACT_DEFAULTS.phone;
const rawWhatsapp =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? OFFICIAL_CONTACT_DEFAULTS.whatsappNumber;
const rawGithub = process.env.NEXT_PUBLIC_GITHUB_URL ?? OFFICIAL_CONTACT_DEFAULTS.githubUrl;
const rawLinkedin = process.env.NEXT_PUBLIC_LINKEDIN_URL ?? OFFICIAL_CONTACT_DEFAULTS.linkedinUrl;

const validatedEmail = validateContactEmail(rawEmail);
const validatedPhone = validatePhoneNumber(rawPhone);
const validatedWhatsappDigits = validateWhatsAppDigits(rawWhatsapp);
const validatedGithubUrl = validateHttpsUrl(rawGithub);
const validatedLinkedinUrl = validateHttpsUrl(rawLinkedin);

/**
 * Centralised Obimiz official contact configuration.
 * Values are strictly validated and sourced from approved public env vars or verified defaults.
 */
export const CONTACT_CONFIG: ContactConfig = {
  companyName: 'Obimiz',
  email: validatedEmail,
  phoneDisplay: validatedPhone?.display,
  phoneHref: validatedPhone?.href,
  whatsappDigits: validatedWhatsappDigits,
  whatsappDisplay: validatedWhatsappDigits ? `+${validatedWhatsappDigits}` : undefined,
  githubUrl: validatedGithubUrl,
  linkedinUrl: validatedLinkedinUrl,
  location: 'Lagos, Nigeria',
  operatingLocations: ['Lagos', 'Abuja', 'Onitsha'],
  responseNote:
    'Because this website is a frontend-only static application, enquiries are not stored on a server. Complete the form below and explicitly choose WhatsApp or Email to send your brief directly to Obimiz.',
};

export const CONTACT_AVAILABILITY: ContactChannelAvailability = {
  whatsappReady: Boolean(CONTACT_CONFIG.whatsappDigits),
  emailReady: Boolean(CONTACT_CONFIG.email),
  phoneReady: Boolean(CONTACT_CONFIG.phoneHref),
  githubReady: Boolean(CONTACT_CONFIG.githubUrl),
  linkedinReady: Boolean(CONTACT_CONFIG.linkedinUrl),
  anyEnquiryChannelReady: Boolean(CONTACT_CONFIG.whatsappDigits || CONTACT_CONFIG.email),
};

export const CONTACT_HERO = {
  eyebrow: 'Contact Us',
  title: "Let's Build Something Great Together",
  description:
    'Have a software project, operational challenge, or platform idea in mind? Share a few details below and we will help you turn it into a clear, practical plan.',
} as const;

export const ENQUIRY_SERVICE_OPTIONS: readonly string[] = [
  'Custom Software Development',
  'SaaS Development',
  'Website Development',
  'Mobile Applications',
  'E-Commerce Solutions',
  'Business Automation',
  'Kibroo Business Management Platform',
  'Software Maintenance & Support',
  'Technology Consulting',
  'Not sure — I need guidance',
];

const SERVICE_SLUG_MAP: Record<string, string> = {
  'custom-software-development': 'Custom Software Development',
  'custom-software': 'Custom Software Development',
  'business-management-systems': 'Custom Software Development',
  'saas-development': 'SaaS Development',
  'saas-product-development': 'SaaS Development',
  'website-development': 'Website Development',
  websites: 'Website Development',
  'mobile-applications': 'Mobile Applications',
  'web-mobile-application-development': 'Mobile Applications',
  'e-commerce-solutions': 'E-Commerce Solutions',
  'e-commerce': 'E-Commerce Solutions',
  'business-automation': 'Business Automation',
  'business-automation-api-integration': 'Business Automation',
  kibroo: 'Kibroo Business Management Platform',
  'software-maintenance-support': 'Software Maintenance & Support',
  'technology-consulting': 'Technology Consulting',
  'not-sure': 'Not sure — I need guidance',
};

export function resolveEnquiryServiceParam(param: string | null | undefined): string {
  const cleaned = param?.trim();
  if (!cleaned) {
    return '';
  }

  const lower = cleaned.toLowerCase();
  if (lower in SERVICE_SLUG_MAP) {
    return SERVICE_SLUG_MAP[lower];
  }

  const exactMatch = ENQUIRY_SERVICE_OPTIONS.find((option) => option.toLowerCase() === lower);
  return exactMatch ?? '';
}

export const ENQUIRY_BUDGET_OPTIONS: readonly string[] = [
  'Focused Scope (Corporate Website / Advisory)',
  'Standard Commercial Platform (E-Commerce / Web Application)',
  'Custom Business Software / Multi-Module System',
  'Multi-Branch SaaS / Enterprise Rollout',
  'Not yet determined — need scoping guidance',
];

export const ENQUIRY_TIMELINE_OPTIONS: readonly string[] = [
  'Immediate (within 2–4 weeks)',
  'Near-term (1–3 months)',
  'Planned (3–6 months)',
  'Flexible / Exploratory',
];

export function formatEnquiryMessage(values: ProjectEnquiryFormValues): string {
  const lines = [
    'Hello Obimiz,',
    '',
    'I would like to make a project enquiry with the following details:',
    '',
    `Service: ${values.service.trim()}`,
    `Name: ${values.name.trim()}`,
    `Company / Business: ${values.company.trim() || 'Not specified'}`,
    `Email: ${values.email.trim() || 'Not specified'}`,
    `Phone / WhatsApp: ${values.phone.trim() || 'Not specified'}`,
    `Budget Range: ${values.budgetRange.trim() || 'Not specified'}`,
    `Expected Timeline: ${values.timeline.trim() || 'Not specified'}`,
    '',
    'Project Description:',
    values.description.trim(),
  ];

  return lines.join('\n');
}

export function buildWhatsAppEnquiryUrl(
  values: ProjectEnquiryFormValues,
  whatsappDigits = CONTACT_CONFIG.whatsappDigits,
): string | undefined {
  const validatedDigits = validateWhatsAppDigits(whatsappDigits);
  if (!validatedDigits) {
    return undefined;
  }

  const encodedMessage = encodeURIComponent(formatEnquiryMessage(values));
  return `https://wa.me/${validatedDigits}?text=${encodedMessage}`;
}

export function buildEmailEnquiryUrl(
  values: ProjectEnquiryFormValues,
  recipientEmail = CONTACT_CONFIG.email,
): string | undefined {
  const validatedRecipient = validateContactEmail(recipientEmail);
  if (!validatedRecipient) {
    return undefined;
  }

  const subject = `Project Enquiry: ${values.service.trim()} — ${values.company.trim() || values.name.trim()}`;
  const body = formatEnquiryMessage(values);

  return `mailto:${encodeURIComponent(validatedRecipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
