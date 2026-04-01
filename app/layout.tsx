import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://allystandards.com"),
  title: {
    default: "AllyStandards — WCAG & BFSG Accessibility Audits",
    template: "%s | AllyStandards",
  },
  description:
    "Ist deine Website barrierefrei? KI-gest\u00fctzter WCAG-Audit in 48 Stunden. BFSG-konform. Ab \u20ac199. Made in Germany.",
  keywords: [
    "WCAG Audit",
    "BFSG",
    "Barrierefreiheit",
    "Accessibility Audit",
    "BITV 2.0",
    "EN 301 549",
    "Website barrierefrei pr\u00fcfen",
    "WCAG 2.2",
    "Barrierefreiheitsst\u00e4rkungsgesetz",
    "Dokument Barrierefreiheit",
    "Canva Audit",
  ],
  authors: [{ name: "AllyStandards" }],
  creator: "AllyStandards",
  openGraph: {
    type: "website",
    locale: "de_DE",
    url: "https://allystandards.com",
    siteName: "AllyStandards",
    title: "AllyStandards \u2014 KI-gest\u00fctzte Accessibility Audits in 48h",
    description:
      "WCAG 2.2 Audit inkl. Screen-Reader-Simulation, KI-Kontextanalyse und Fix-Code. BFSG-konform. Made in Germany. Ab \u20ac199.",
  },
  twitter: {
    card: "summary_large_image",
    title: "AllyStandards \u2014 KI-gest\u00fctzte Accessibility Audits in 48h",
    description:
      "WCAG 2.2 Audit inkl. Screen-Reader-Simulation und Fix-Code. BFSG-konform. Ab \u20ac199.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://allystandards.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-[family-name:var(--font-inter)]">
        {children}
      </body>
    </html>
  );
}
