"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Send } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const FORMSPREE_ENDPOINT = "https://formspree.io/f/myyqbevr";

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm({
  location,
  categories,
}: {
  location: string;
  categories: string[];
}) {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="section-seam bg-editor-bg px-5 py-24">
      <div className="mx-auto max-w-2xl">
        <SectionHeading index="06" title="Bana Ulaşın" />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="rounded-xl border border-editor-border bg-editor-card p-6 shadow-card sm:p-8"
        >
          <p className="mb-6 flex items-center gap-2 font-mono text-sm text-ink-muted">
            <MapPin size={16} className="text-accent-cyan" /> {location}
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <Field label="Ad" name="name" type="text" required />
            <Field label="E-posta" name="email" type="email" required />
            {categories.length > 0 && (
              <div>
                <label
                  htmlFor="category"
                  className="mb-2 block font-mono text-xs text-ink-muted"
                >
                  Konu
                </label>
                <select
                  id="category"
                  name="category"
                  defaultValue={categories[0]}
                  className="w-full rounded-lg border border-editor-line bg-editor-elevated px-4 py-3 font-mono text-sm text-ink outline-none transition-colors focus:border-accent-purple"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            )}
            <div>
              <label
                htmlFor="message"
                className="mb-2 block font-mono text-xs text-ink-muted"
              >
                Mesaj
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="w-full resize-none rounded-lg border border-editor-line bg-editor-elevated px-4 py-3 font-mono text-sm text-ink outline-none transition-colors focus:border-accent-purple"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent-purple px-5 py-3 font-mono text-sm font-medium text-editor-void transition-transform hover:scale-[1.02] hover:bg-accent-purple/90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send size={16} />
              {status === "sending" ? "Gönderiliyor..." : "Gönder"}
            </button>

            {status === "success" && (
              <p className="font-mono text-sm text-accent-green">
                Mesajınız iletildi, teşekkürler!
              </p>
            )}
            {status === "error" && (
              <p className="font-mono text-sm text-accent-red">
                Bir şeyler ters gitti, lütfen tekrar deneyin.
              </p>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type,
  required,
}: {
  label: string;
  name: string;
  type: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block font-mono text-xs text-ink-muted">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="w-full rounded-lg border border-editor-line bg-editor-elevated px-4 py-3 font-mono text-sm text-ink outline-none transition-colors focus:border-accent-purple"
      />
    </div>
  );
}
