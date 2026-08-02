"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons";

export interface DetailModalLink {
  label: string;
  href: string;
  icon?: "github" | "external";
}

export interface DetailModalData {
  title: string;
  meta?: string;
  badges?: string[];
  description?: string;
  images: string[];
  tags?: string[];
  links?: DetailModalLink[];
}

export default function DetailModal({
  data,
  onClose,
}: {
  data: DetailModalData | null;
  onClose: () => void;
}) {
  const [mounted, setMounted] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);
  const [prevData, setPrevData] = useState(data);

  if (data !== prevData) {
    setPrevData(data);
    setImageIndex(0);
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- mount flag needed to defer portal render until after hydration
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!data) return;

    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight")
        setImageIndex((i) => (data.images.length ? (i + 1) % data.images.length : 0));
      if (e.key === "ArrowLeft")
        setImageIndex((i) => (data.images.length ? (i - 1 + data.images.length) % data.images.length : 0));
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [data, onClose]);

  if (!mounted || !data) return null;

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/40 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-editor-border bg-editor-card shadow-card"
      >
        <button
          onClick={onClose}
          aria-label="Kapat"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-editor-void/80 text-ink-muted shadow-card backdrop-blur transition-colors hover:text-accent-purple"
        >
          <X size={18} />
        </button>

        {data.images.length > 0 && (
          <div className="relative h-56 w-full shrink-0 bg-editor-elevated sm:h-72">
            <Image
              src={data.images[imageIndex]}
              alt={data.title}
              fill
              sizes="(max-width: 768px) 100vw, 640px"
              className="object-contain"
            />
            {data.images.length > 1 && (
              <>
                <button
                  aria-label="Önceki görsel"
                  onClick={() =>
                    setImageIndex((i) => (i - 1 + data.images.length) % data.images.length)
                  }
                  className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-editor-void/80 text-ink shadow-card backdrop-blur transition-colors hover:text-accent-purple"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  aria-label="Sonraki görsel"
                  onClick={() => setImageIndex((i) => (i + 1) % data.images.length)}
                  className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-editor-void/80 text-ink shadow-card backdrop-blur transition-colors hover:text-accent-purple"
                >
                  <ChevronRight size={18} />
                </button>
                <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
                  {data.images.map((_, idx) => (
                    <button
                      key={idx}
                      aria-label={`${idx + 1}. görsele git`}
                      onClick={() => setImageIndex(idx)}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === imageIndex ? "w-5 bg-accent-purple" : "w-1.5 bg-editor-void/60"
                      }`}
                    />
                  ))}
                </div>
                <span className="absolute right-3 top-3 rounded-full bg-editor-void/80 px-2 py-0.5 font-mono text-[11px] text-ink-muted backdrop-blur">
                  {imageIndex + 1}/{data.images.length}
                </span>
              </>
            )}
          </div>
        )}

        <div className="overflow-y-auto p-6 sm:p-7">
          {data.badges && data.badges.length > 0 && (
            <div className="mb-3 flex flex-wrap gap-2">
              {data.badges.map((b) => (
                <span
                  key={b}
                  className="rounded-full bg-accent-purple/10 px-2.5 py-0.5 font-mono text-[11px] text-accent-purple-dim"
                >
                  {b}
                </span>
              ))}
            </div>
          )}

          <h3 className="font-heading text-xl font-semibold text-ink sm:text-2xl">
            {data.title}
          </h3>
          {data.meta && <p className="mt-1 font-mono text-xs text-ink-dim">{data.meta}</p>}
          {data.description && (
            <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              {data.description}
            </p>
          )}

          {data.tags && data.tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {data.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-editor-line px-2 py-0.5 font-mono text-[11px] text-accent-cyan"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {data.links && data.links.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3 border-t border-editor-line pt-5">
              {data.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-editor-border bg-editor-elevated px-4 py-2 font-mono text-xs text-ink transition-colors hover:border-accent-purple/50 hover:text-accent-purple"
                >
                  {link.icon === "github" ? (
                    <GithubIcon size={14} />
                  ) : (
                    <ExternalLink size={14} />
                  )}
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}
