import { CONTACT_CONFIG, FOUNDER_PROFILE, OBIMIZ_BRAND } from '@/content';
import { buildAbsoluteAssetUrl, buildAbsoluteOrRelativeUrl, getVerifiedSiteUrl } from '@/lib/seo';
import type { ProjectCaseStudy } from '@/types/content';

export function buildOrganizationJsonLd(): Record<string, unknown> {
  const siteUrl = getVerifiedSiteUrl();
  const sameAs = [CONTACT_CONFIG.githubUrl, CONTACT_CONFIG.linkedinUrl].filter(
    (value): value is string => Boolean(value),
  );
  const logoUrl = buildAbsoluteAssetUrl(OBIMIZ_BRAND.approvedLogoPath ?? '/brand/obimiz-logo.png');

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: OBIMIZ_BRAND.name,
    slogan: OBIMIZ_BRAND.tagline,
    description: OBIMIZ_BRAND.summary,
    logo: logoUrl,
    ...(siteUrl ? { url: `${siteUrl}/` } : {}),
    ...(CONTACT_CONFIG.email ? { email: CONTACT_CONFIG.email } : {}),
    ...(CONTACT_CONFIG.phoneDisplay ? { telephone: CONTACT_CONFIG.phoneDisplay } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    ...(CONTACT_CONFIG.email || CONTACT_CONFIG.phoneDisplay
      ? {
          contactPoint: [
            {
              '@type': 'ContactPoint',
              contactType: 'sales',
              ...(CONTACT_CONFIG.email ? { email: CONTACT_CONFIG.email } : {}),
              ...(CONTACT_CONFIG.phoneDisplay ? { telephone: CONTACT_CONFIG.phoneDisplay } : {}),
              areaServed: [...OBIMIZ_BRAND.operatingLocations],
            },
          ],
        }
      : {}),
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
    image: buildAbsoluteAssetUrl(FOUNDER_PROFILE.photoPath),
    ...(FOUNDER_PROFILE.links.email ? { email: FOUNDER_PROFILE.links.email } : {}),
    ...(siteUrl ? { url: buildAbsoluteOrRelativeUrl(FOUNDER_PROFILE.portfolioPath) } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: FOUNDER_PROFILE.education.institution,
    },
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        name: FOUNDER_PROFILE.education.degree,
        recognizedBy: {
          '@type': 'CollegeOrUniversity',
          name: FOUNDER_PROFILE.education.institution,
        },
      },
      {
        '@type': 'EducationalOccupationalCredential',
        name: FOUNDER_PROFILE.certification.title,
        recognizedBy: {
          '@type': 'Organization',
          name: FOUNDER_PROFILE.certification.issuer,
        },
      },
    ],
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

  if (project.isKibrooFlagship || project.isInDevelopment) {
    return {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: project.name,
      applicationCategory: project.isKibrooFlagship ? 'BusinessApplication' : 'HealthApplication',
      operatingSystem: 'Web',
      description: project.summary,
      ...(project.liveUrl ? { url: project.liveUrl } : caseStudyUrl ? { url: caseStudyUrl } : {}),
      ...(project.publicRepoUrl ? { sameAs: project.publicRepoUrl } : {}),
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
