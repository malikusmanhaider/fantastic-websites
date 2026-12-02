import type { Metadata, Viewport } from "next";
import { Archivo_Black, Outfit } from "next/font/google";
import { BRAND } from "@/data/products";
import "./globals.css";

const sans = Outfit({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
/** the hero word: heavy, wide letters that show the most of each photo */
const hero = Archivo_Black({ subsets: ["latin"], weight: "400", variable: "--font-hero", display: "swap" });

export const metadata: Metadata = { title: BRAND.title, description: BRAND.description };
export const viewport: Viewport = { themeColor: "#f4f3f1" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${hero.variable}`}>
      <body>{children}</body>
    </html>
  );
}
