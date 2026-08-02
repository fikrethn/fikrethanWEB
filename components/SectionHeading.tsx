"use client";

import { motion } from "framer-motion";

export default function SectionHeading({ index, title }: { index: string; title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
      className="mb-10 flex items-baseline gap-3"
    >
      <span className="font-mono text-lg text-accent-purple/70">{index}.</span>
      <h2 className="font-heading text-2xl font-semibold text-ink sm:text-3xl">
        {title}
      </h2>
      <span className="h-px flex-1 bg-editor-line" />
    </motion.div>
  );
}
