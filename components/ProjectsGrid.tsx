"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Star, Images } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import SectionHeading from "@/components/SectionHeading";
import CategoryBadge from "@/components/CategoryBadge";
import DetailModal, { type DetailModalData } from "@/components/DetailModal";
import { resolveCategoryStyle } from "@/lib/categoryStyle";
import type { CategoryEntry, ProjectEntry } from "@/types/content";

export default function ProjectsGrid({
  projects,
  categories,
}: {
  projects: ProjectEntry[];
  categories: CategoryEntry[];
}) {
  const [filter, setFilter] = useState("Tümü");
  const [selected, setSelected] = useState<DetailModalData | null>(null);

  const categoryFilters = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category).filter(Boolean))) as string[];
    return ["Tümü", ...unique];
  }, [projects]);

  const filtered = useMemo(
    () => (filter === "Tümü" ? projects : projects.filter((p) => p.category === filter)),
    [projects, filter]
  );

  function openProject(project: ProjectEntry) {
    setSelected({
      title: project.title,
      meta: project.category,
      badges: project.featured ? ["Öne Çıkan"] : undefined,
      description: project.description,
      images: project.images,
      tags: project.tech,
      links: [
        ...(project.githubUrl
          ? [{ label: "GitHub", href: project.githubUrl, icon: "github" as const }]
          : []),
        ...(project.liveUrl
          ? [{ label: "Canlı Demo", href: project.liveUrl, icon: "external" as const }]
          : []),
      ],
    });
  }

  return (
    <section id="projects" className="section-seam bg-editor-bg px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="04" title="Projelerim" />

        {categoryFilters.length > 2 && (
          <div className="mb-8 flex flex-wrap gap-2">
            {categoryFilters.map((cat) => {
              const style = resolveCategoryStyle(categories, cat === "Tümü" ? undefined : cat);
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className="rounded-full border px-4 py-1.5 font-mono text-xs transition-colors sm:text-sm"
                  style={
                    active
                      ? {
                          borderColor: style.color,
                          backgroundColor: `${style.color}1A`,
                          color: style.color,
                        }
                      : { borderColor: "#DDE1EE", color: "#5B6178" }
                  }
                >
                  {cat !== "Tümü" && style.icon && <span className="mr-1">{style.icon}</span>}
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => (
              <motion.article
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: (idx % 3) * 0.06 }}
                onClick={() => openProject(project)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-editor-border bg-editor-card shadow-card transition-transform duration-300 hover:-translate-y-1 hover:border-accent-purple/40"
              >
                {project.images.length > 0 ? (
                  <div className="relative h-40 w-full border-b border-editor-border">
                    <Image
                      src={project.images[0]}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                    {project.images.length > 1 && (
                      <span className="absolute bottom-2 right-2 flex items-center gap-1 rounded-full bg-editor-void/80 px-2 py-0.5 font-mono text-[10px] text-ink-muted backdrop-blur">
                        <Images size={11} /> {project.images.length}
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="flex h-40 w-full items-center justify-center border-b border-editor-border bg-editor-elevated font-mono text-xs text-ink-dim">
                    {"</>"}
                  </div>
                )}

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-heading text-lg font-semibold text-ink">
                      {project.title}
                    </h3>
                    {project.featured && (
                      <span className="flex shrink-0 items-center gap-1 rounded-full border border-accent-orange/40 bg-accent-orange/10 px-2 py-0.5 font-mono text-[10px] text-accent-orange">
                        <Star size={11} /> Öne Çıkan
                      </span>
                    )}
                  </div>

                  {project.category && (
                    <div className="mt-1">
                      <CategoryBadge name={project.category} categories={categories} />
                    </div>
                  )}

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                    {project.description}
                  </p>

                  {project.tech.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tech.map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-editor-line px-2 py-0.5 font-mono text-[11px] text-accent-cyan"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-5 flex items-center gap-4 border-t border-editor-line pt-4">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1.5 font-mono text-xs text-ink-muted transition-colors hover:text-accent-cyan"
                      >
                        <GithubIcon size={14} /> Kod
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1.5 font-mono text-xs text-ink-muted transition-colors hover:text-accent-cyan"
                      >
                        <ExternalLink size={14} /> Canlı Demo
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
          ))}
        </div>
      </div>

      <DetailModal data={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
