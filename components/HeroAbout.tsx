"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Mail, TerminalSquare, Target } from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "@/components/icons";
import { useTypewriter } from "@/lib/useTypewriter";
import type { SiteSettings, AboutContent } from "@/types/content";

export default function HeroAbout({
  settings,
  about,
}: {
  settings: SiteSettings;
  about: AboutContent;
}) {
  const { output, done } = useTypewriter(settings.heroTitle, { speed: 38 });

  return (
    <section
      id="hero"
      className="section-seam relative overflow-hidden bg-editor-void pb-20 pt-16"
    >
      <div className="absolute inset-0 bg-grid-fade" />
      <div className="pointer-events-none absolute -left-32 top-1/4 h-72 w-72 rounded-full bg-accent-purple/15 blur-[100px]" />
      <div className="pointer-events-none absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-accent-cyan/10 blur-[100px]" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="font-heading text-4xl font-bold leading-tight text-ink sm:text-5xl lg:text-6xl"
          >
            {output}
            <span
              className={`ml-1 inline-block h-[0.9em] w-[3px] translate-y-1 bg-accent-purple ${
                done ? "animate-blink" : ""
              }`}
            />
          </motion.h1>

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
              className="group inline-flex items-center gap-2 rounded-lg bg-accent-purple px-5 py-3 font-mono text-sm font-medium text-white transition-transform hover:scale-[1.03] hover:bg-accent-purple-dim"
            >
              Projelerimi Gör
              <ArrowDownRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-lg border border-editor-border bg-editor-card px-5 py-3 font-mono text-sm font-medium text-ink transition-colors hover:border-accent-cyan/50 hover:text-accent-cyan"
            >
              Bana Ulaşın
              <Mail size={16} className="transition-transform group-hover:-translate-y-0.5" />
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

          <div id="about" className="mt-20 scroll-mt-24">
            <div className="mb-8 flex items-baseline gap-3">
              <span className="font-mono text-lg text-accent-purple/70">01.</span>
              <h2 className="font-heading text-2xl font-semibold text-ink sm:text-3xl">
                Ben Kimim?
              </h2>
              <span className="h-px flex-1 bg-editor-line" />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <AboutCard
                icon={<TerminalSquare size={18} />}
                label="Kimim"
                accent="purple"
                text={about.whoami}
              />
              <AboutCard
                icon={<Target size={18} />}
                label="Hedeflerim"
                accent="cyan"
                text={about.goals}
              />
            </div>
          </div>
        </div>

        <div className="relative lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center lg:justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: [0, -14, 0],
            }}
            transition={{
              opacity: { duration: 0.6, delay: 0.2 },
              scale: { duration: 0.6, delay: 0.2 },
              y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.8 },
            }}
            whileHover={{ scale: 1.03, rotate: 1 }}
            className="relative mx-auto mt-4 aspect-square w-full max-w-xs lg:mt-0"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-4 rounded-[2rem] bg-[conic-gradient(from_0deg,#7C5CFA,#0EA5A0_35%,transparent_60%,#F59E0B_85%,#7C5CFA_100%)] opacity-30 blur-2xl"
            />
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
      </div>
    </section>
  );
}

function AboutCard({
  icon,
  label,
  accent,
  text,
}: {
  icon: ReactNode;
  label: string;
  accent: "purple" | "cyan";
  text: string;
}) {
  const accentBorder = accent === "purple" ? "border-l-accent-purple" : "border-l-accent-cyan";
  const accentText = accent === "purple" ? "text-accent-purple-dim" : "text-accent-cyan";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className={`rounded-xl border border-editor-border border-l-4 bg-editor-card p-6 shadow-card ${accentBorder}`}
    >
      <div className={`mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wide ${accentText}`}>
        {icon}
        {label}
      </div>
      <p className="text-sm leading-relaxed text-ink-muted sm:text-base">{text}</p>
    </motion.div>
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
