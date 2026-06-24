export type PortfolioCategory =
  | "namestaj"
  | "kuhinje"
  | "enterijer"
  | "vrata"
  | "stepenice"
  | "projekti-po-meri";

export interface PortfolioProject {
  slug: string;
  title: string;
  excerpt: string;
  description: string;
  category: PortfolioCategory;
  coverImage: string;
  images: string[];
  altTexts: string[];
  materials?: string[];
  details?: { label: string; value: string }[];
  featured?: boolean;
  year?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  highlights: string[];
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
}

export interface StatItem {
  value: string;
  label: string;
  suffix?: string;
}

export interface FeatureCard {
  icon: string;
  title: string;
  description: string;
}
