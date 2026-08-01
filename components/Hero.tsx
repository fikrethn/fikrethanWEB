"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "@/components/icons";
import { useTypewriter } from "@/lib/useTypewriter";
import type { SiteSettings } from "@/types/content";

export default function Hero({ settings }: { settings: SiteSettings }) {
  const { output, done } = useTypewriter(settings.heroTitle, { speed: 38 });

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-editor-void pt-24"
    >
      <div className="absolute inset-0 bg-grid-fade" />
      <div className="pointer-events-none absolute -left-32 top-1/3 h-72 w-72 rounded-full bg-accent-purple/20 blur-[100px]" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-accent-cyan/10 blur-[100px]" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 py-16 md:grid-cols-[1.2fr_0.8fr]">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 font-mono text-sm text-accent-cyan"
          >
            <span className="text-accent-purple">$</span> ./başlat --isim=&quot;Fikrethan&quot;
          </motion.p>

          <h1 className="font-heading text-4xl font-bold leading-tight text-ink sm:text-5xl lg:text-6xl">
            {output}
            <span
              className={`ml-1 inline-block h-[0.9em] w-[3px] translate-y-1 bg-accent-purple ${
                done ? "animate-blink" : ""
              }`}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-6 max-w-xl text-base text-ink-muted sm:text-lg"
          >
            {settings.heroDescription}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-lg bg-accent-purple px-5 py-3 font-mono text-sm font-medium text-editor-void transition-transform hover:scale-[1.03] hover:bg-accent-purple/90"
            >
              Projelerimi Gör
              <ArrowDownRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </a>

            <div className="flex items-center gap-3">
              {settings.github && (
                <SocialLink href={settings.github} label="GitHub">
                  <GithubIcon size={20} />
                </SocialLink>
              )}
              {settings.linkedin && (
                <SocialLink href={settings.linkedin} label="LinkedIn">
                  <LinkedinIcon size={20} />
                </SocialLink>
              )}
              {settings.instagram && (
                <SocialLink href={settings.instagram} label="Instagram">
                  <InstagramIcon size={20} />
                </SocialLink>
              )}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative mx-auto aspect-square w-full max-w-xs"
        >
          <div className="absolute inset-0 rounded-2xl border border-editor-border bg-editor-card shadow-glow" />
          <div className="relative h-full w-full overflow-hidden rounded-2xl p-2">
            <Image
              src={settings.profileImage}
              alt="Fikrethan"
              fill
              sizes="320px"
              className="rounded-xl object-cover"
              priority
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-lg border border-editor-border bg-editor-card text-ink-muted transition-colors hover:border-accent-cyan/60 hover:text-accent-cyan"
    >
      {children}
    </a>
  );
}
