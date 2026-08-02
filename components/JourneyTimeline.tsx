"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/SectionHeading";
import type { JourneyEntry } from "@/types/content";

export default function JourneyTimeline({ entries }: { entries: JourneyEntry[] }) {
  return (
    <section id="journey" className="section-seam bg-editor-bg px-5 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading index="02" title="Yolculuk & Deneyim" />

        <ol className="relative border-l border-editor-line pl-6 sm:pl-8">
          {entries.map((entry, idx) => (
            <motion.li
              key={entry.slug}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="mb-10 last:mb-0"
            >
              <span className="absolute -left-[7px] mt-1.5 h-3 w-3 rounded-full border-2 border-editor-bg bg-accent-cyan" />
              <p className="font-mono text-xs uppercase tracking-wide text-accent-orange">
                {entry.date}
              </p>
              <h3 className="mt-1 font-heading text-lg font-semibold text-ink sm:text-xl">
                {entry.title}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
                {entry.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
