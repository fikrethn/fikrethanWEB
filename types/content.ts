export interface SiteSettings {
  heroTitle: string;
  heroDescription: string;
  profileImage: string;
  github: string;
  linkedin: string;
  instagram: string;
  location: string;
  contactCategories: string[];
}

export interface AboutContent {
  whoami: string;
  goals: string;
}

export interface JourneyEntry {
  slug: string;
  date: string;
  title: string;
  description: string;
}

export interface CategoryEntry {
  slug: string;
  name: string;
  color: string;
  icon: string;
}

export interface SkillEntry {
  slug: string;
  name: string;
  category: string;
}

export interface ProjectEntry {
  slug: string;
  title: string;
  description: string;
  tech: string[];
  category?: string;
  githubUrl?: string;
  liveUrl?: string;
  images: string[];
  featured: boolean;
}

export type CertificateEventType = "Sertifika" | "Etkinlik";

export interface CertificateEventEntry {
  slug: string;
  type: CertificateEventType;
  title: string;
  organization: string;
  date: string;
  description?: string;
  category?: string;
  images: string[];
  url?: string;
}

export type FeaturedKind = "post" | "social" | "project" | "event";

export interface FeaturedItem {
  slug: string;
  kind: FeaturedKind;
  title: string;
  description: string;
  image?: string;
  link?: string;
  badge: string;
}
