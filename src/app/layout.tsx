import type { Metadata } from "next";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://soum-tech-demo.vercel.app";
const description = "منصة المزادات العقارية: استكشف العقارات، سجّل في المزاد، وقدّم سومتك.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "سومتك | منصة المزادات العقارية", template: "%s | سومتك" },
  description,
  openGraph: { type: "website", locale: "ar_SA", siteName: "سومتك", description },
  twitter: { card: "summary" },
};

import { Geist, Geist_Mono, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const ibmPlexSansArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-arabic",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${geist.variable} ${geistMono.variable} ${ibmPlexSansArabic.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
