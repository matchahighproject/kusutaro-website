import type { Metadata, Viewport } from "next";
import { Shippori_Mincho, Noto_Serif_JP } from "next/font/google";
import { SITE } from "@/lib/site";
import "./globals.css";

const shippori = Shippori_Mincho({
  weight: ["400", "500", "600"],
  variable: "--font-shippori",
  display: "swap",
  preload: false,
});

const notoSerif = Noto_Serif_JP({
  weight: ["400", "500", "600"],
  variable: "--font-noto-serif",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name}｜滋賀・大津`,
    template: `%s｜${SITE.shortName}`,
  },
  description: SITE.description,
  keywords: ["近江牛", "くすたろう", "大津", "滋賀", "ステーキ", "洋食", "鉄板", "毛利志満"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: "/",
    siteName: SITE.shortName,
    title: `${SITE.name}｜滋賀・大津`,
    description: SITE.description,
    images: [{ url: "/images/hero.jpg", width: 1280, height: 960, alt: "くすたろうの暖簾" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name}｜滋賀・大津`,
    description: SITE.description,
    images: ["/images/hero.jpg"],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#241c16",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja" className={`${shippori.variable} ${notoSerif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
