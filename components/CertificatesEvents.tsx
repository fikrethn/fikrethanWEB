"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Award, CalendarDays, Link as LinkIcon, Images } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import CategoryBadge from "@/components/CategoryBadge";
import DetailModal, { type DetailModalData } from "@/components/DetailModal";
import { resolveCategoryStyle } from "@/lib/categoryStyle";
import type { CategoryEntry, CertificateEventEntry } from "@/types/content";

const TYPE_FILTERS = ["Tümü", "Sertifikalar", "Etkinlikler"] as const;
type TypeFilter = (typeof TYPE_FILTERS)[number];

function matchesType(entry: CertificateEventEntry, filter: TypeFilter) {
  if (filter === "Tümü") return true;
  if (filter === "Sertifikalar") return entry.type === "Sertifika";
  return entry.type === "Etkinlik";
}

export default function CertificatesEvents({
  entries,
  categories,
}: {
  entries: CertificateEventEntry[];
  categories: CategoryEntry[];
}) {
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("Tümü");
  const [categoryFilter, setCategoryFilter] = useState("Tümü");
  const [selected, setSelected] = useState<DetailModalData | null>(null);

  const categoryFilters = useMemo(() => {
    const unique = Array.from(new Set(entries.map((e) => e.category).filter(Boolean))) as string[];
    return ["Tümü", ...unique];
  }, [entries]);

  const filtered = useMemo(
    () =>
      entries.filter(
        (e) =>
          matchesType(e, typeFilter) && (categoryFilter === "Tümü" || e.category === categoryFilter)
      ),
    [entries, typeFilter, categoryFilter]
  );

  function openEntry(entry: CertificateEventEntry) {
    setSelected({
      title: entry.title,
      meta: `${entry.organization} • ${entry.date}`,
      badges: [entry.type, ...(entry.category ? [entry.category] : [])],
      description: entry.description,
      images: entry.images,
      links: entry.url ? [{ label: "Detaylar", href: entry.url, icon: "external" }] : [],
    });
  }

  return (
    <section id="events" className="section-seam bg-editor-void px-5 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading index="05" title="Sertifikalar & Etkinlikler" />

        <div className="mb-4 flex flex-wrap gap-2">
          {TYPE_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setTypeFilter(f)}
              className={`rounded-full border px-4 py-1.5 font-mono text-xs transition-colors sm:text-sm ${
                typeFilter === f
                  ? "border-accent-purple bg-accent-purple/10 text-accent-purple-dim"
                  : "border-editor-border text-ink-muted hover:border-accent-cyan/50 hover:text-accent-cyan"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {categoryFilters.length > 2 && (
          <div className="mb-8 flex flex-wrap gap-2">
            {categoryFilters.map((cat) => {
              const style = resolveCategoryStyle(categories, cat === "Tümü" ? undefined : cat);
              const active = categoryFilter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className="rounded-full border px-3 py-1 font-mono text-[11px] transition-colors"
                  style={
                    active
                      ? {
                          borderColor: style.color,
                          backgroundColor: `${style.color}1A`,
                          color: style.color,
                        }
                      : { borderColor: "#E4E7F1", color: "#8A90A6" }
                  }
                >
                  {cat !== "Tümü" && style.icon && <span className="mr-1">{style.icon}</span>}
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        <div className="flex flex-col gap-4">
          {filtered.map((entry) => (
              <motion.div
                key={entry.slug}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                onClick={() => openEntry(entry)}
                className="flex cursor-pointer gap-4 rounded-xl border border-editor-border bg-editor-card p-5 shadow-card transition-colors hover:border-accent-purple/40"
              >
                {entry.images.length > 0 ? (
                  <div className="relative hidden h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-editor-line sm:block">
                    <Image
                      src={entry.images[0]}
                      alt={entry.title}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                    {entry.images.length > 1 && (
                      <span className="absolute bottom-0.5 right-0.5 flex items-center gap-0.5 rounded-full bg-editor-void/80 px-1 py-0.5 font-mono text-[9px] text-ink-muted">
                        <Images size={9} /> {entry.images.length}
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="hidden h-16 w-16 shrink-0 items-center justify-center rounded-lg border border-editor-line bg-editor-elevated text-accent-purple sm:flex">
                    <Award size={22} />
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full px-2 py-0.5 font-mono text-[10px] ${
                        entry.type === "Sertifika"
                          ? "bg-accent-cyan/10 text-accent-cyan"
                          : "bg-accent-orange/10 text-accent-orange"
                      }`}
                    >
                      {entry.type}
                    </span>
                    {entry.category && (
                      <CategoryBadge name={entry.category} categories={categories} />
                    )}
                    <span className="flex items-center gap-1 font-mono text-xs text-ink-dim">
                      <CalendarDays size={12} /> {entry.date}
                    </span>
                  </div>
                  <h3 className="mt-2 font-heading text-base font-semibold text-ink sm:text-lg">
                    {entry.title}
                  </h3>
                  <p className="text-sm text-ink-muted">{entry.organization}</p>
                  {entry.description && (
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {entry.description}
                    </p>
                  )}
                  {entry.url && (
                    <a
                      href={entry.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-accent-cyan hover:underline"
                    >
                      <LinkIcon size={12} /> Detaylar
                    </a>
                  )}
                </div>
              </motion.div>
          ))}
        </div>
      </div>

      <DetailModal data={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
