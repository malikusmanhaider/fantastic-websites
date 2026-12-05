"use client";

import { usePathname } from "next/navigation";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Header } from "@/components/Header";
import { HTML_PAGE_SOURCE_ROUTES } from "@/data/htmlPageSources";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const hasSourceMain = HTML_PAGE_SOURCE_ROUTES.includes(pathname);

  return (
    <>
      <Header />
      {hasSourceMain ? children : <main>{children}</main>}
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
