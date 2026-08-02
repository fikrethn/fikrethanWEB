"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import DetailModal, { type DetailModalData } from "@/components/DetailModal";
import type { FeaturedItem } from "@/types/content";

const AUTOPLAY_MS = 6000;

export default function FeaturedCarousel({ items }: { items: FeaturedItem[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [selected, setSelected] = useState<DetailModalData | null>(null);

  const goTo = useCallback(
    (i: number) => setIndex(((i % items.length) + items.length) % items.length),
    [items.length]
  );

  useEffect(() => {
    if (paused || items.length <= 1) return;
    const timer = setInterval(() => goTo(index + 1), AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [index, paused, items.length, goTo]);

  if (items.length === 0) return null;

  const current = items[index];

  function openDetails(item: FeaturedItem) {
    setSelected({
      title: item.title,
      meta: item.kind === "project" ? "Proje" : "Sertifika / Etkinlik",
      badges: [item.badge],
      description: item.description,
      images: item.image ? [item.image] : [],
      links: item.link
        ? [{ label: "Detaylar", href: item.link, icon: item.kind === "project" ? "github" : "external" }]
        : [],
    });
  }

  return (
    <section
      className="relative w-full overflow-hidden bg-editor-bg"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative h-[95svh] min-h-[560px]">
        <motion.div
          key={current.slug}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          {current.image ? (
            <Image
              src={current.image}
              alt={current.title}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-accent-purple/15 via-editor-bg to-accent-cyan/15" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-editor-void via-editor-void/40 to-transparent" />

          <button
            onClick={() => openDetails(current)}
            className="absolute inset-0 flex flex-col justify-end px-5 pb-14 text-left sm:px-10 sm:pb-16 lg:px-16"
          >
            <div className="mx-auto w-full max-w-6xl">
              <span className="mb-3 inline-block w-fit rounded-full bg-accent-purple px-3 py-1 font-mono text-[11px] text-white">
                {current.badge}
              </span>
              <h2 className="max-w-2xl font-heading text-2xl font-bold leading-tight text-ink sm:text-3xl lg:text-4xl">
                {current.title}
              </h2>
              <p className="mt-3 max-w-xl text-sm text-ink-muted line-clamp-2 sm:text-base">
                {current.description}
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs text-accent-purple-dim">
                Detayları Gör <ArrowUpRight size={14} />
              </span>
            </div>
          </button>
        </motion.div>

        {items.length > 1 && (
          <>
            <button
              aria-label="Önceki"
              onClick={() => goTo(index - 1)}
              className="absolute left-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-editor-void/70 text-ink shadow-card backdrop-blur transition-colors hover:text-accent-purple sm:left-6"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              aria-label="Sonraki"
              onClick={() => goTo(index + 1)}
              className="absolute right-3 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-editor-void/70 text-ink shadow-card backdrop-blur transition-colors hover:text-accent-purple sm:right-6"
            >
              <ChevronRight size={20} />
            </button>

            <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 gap-2">
              {items.map((item, i) => (
                <button
                  key={item.slug}
                  aria-label={`${i + 1}. içeriğe git`}
                  onClick={() => goTo(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? "w-6 bg-accent-purple" : "w-1.5 bg-ink-comment/60"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <DetailModal data={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
