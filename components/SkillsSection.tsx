"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "@/components/AboutSection";
import type { SkillCategory, SkillEntry } from "@/types/content";

const CATEGORIES: Array<SkillCategory | "Tümü"> = [
  "Tümü",
  "Diller",
  "Frameworkler",
  "Geliştirici Araçları",
  "Teknolojiler",
];

export default function SkillsSection({ skills }: { skills: SkillEntry[] }) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("Tümü");

  const filtered = useMemo(
    () => (filter === "Tümü" ? skills : skills.filter((s) => s.category === filter)),
    [skills, filter]
  );

  return (
    <section id="skills" className="bg-editor-bg px-5 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading index="03" title="Yetenekler & Hedefler" />

        <div className="mb-8 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-full border px-4 py-1.5 font-mono text-xs transition-colors sm:text-sm ${
                filter === cat
                  ? "border-accent-purple bg-accent-purple/15 text-accent-purple"
                  : "border-editor-border text-ink-muted hover:border-accent-cyan/50 hover:text-accent-cyan"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((skill) => (
              <motion.span
                key={skill.slug}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.25 }}
                className="rounded-lg border border-editor-border bg-editor-card px-4 py-2 font-mono text-sm text-ink transition-colors hover:border-accent-cyan/50 hover:text-accent-cyan"
              >
                {skill.name}
              </motion.span>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
