"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Star } from "lucide-react";
import { GithubIcon } from "@/components/icons";
import { SectionHeading } from "@/components/AboutSection";
import type { ProjectEntry } from "@/types/content";

export default function ProjectsGrid({ projects }: { projects: ProjectEntry[] }) {
  return (
    <section id="projects" className="bg-editor-void px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading index="04" title="Projelerim" />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (idx % 3) * 0.08 }}
              className="group flex flex-col overflow-hidden rounded-xl border border-editor-border bg-editor-card shadow-card transition-transform duration-300 hover:-translate-y-1 hover:border-accent-purple/40"
            >
              {project.image ? (
                <div className="relative h-40 w-full border-b border-editor-border">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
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
    </section>
  );
}
