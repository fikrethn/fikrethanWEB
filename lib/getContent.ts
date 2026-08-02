import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type {
  SiteSettings,
  AboutContent,
  JourneyEntry,
  CategoryEntry,
  SkillEntry,
  ProjectEntry,
  CertificateEventEntry,
  FeaturedItem,
  FeaturedKind,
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
    .sort()
    .map((file) => {
      const slug = file.replace(/\.md$/, "");
      const raw = fs.readFileSync(path.join(dir, file), "utf-8");
      const { data } = matter(raw);
      return mapEntry(slug, data);
    });
}

function toImages(data: Record<string, unknown>): string[] {
  if (Array.isArray(data.images)) return data.images.map(String).filter(Boolean);
  if (typeof data.image === "string" && data.image) return [data.image];
  return [];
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

export function getCategories(): CategoryEntry[] {
  return readMarkdownCollection<CategoryEntry>("categories", (slug, data) => ({
    slug,
    name: String(data.name ?? ""),
    color: String(data.color ?? "#7C5CFA"),
    icon: String(data.icon ?? ""),
  }));
}

export function getSkills(): SkillEntry[] {
  return readMarkdownCollection<SkillEntry>("skills", (slug, data) => ({
    slug,
    name: String(data.name ?? ""),
    category: String(data.category ?? ""),
  }));
}

export function getProjects(): ProjectEntry[] {
  const entries = readMarkdownCollection<ProjectEntry>("projects", (slug, data) => ({
    slug,
    title: String(data.title ?? ""),
    description: String(data.description ?? ""),
    tech: Array.isArray(data.tech) ? data.tech.map(String) : [],
    category: data.category ? String(data.category) : undefined,
    githubUrl: data.githubUrl ? String(data.githubUrl) : undefined,
    liveUrl: data.liveUrl ? String(data.liveUrl) : undefined,
    images: toImages(data),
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
      category: data.category ? String(data.category) : undefined,
      images: toImages(data),
      url: data.url ? String(data.url) : undefined,
    })
  );
  return entries.sort((a, b) => b.date.localeCompare(a.date));
}

export function getFeaturedItems(): FeaturedItem[] {
  const projects = getProjects();
  const events = getCertificatesEvents();

  const entries = readMarkdownCollection<{ item: FeaturedItem; order: number } | null>(
    "featured",
    (slug, data) => {
      const kind = String(data.type ?? "post") as FeaturedKind;
      const images = toImages(data);
      const order = Number(data.order ?? 0);

      if (kind === "project") {
        const ref = projects.find((p) => p.title === data.projectRef);
        if (!ref) return null;
        return {
          order,
          item: {
            slug,
            kind,
            title: ref.title,
            description: ref.description,
            image: ref.images[0],
            link: ref.liveUrl || ref.githubUrl,
            badge: ref.category || "Proje",
          },
        };
      }

      if (kind === "event") {
        const ref = events.find((e) => e.title === data.eventRef);
        if (!ref) return null;
        return {
          order,
          item: {
            slug,
            kind,
            title: ref.title,
            description: ref.description || ref.organization,
            image: ref.images[0],
            link: ref.url,
            badge: ref.category || ref.type,
          },
        };
      }

      // "post" (custom share) or "social" (external platform link)
      return {
        order,
        item: {
          slug,
          kind,
          title: String(data.title ?? ""),
          description: String(data.description ?? ""),
          image: images[0],
          link: data.link ? String(data.link) : undefined,
          badge: kind === "social" ? String(data.platform ?? "Paylaşım") : "Paylaşım",
        },
      };
    }
  );

  return entries
    .filter((e): e is { item: FeaturedItem; order: number } => e !== null)
    .sort((a, b) => a.order - b.order)
    .map((e) => e.item);
}
