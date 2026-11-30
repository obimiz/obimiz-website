export { OBIMIZ_BRAND, CORE_OFFERING_PILLARS } from './brand';
export { SITE_METADATA, PRIMARY_NAVIGATION, HEADER_CTA, FOOTER_SOLUTIONS } from './site';
export {
  PORTFOLIO_HERO,
  PORTFOLIO_CATEGORIES,
  FEATURED_PROJECTS,
  KIBROO_MODULES,
  KIBROO_CAPABILITY_PILLARS,
  KIBROO_CUSTOMER_IMPLEMENTATIONS,
  PROJECT_CASE_STUDIES,
  PRODUCTS_IN_DEVELOPMENT,
  getAllProjectSlugs,
  getProjectBySlug,
  getRelatedProjects,
} from './projects';
export {
  HERO_CONTENT,
  PRE_FOOTER_CTA,
  TRACTION_STATS,
  TRACTION_DISCLOSURE_NOTE,
  OBIMIZ_INTRO,
  INDUSTRIES_SERVED,
  WHY_CHOOSE_OBIMIZ,
  DEVELOPMENT_PROCESS,
  APPROVED_TESTIMONIALS,
  FINAL_CTA_CONTENT,
} from './home';
export {
  ABOUT_HERO,
  COMPANY_STORY,
  MISSION_VISION,
  CORE_VALUES,
  ENGINEERING_EXPERTISE,
  DEVELOPMENT_PHILOSOPHY,
  ABOUT_CTA,
} from './about';
export { FOUNDER_PROFILE } from './founder';
export {
  SERVICES_HERO,
  DETAILED_SERVICES,
  SECTOR_EXPERIENCE,
  ENGAGEMENT_APPROACH,
  SERVICES_CTA,
} from './services';
export {
  CONTACT_CONFIG,
  CONTACT_AVAILABILITY,
  CONTACT_HERO,
  ENQUIRY_SERVICE_OPTIONS,
  ENQUIRY_BUDGET_OPTIONS,
  ENQUIRY_TIMELINE_OPTIONS,
  resolveEnquiryServiceParam,
  validateContactEmail,
  validateWhatsAppDigits,
  validatePhoneNumber,
  validateHttpsUrl,
  formatEnquiryMessage,
  buildWhatsAppEnquiryUrl,
  buildEmailEnquiryUrl,
  type ContactConfig,
  type ContactChannelAvailability,
  type ProjectEnquiryFormValues,
} from './contact';
