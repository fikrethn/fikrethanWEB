"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Award, CalendarDays, Link as LinkIcon } from "lucide-react";
import { SectionHeading } from "@/components/AboutSection";
import type { CertificateEventEntry } from "@/types/content";

const FILTERS = ["Tümü", "Sertifikalar", "Etkinlikler"] as const;
type Filter = (typeof FILTERS)[number];

function matches(entry: CertificateEventEntry, filter: Filter) {
  if (filter === "Tümü") return true;
  if (filter === "Sertifikalar") return entry.type === "Sertifika";
  return entry.type === "Etkinlik";
}

export default function CertificatesEvents({
  entries,
}: {
  entries: CertificateEventEntry[];
}) {
  const [filter, setFilter] = useState<Filter>("Tümü");

  const filtered = useMemo(
    () => entries.filter((e) => matches(e, filter)),
    [entries, filter]
  );

  return (
    <section id="events" className="bg-editor-bg px-5 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading index="05" title="Sertifikalar & Etkinlikler" />

        <div className="mb-8 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-full border px-4 py-1.5 font-mono text-xs transition-colors sm:text-sm ${
                filter === f
                  ? "border-accent-purple bg-accent-purple/15 text-accent-purple"
                  : "border-editor-border text-ink-muted hover:border-accent-cyan/50 hover:text-accent-cyan"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((entry) => (
              <motion.div
                key={entry.slug}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="flex gap-4 rounded-xl border border-editor-border bg-editor-card p-5 shadow-card"
              >
                {entry.image ? (
                  <div className="relative hidden h-16 w-16 shrink-0 overflow-hidden rounded-lg border border-editor-line sm:block">
                    <Image src={entry.image} alt={entry.title} fill className="object-cover" />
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
                      className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-accent-cyan hover:underline"
                    >
                      <LinkIcon size={12} /> Detaylar
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
