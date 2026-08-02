"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { href: "#hero", label: "Ana Sayfa" },
  { href: "#about", label: "Hakkımda" },
  { href: "#journey", label: "Yolculuk" },
  { href: "#skills", label: "Hedefler" },
  { href: "#projects", label: "Projeler" },
  { href: "#events", label: "Etkinlikler" },
  { href: "#contact", label: "İletişim" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-4 sm:px-5">
      <nav className="mx-auto flex max-w-5xl items-center justify-between rounded-2xl border border-editor-border bg-editor-void/80 px-4 py-2.5 shadow-card backdrop-blur-xl">
        <a
          href="#hero"
          className="flex items-center gap-2 font-mono text-sm font-semibold text-ink sm:text-base"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-cyan opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-cyan" />
          </span>
          <span className="text-accent-purple">~/</span>fikrethan
        </a>

        <ul className="hidden items-center gap-0.5 font-mono text-sm text-ink-muted md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="flex items-center rounded-full px-3 py-1.5 transition-colors hover:bg-accent-purple/10 hover:text-accent-purple-dim"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          aria-label="Menüyü aç/kapat"
          className="flex h-8 w-8 items-center justify-center rounded-full text-ink transition-colors hover:bg-accent-purple/10 md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <motion.ul
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="mx-auto mt-2 flex max-w-5xl flex-col gap-0.5 rounded-2xl border border-editor-border bg-editor-void/95 p-2 font-mono text-sm text-ink-muted shadow-card backdrop-blur-xl md:hidden"
        >
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center rounded-xl px-3 py-2.5 transition-colors hover:bg-accent-purple/10 hover:text-accent-purple-dim"
              >
                {item.label}
              </a>
            </li>
          ))}
        </motion.ul>
      )}
    </header>
  );
}
