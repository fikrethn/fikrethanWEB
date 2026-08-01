import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { getSettings } from "@/lib/getContent";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const SITE_URL = "https://fikrethan.netlify.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Fikrethan | Bilgisayar Programcılığı Öğrencisi & Geliştirici",
    template: "%s | Fikrethan",
  },
  description:
    "Fikrethan'ın kişisel portfolyo sitesi — yolculuğu, yetenekleri, projeleri, sertifikaları ve etkinlikleri.",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: SITE_URL,
    siteName: "Fikrethan",
    title: "Fikrethan | Bilgisayar Programcılığı Öğrencisi & Geliştirici",
    description:
      "Fikrethan'ın kişisel portfolyo sitesi — yolculuğu, yetenekleri, projeleri, sertifikaları ve etkinlikleri.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fikrethan | Bilgisayar Programcılığı Öğrencisi & Geliştirici",
    description:
      "Fikrethan'ın kişisel portfolyo sitesi — yolculuğu, yetenekleri, projeleri, sertifikaları ve etkinlikleri.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = getSettings();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Fikrethan Cankurtaran",
    jobTitle: "Bilgisayar Programcılığı Öğrencisi & Geliştirici",
    url: SITE_URL,
    sameAs: [settings.github, settings.linkedin, settings.instagram].filter(Boolean),
  };

  return (
    <html
      lang="tr"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-editor-void font-sans text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
