export interface BrandIdentity {
  readonly name: string;
  readonly legalName: string;
  readonly tagline: string;
  readonly summary: string;
  readonly approvedLogoPath?: string;
  readonly coreOfferings: readonly string[];
}

export interface NavigationItem {
  readonly label: string;
  readonly href: string;
  readonly description?: string;
  readonly phase: number;
}

export interface ServiceOffering {
  readonly slug: string;
  readonly title: string;
  readonly shortDescription: string;
  readonly iconName: 'code-2' | 'layers' | 'globe' | 'smartphone' | 'shopping-bag' | 'workflow';
}

export interface PortfolioProject {
  readonly slug: string;
  readonly title: string;
  readonly category: string;
  readonly summary: string;
  readonly technologies: readonly string[];
  readonly featured?: boolean;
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
