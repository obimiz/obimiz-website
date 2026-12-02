export interface BrandIdentity {
  readonly name: string;
  readonly legalName: string;
  readonly headline: string;
  readonly tagline: string;
  readonly summary: string;
  readonly location: string;
  readonly operatingLocations: readonly string[];
  readonly approvedLogoPath?: string;
  readonly approvedInverseLogoPath?: string;
  readonly coreOfferings: readonly string[];
}

export interface NavigationItem {
  readonly label: string;
  readonly href: string;
  readonly description?: string;
}

export interface ServiceOffering {
  readonly slug: string;
  readonly title: string;
  readonly shortDescription: string;
  readonly outcome: string;
  readonly iconName: 'code-2' | 'layers' | 'globe' | 'smartphone' | 'shopping-bag' | 'workflow';
}

export interface DetailedService {
  readonly number: string;
  readonly slug: string;
  readonly title: string;
  readonly tagline: string;
  readonly summary: string;
  readonly challenges: readonly string[];
  readonly solutions: readonly string[];
  readonly deliverables: readonly string[];
  readonly relevantExperience: string;
  readonly iconName:
    | 'building-2'
    | 'layers'
    | 'shopping-bag'
    | 'code-2'
    | 'smartphone'
    | 'workflow'
    | 'wrench'
    | 'compass';
}

export interface SectorExperienceItem {
  readonly slug: string;
  readonly name: string;
  readonly focus: string;
  readonly workflows: readonly string[];
  readonly iconName:
    | 'store'
    | 'shopping-cart'
    | 'sparkles'
    | 'shield-check'
    | 'cpu'
    | 'concierge-bell'
    | 'boxes'
    | 'truck';
}

export interface EngagementModel {
  readonly title: string;
  readonly description: string;
  readonly bestFor: string;
}

export interface TractionStat {
  readonly id: string;
  readonly value: string;
  readonly label: string;
  readonly detail: string;
  readonly badge?: string;
}

export type ProjectCategory =
  | 'live-proprietary-products'
  | 'completed-client-projects'
  | 'products-in-development'
  | 'business-implementations';

export interface ProjectScreenshot {
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
}

export interface FeaturedProject {
  readonly slug: string;
  readonly name: string;
  readonly category: string;
  readonly status: string;
  readonly statusTone: 'default' | 'success' | 'warning';
  readonly summary: string;
  readonly highlights: readonly string[];
  readonly technicalNote?: string;
  readonly liveUrl?: string;
  readonly appUrl?: string;
  readonly imagePath?: string;
  readonly imageAlt?: string;
  readonly featured: boolean;
}

export interface KibrooModule {
  readonly name: string;
  readonly description: string;
  readonly isNew?: boolean;
  readonly iconName:
    | 'store'
    | 'boxes'
    | 'calculator'
    | 'globe'
    | 'truck'
    | 'clipboard-check'
    | 'briefcase'
    | 'tags'
    | 'calendar-clock'
    | 'shield-check'
    | 'building-2'
    | 'credit-card'
    | 'receipt'
    | 'bar-chart-3'
    | 'user-cog'
    | 'banknote'
    | 'wallet';
}

export interface KibrooCapabilityPillar {
  readonly id: string;
  readonly title: string;
  readonly summary: string;
  readonly isNew?: boolean;
  readonly details: readonly string[];
}

export interface KibrooCustomerImplementation {
  readonly slug: string;
  readonly title: string;
  readonly sector: string;
  readonly footprintSummary: string;
  readonly locations?: string;
  readonly branchesCount?: string;
  readonly warehouseCount?: string;
  readonly reportedUsersOrStaff: string;
  readonly businessChallenges: readonly string[];
  readonly operationalRequirements: readonly string[];
  readonly implementedSolutions: readonly string[];
  readonly verifiedOutcomes: readonly string[];
}

export interface ProjectCaseStudy {
  readonly slug: string;
  readonly name: string;
  readonly shortCategory: string;
  readonly category: ProjectCategory;
  readonly categoryLabel: string;
  readonly status: string;
  readonly statusTone: 'default' | 'success' | 'warning';
  readonly tagline: string;
  readonly summary: string;
  readonly liveUrl?: string;
  readonly liveUrlLabel?: string;
  readonly appUrl?: string;
  readonly appUrlLabel?: string;
  readonly publicRepoUrl?: string;
  readonly sourceCodeNotice?: string;
  readonly developmentProgressLabel?: string;
  readonly developmentProgressPercent?: number;
  readonly primaryActionLabel?: string;
  readonly coverImagePath?: string;
  readonly coverImageAlt?: string;
  readonly screenshots: readonly ProjectScreenshot[];
  readonly pendingMediaAreas: readonly string[];
  readonly techStack: readonly string[];
  readonly techStackNote?: string;
  readonly keyFacts: readonly { readonly label: string; readonly value: string }[];
  readonly businessChallenges: readonly string[];
  readonly operationalRequirements?: readonly string[];
  readonly solutionOverview: string;
  readonly implementedFeatures: readonly string[];
  readonly plannedCapabilities?: readonly string[];
  readonly verifiedOutcomes: readonly string[];
  readonly importantNotices?: readonly string[];
  readonly isKibrooFlagship?: boolean;
  readonly isInDevelopment?: boolean;
}

export interface IndustryItem {
  readonly title: string;
  readonly description: string;
  readonly iconName: 'building-2' | 'cpu' | 'warehouse' | 'monitor' | 'hard-hat' | 'briefcase';
}

export interface DifferentiatorItem {
  readonly title: string;
  readonly description: string;
  readonly iconName: 'compass' | 'layers' | 'shield-check' | 'message-square';
}

export interface ProcessStep {
  readonly step: string;
  readonly title: string;
  readonly description: string;
}

export interface Testimonial {
  readonly id: string;
  readonly quote: string;
  readonly author: string;
  readonly role: string;
  readonly company: string;
  readonly approved: true;
}

export interface CompanyValue {
  readonly title: string;
  readonly description: string;
}

export interface ExpertiseDomain {
  readonly title: string;
  readonly description: string;
  readonly capabilities: readonly string[];
}

export interface FounderSkillGroup {
  readonly category: string;
  readonly description: string;
  readonly skills: readonly string[];
  readonly iconName: 'layers' | 'code-2' | 'database' | 'plug' | 'server';
}

export interface FounderExperienceTrack {
  readonly title: string;
  readonly context: string;
  readonly summary: string;
  readonly focusPoints: readonly string[];
}

export interface FounderProjectFocus {
  readonly slug: string;
  readonly name: string;
  readonly category: string;
  readonly status: string;
  readonly statusTone: 'default' | 'success' | 'warning';
  readonly engineeringFocus: string;
  readonly technicalScope: readonly string[];
  readonly liveUrl?: string;
  readonly appUrl?: string;
  readonly publicRepoUrl?: string;
  readonly note?: string;
}

export interface FounderProfile {
  readonly name: string;
  readonly initials: string;
  readonly role: string;
  readonly companyRole: string;
  readonly experienceSummary: string;
  readonly education: {
    readonly degree: string;
    readonly institution: string;
  };
  readonly certification: {
    readonly title: string;
    readonly issuer: string;
  };
  readonly headline: string;
  readonly shortBio: string;
  readonly fullBio: readonly string[];
  readonly photoPath: string;
  readonly photoAlt: string;
  readonly resumePath?: string;
  readonly expectedResumePath: string;
  readonly resumeDownloadFilename: string;
  readonly portfolioPath: string;
  readonly links: {
    readonly githubUrl?: string;
    readonly linkedinUrl?: string;
    readonly email?: string;
  };
  readonly coreCapabilities: readonly string[];
  readonly skillGroups: readonly FounderSkillGroup[];
  readonly experienceTracks: readonly FounderExperienceTrack[];
  readonly selectedProjects: readonly FounderProjectFocus[];
}
