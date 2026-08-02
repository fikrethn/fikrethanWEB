import { Cog } from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "@/components/icons";
import type { SiteSettings } from "@/types/content";

export default function Footer({ settings }: { settings: SiteSettings }) {
  const year = new Date().getFullYear();

  return (
    <footer className="section-seam border-t border-editor-border bg-editor-void px-5 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 font-mono text-xs text-ink-dim sm:flex-row">
        <p>
          © {year} Fikrethan Cankurtaran{" "}
          <span className="text-ink-comment">— tüm hakları saklıdır</span>
        </p>

        <div className="flex items-center gap-4">
          {settings.github && (
            <a
              href={settings.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="transition-colors hover:text-accent-cyan"
            >
              <GithubIcon size={16} />
            </a>
          )}
          {settings.linkedin && (
            <a
              href={settings.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="transition-colors hover:text-accent-cyan"
            >
              <LinkedinIcon size={16} />
            </a>
          )}
          {settings.instagram && (
            <a
              href={settings.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="transition-colors hover:text-accent-cyan"
            >
              <InstagramIcon size={16} />
            </a>
          )}
          <a
            href="/admin/"
            aria-label="Yönetim"
            className="opacity-25 transition-opacity hover:opacity-70"
          >
            <Cog size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
