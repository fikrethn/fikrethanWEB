import type { Metadata, Viewport } from "next";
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

const SITE_URL = "https://fikrethan.xyz";
const SITE_DESCRIPTION =
  "Fikrethan Cankurtaran'ın kişisel portfolyo sitesi: yazılım geliştirme yolculuğu, teknik yetenekleri, projeleri, sertifikaları ve katıldığı etkinlikler.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#7C5CFA",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Fikrethan",
  description: SITE_DESCRIPTION,
  keywords: [
    "Fikrethan",
    "Fikrethan Cankurtaran",
    "portfolyo",
    "yazılım geliştirici",
    "bilgisayar programcılığı",
    "web geliştirme",
    "Next.js portfolyo",
  ],
  authors: [{ name: "Fikrethan Cankurtaran", url: SITE_URL }],
  creator: "Fikrethan Cankurtaran",
  publisher: "Fikrethan Cankurtaran",
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: SITE_URL,
    siteName: "Fikrethan",
    title: "Fikrethan",
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "Fikrethan",
    description: SITE_DESCRIPTION,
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
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    image: `${SITE_URL}${settings.profileImage}`,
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
