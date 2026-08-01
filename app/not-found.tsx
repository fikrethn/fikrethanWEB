import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-editor-void px-5 text-center">
      <p className="font-mono text-sm text-accent-purple">$ cat sayfa.txt</p>
      <h1 className="mt-4 font-heading text-5xl font-bold text-ink">404</h1>
      <p className="mt-2 font-mono text-ink-muted">
        cat: sayfa.txt: Böyle bir dosya veya dizin yok
      </p>
      <Link
        href="/"
        className="mt-8 rounded-lg border border-editor-border bg-editor-card px-5 py-3 font-mono text-sm text-ink transition-colors hover:border-accent-cyan/50 hover:text-accent-cyan"
      >
        cd ~/anasayfa
      </Link>
    </div>
  );
}
