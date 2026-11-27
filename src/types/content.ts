export interface BrandIdentity {
  readonly name: string;
  readonly legalName: string;
  readonly headline: string;
  readonly tagline: string;
  readonly summary: string;
  readonly operatingLocations: readonly string[];
  readonly approvedLogoPath?: string;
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

export interface TractionStat {
  readonly id: string;
  readonly value: string;
  readonly label: string;
  readonly detail: string;
  readonly badge?: string;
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
  readonly imagePath?: string;
  readonly imageAlt?: string;
  readonly featured: boolean;
}

export interface KibrooModule {
  readonly name: string;
  readonly description: string;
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
    | 'shield-check';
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

export interface FounderProfile {
  readonly name: string;
  readonly role: string;
  readonly summary: string;
  readonly focusAreas: readonly string[];
}

export interface InsightArticle {
  readonly slug: string;
  readonly title: string;
  readonly category: string;
  readonly publishedAt: string;
  readonly excerpt: string;
  readonly readingTimeMinutes: number;
}

export interface ColorTokenSwatch {
  readonly name: string;
  readonly token: string;
  readonly hex: string;
  readonly role: string;
  readonly surfaceClass: string;
  readonly textClass: string;
  readonly borderClass?: string;
}

export interface TypographySample {
  readonly label: string;
  readonly token: string;
  readonly specs: string;
  readonly sample: string;
  readonly className: string;
}
