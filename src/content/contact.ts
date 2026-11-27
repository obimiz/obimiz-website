export interface ContactConfig {
  readonly companyName: string;
  readonly email?: string;
  readonly phoneDisplay?: string;
  readonly phoneHref?: string;
  readonly whatsappDigits?: string;
  readonly whatsappDisplay?: string;
  readonly githubUrl?: string;
  readonly linkedinUrl?: string;
  readonly operatingLocations: readonly string[];
  readonly responseNote: string;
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

function cleanEnv(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

function normalizePhoneDigits(value: string | undefined): string | undefined {
  const cleaned = value?.replace(/[^\d]/g, '');
  return cleaned && cleaned.length >= 7 ? cleaned : undefined;
}

const rawPhone = cleanEnv(process.env.NEXT_PUBLIC_CONTACT_PHONE);
const rawWhatsapp = cleanEnv(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER);

/**
 * Centralised Obimiz contact configuration.
 * Values remain undefined unless explicitly provided via verified configuration or environment variables —
 * never fabricated.
 */
export const CONTACT_CONFIG: ContactConfig = {
  companyName: 'Obimiz',
  email: cleanEnv(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  phoneDisplay: rawPhone,
  phoneHref: rawPhone ? `tel:${rawPhone.replace(/[^\d+]/g, '')}` : undefined,
  whatsappDigits: normalizePhoneDigits(rawWhatsapp),
  whatsappDisplay: rawWhatsapp,
  githubUrl: cleanEnv(process.env.NEXT_PUBLIC_GITHUB_URL),
  linkedinUrl: cleanEnv(process.env.NEXT_PUBLIC_LINKEDIN_URL),
  operatingLocations: ['Lagos', 'Abuja', 'Onitsha'],
  responseNote:
    'Because this website is a frontend-only static application, enquiries are not stored on a server. Use the form to prepare a structured message and send it directly via WhatsApp or your email application.',
};

export const CONTACT_HERO = {
  eyebrow: 'Contact & Project Enquiries',
  title: 'Start a focused conversation about your software project.',
  description:
    'Share your business goals, target system, and timeline. Our enquiry builder formats your brief clearly so you can send it straight to Obimiz via WhatsApp or email.',
} as const;

export const ENQUIRY_SERVICE_OPTIONS: readonly string[] = [
  'Kibroo Business Management SaaS Deployment',
  'Business Management Systems',
  'SaaS Product Development',
  'E-commerce Solutions',
  'Custom Software Development',
  'Web & Mobile Application Development',
  'Business Automation & API Integration',
  'Software Maintenance & Support',
  'Technology Consulting',
  'General / Other Enquiry',
];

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
    `Email: ${values.email.trim()}`,
    `Phone / WhatsApp: ${values.phone.trim() || 'Not specified'}`,
    `Budget Range: ${values.budgetRange.trim()}`,
    `Expected Timeline: ${values.timeline.trim()}`,
    '',
    'Project Description:',
    values.description.trim(),
  ];

  return lines.join('\n');
}

export function buildWhatsAppEnquiryUrl(
  values: ProjectEnquiryFormValues,
  whatsappDigits = CONTACT_CONFIG.whatsappDigits,
): string {
  const encodedMessage = encodeURIComponent(formatEnquiryMessage(values));

  if (whatsappDigits) {
    return `https://wa.me/${whatsappDigits}?text=${encodedMessage}`;
  }

  return `https://api.whatsapp.com/send?text=${encodedMessage}`;
}

export function buildEmailEnquiryUrl(
  values: ProjectEnquiryFormValues,
  recipientEmail = CONTACT_CONFIG.email,
): string {
  const subject = `Project Enquiry: ${values.service.trim()} — ${values.company.trim() || values.name.trim()}`;
  const body = formatEnquiryMessage(values);
  const recipient = recipientEmail ? encodeURIComponent(recipientEmail) : '';

  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
