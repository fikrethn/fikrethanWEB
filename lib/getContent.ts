import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type {
  SiteSettings,
  AboutContent,
  JourneyEntry,
  SkillEntry,
  ProjectEntry,
  CertificateEventEntry,
} from "@/types/content";

const CONTENT_DIR = path.join(process.cwd(), "content");

function readMarkdownCollection<T>(
  folder: string,
  mapEntry: (slug: string, data: Record<string, unknown>) => T
): T[] {
  const dir = path.join(CONTENT_DIR, folder);
  if (!fs.existsSync(dir)) return [];

  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const slug = file.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(dir, file), "utf-8");
      const { data } = matter(raw);
      return mapEntry(slug, data);
    });
}

export function getSettings(): SiteSettings {
  const raw = fs.readFileSync(path.join(CONTENT_DIR, "settings.json"), "utf-8");
  return JSON.parse(raw) as SiteSettings;
}

export function getAbout(): AboutContent {
  const raw = fs.readFileSync(path.join(CONTENT_DIR, "about.json"), "utf-8");
  return JSON.parse(raw) as AboutContent;
}

export function getJourney(): JourneyEntry[] {
  const entries = readMarkdownCollection<JourneyEntry>("journey", (slug, data) => ({
    slug,
    date: String(data.date ?? ""),
    title: String(data.title ?? ""),
    description: String(data.description ?? ""),
  }));
  return entries.sort((a, b) => a.slug.localeCompare(b.slug));
}

export function getSkills(): SkillEntry[] {
  return readMarkdownCollection<SkillEntry>("skills", (slug, data) => ({
    slug,
    name: String(data.name ?? ""),
    category: data.category as SkillEntry["category"],
  }));
}

export function getProjects(): ProjectEntry[] {
  const entries = readMarkdownCollection<ProjectEntry>("projects", (slug, data) => ({
    slug,
    title: String(data.title ?? ""),
    description: String(data.description ?? ""),
    tech: Array.isArray(data.tech) ? data.tech.map(String) : [],
    githubUrl: data.githubUrl ? String(data.githubUrl) : undefined,
    liveUrl: data.liveUrl ? String(data.liveUrl) : undefined,
    image: data.image ? String(data.image) : undefined,
    featured: Boolean(data.featured),
  }));
  return entries.sort((a, b) => Number(b.featured) - Number(a.featured));
}

export function getCertificatesEvents(): CertificateEventEntry[] {
  const entries = readMarkdownCollection<CertificateEventEntry>(
    "certificates-events",
    (slug, data) => ({
      slug,
      type: data.type as CertificateEventEntry["type"],
      title: String(data.title ?? ""),
      organization: String(data.organization ?? ""),
      date: String(data.date ?? ""),
      description: data.description ? String(data.description) : undefined,
      image: data.image ? String(data.image) : undefined,
      url: data.url ? String(data.url) : undefined,
    })
  );
  return entries.sort((a, b) => b.date.localeCompare(a.date));
}
