"use client";

import { motion } from "framer-motion";
import TerminalBlock from "@/components/TerminalBlock";
import type { AboutContent } from "@/types/content";

export default function AboutSection({ about }: { about: AboutContent }) {
  return (
    <section id="about" className="bg-editor-bg px-5 py-24">
      <div className="mx-auto max-w-4xl">
        <SectionHeading index="01" title="Ben Kimim?" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
        >
          <TerminalBlock
            title="guest@fikrethan:~"
            lines={[
              { command: "whoami", output: about.whoami },
              { command: "cat goals.txt", output: about.goals },
            ]}
          />
        </motion.div>
      </div>
    </section>
  );
}

export function SectionHeading({ index, title }: { index: string; title: string }) {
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
