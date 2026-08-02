"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import { resolveCategoryStyle } from "@/lib/categoryStyle";
import type { CategoryEntry, SkillEntry } from "@/types/content";

export default function SkillsSection({
  skills,
  categories,
}: {
  skills: SkillEntry[];
  categories: CategoryEntry[];
}) {
  const filters = useMemo(() => {
    const unique = Array.from(new Set(skills.map((s) => s.category).filter(Boolean)));
    return ["Tümü", ...unique];
  }, [skills]);

  const [filter, setFilter] = useState("Tümü");

  const filtered = useMemo(
    () => (filter === "Tümü" ? skills : skills.filter((s) => s.category === filter)),
    [skills, filter]
  );

  return (
    <section id="skills" className="section-seam bg-editor-void px-5 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading index="03" title="Yetenekler & Hedefler" />

        <div className="mb-8 flex flex-wrap gap-2">
          {filters.map((cat) => {
            const style = resolveCategoryStyle(categories, cat === "Tümü" ? undefined : cat);
            const active = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className="rounded-full border px-4 py-1.5 font-mono text-xs transition-colors sm:text-sm"
                style={
                  active
                    ? { borderColor: style.color, backgroundColor: `${style.color}1A`, color: style.color }
                    : { borderColor: "#DDE1EE", color: "#5B6178" }
                }
              >
                {cat !== "Tümü" && style.icon && <span className="mr-1">{style.icon}</span>}
                {cat}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-3">
          {filtered.map((skill) => {
            const style = resolveCategoryStyle(categories, skill.category);
            return (
              <motion.span
                key={skill.slug}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25 }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-editor-border bg-editor-card px-4 py-2 font-mono text-sm text-ink transition-colors hover:border-accent-cyan/50"
              >
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: style.color }}
                />
                {skill.name}
              </motion.span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
