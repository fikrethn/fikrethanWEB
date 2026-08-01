"use client";

import { useEffect, useState } from "react";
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
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-editor-border bg-editor-void/90 backdrop-blur"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <a
          href="#hero"
          className="font-mono text-sm font-semibold text-ink sm:text-base"
        >
          <span className="text-accent-purple">~/</span>fikrethan
          <span className="animate-blink text-accent-cyan">_</span>
        </a>

        <ul className="hidden items-center gap-1 font-mono text-sm text-ink-muted md:flex">
          {NAV_ITEMS.map((item, idx) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="group flex items-center gap-1 rounded-md px-3 py-2 transition-colors hover:text-accent-cyan"
              >
                <span className="text-accent-purple/60 text-xs">
                  {String(idx).padStart(2, "0")}
                </span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          aria-label="Menüyü aç/kapat"
          className="text-ink md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <motion.ul
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="flex flex-col gap-1 border-t border-editor-border bg-editor-void px-5 pb-4 pt-2 font-mono text-sm text-ink-muted md:hidden"
        >
          {NAV_ITEMS.map((item, idx) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 rounded-md px-2 py-2.5 hover:text-accent-cyan"
              >
                <span className="text-accent-purple/60 text-xs">
                  {String(idx).padStart(2, "0")}
                </span>
                {item.label}
              </a>
            </li>
          ))}
        </motion.ul>
      )}
    </header>
  );
}
