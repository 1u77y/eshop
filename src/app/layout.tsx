import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://mixeo.example.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Mixéo — Votre spécialiste du robot cuiseur Thermomix",
    template: "%s · Mixéo",
  },
  description:
    "Mixéo, votre boutique experte du Thermomix. Découvrez toute la gamme de robots cuiseurs multifonctions et accessoires. Livraison offerte, garantie 6 ans.",
  keywords: [
    "thermomix",
    "robot cuiseur",
    "robot culinaire",
    "mixéo",
    "cuisine connectée",
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "Mixéo",
    title: "Mixéo — Le spécialiste du robot cuiseur Thermomix",
    description:
      "Toute la gamme Thermomix : le robot cuiseur multifonction qui cuisine à votre place. Plus de 80 000 recettes guidées.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mixéo",
    description: "Le spécialiste du robot cuiseur Thermomix.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${sora.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
