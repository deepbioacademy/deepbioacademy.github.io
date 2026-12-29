import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import SmoothScroll from "@/components/ui/SmoothScroll";
import FacebookPixel from "@/components/layout/FacebookPixel";
import GoogleTagManager from "@/components/layout/GoogleTagManager";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Suspense } from "react";

// Self-hosted: next/font/google breaks under Turbopack since Google Fonts began serving ?kit=…&skey=… URLs
const montserrat = localFont({
  src: "./fonts/montserrat-latin-wght-normal.woff2",
  variable: "--font-montserrat",
  weight: "400 700", // same range as before, so heavier text renders as it did
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#226091",
};

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://deepbioacademy.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "DeepBio Academy — Bioinformatics, Computational Biology & Life Science AI",
    template: "%s | DeepBio Academy",
  },
  description:
    "The premier academy for modern Bioinformatics, Next-Gen AI Drug Discovery, No-Code Agentic AI for Life Sciences, and National AI Literacy. Mentorship, real-world research, and production-grade computational biology toolkits.",
  keywords: [
    "Bioinformatics Mentorship",
    "Computational Biology",
    "AI in Drug Discovery",
    "CADD",
    "GROMACS Molecular Dynamics",
    "Single-Cell RNA-seq",
    "Bulk RNA-seq",
    "Spatial Transcriptomics",
    "No-Code AI for Life Sciences",
    "DeepBio Academy",
    "agami.ai",
  ],
  authors: [{ name: "DeepBio Academy" }],
  creator: "DeepBio Academy",
  publisher: "DeepBio Academy",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "DeepBio Academy — Bioinformatics, Computational Biology & Life Science AI",
    description:
      "Empowering the next generation of life scientists and computational researchers with cutting-edge bioinformatics, AI drug design, and agentic workflows.",
    siteName: "DeepBio Academy",
  },
  twitter: {
    card: "summary_large_image",
    title: "DeepBio Academy — Bioinformatics, Computational Biology & Life Science AI",
    description:
      "Accelerating Life Science research with modern Bioinformatics, Next-Gen AI Drug Discovery, and Multi-Omics Mentorship.",
    creator: "@deepbioacademy",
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
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body className="min-h-screen flex flex-col bg-white font-sans text-ink selection:bg-brand-600 selection:text-white">
        <Suspense fallback={null}>
          <FacebookPixel />
        </Suspense>
        <GoogleTagManager />
        <SmoothScroll />
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
