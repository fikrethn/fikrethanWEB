export interface SiteSettings {
  heroTitle: string;
  heroDescription: string;
  profileImage: string;
  github: string;
  linkedin: string;
  instagram: string;
  location: string;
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

export type SkillCategory =
  | "Diller"
  | "Frameworkler"
  | "Geliştirici Araçları"
  | "Teknolojiler";

export interface SkillEntry {
  slug: string;
  name: string;
  category: SkillCategory;
}

export interface ProjectEntry {
  slug: string;
  title: string;
  description: string;
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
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
  image?: string;
  url?: string;
}
