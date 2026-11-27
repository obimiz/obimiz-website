import { CONTACT_CONFIG, FOUNDER_PROFILE, OBIMIZ_BRAND } from '@/content';
import { buildAbsoluteOrRelativeUrl, getVerifiedSiteUrl } from '@/lib/seo';
import type { ProjectCaseStudy } from '@/types/content';

export function buildOrganizationJsonLd(): Record<string, unknown> {
  const siteUrl = getVerifiedSiteUrl();
  const sameAs = [CONTACT_CONFIG.githubUrl, CONTACT_CONFIG.linkedinUrl].filter(
    (value): value is string => Boolean(value),
  );

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: OBIMIZ_BRAND.name,
    slogan: OBIMIZ_BRAND.tagline,
    description: OBIMIZ_BRAND.summary,
    ...(siteUrl ? { url: `${siteUrl}/` } : {}),
    ...(CONTACT_CONFIG.email ? { email: CONTACT_CONFIG.email } : {}),
    ...(CONTACT_CONFIG.phoneDisplay ? { telephone: CONTACT_CONFIG.phoneDisplay } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    areaServed: OBIMIZ_BRAND.operatingLocations.map((city) => ({
      '@type': 'City',
      name: city,
    })),
    founder: {
      '@type': 'Person',
      name: FOUNDER_PROFILE.name,
      jobTitle: FOUNDER_PROFILE.role,
    },
  };
}

export function buildPersonJsonLd(): Record<string, unknown> {
  const siteUrl = getVerifiedSiteUrl();
  const sameAs = [
    FOUNDER_PROFILE.links.githubUrl ?? CONTACT_CONFIG.githubUrl,
    FOUNDER_PROFILE.links.linkedinUrl ?? CONTACT_CONFIG.linkedinUrl,
  ].filter((value): value is string => Boolean(value));

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: FOUNDER_PROFILE.name,
    jobTitle: FOUNDER_PROFILE.role,
    description: FOUNDER_PROFILE.shortBio,
    ...(siteUrl ? { url: buildAbsoluteOrRelativeUrl(FOUNDER_PROFILE.portfolioPath) } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    knowsAbout: [...FOUNDER_PROFILE.coreCapabilities],
    worksFor: {
      '@type': 'Organization',
      name: OBIMIZ_BRAND.name,
      ...(siteUrl ? { url: `${siteUrl}/` } : {}),
    },
  };
}

export function buildProjectJsonLd(project: ProjectCaseStudy): Record<string, unknown> {
  const siteUrl = getVerifiedSiteUrl();
  const caseStudyUrl = siteUrl
    ? buildAbsoluteOrRelativeUrl(`/projects/${project.slug}/`)
    : undefined;

  if (project.isKibrooFlagship) {
    return {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: project.name,
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'Web',
      description: project.summary,
      ...(caseStudyUrl ? { url: caseStudyUrl } : {}),
      creator: {
        '@type': 'Organization',
        name: OBIMIZ_BRAND.name,
      },
    };
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.name,
    description: project.summary,
    genre: project.shortCategory,
    ...(project.liveUrl ? { url: project.liveUrl } : caseStudyUrl ? { url: caseStudyUrl } : {}),
    creator: {
      '@type': 'Organization',
      name: OBIMIZ_BRAND.name,
    },
  };
}
