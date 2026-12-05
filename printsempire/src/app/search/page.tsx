"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { CATALOG } from "@/data/printsempire";

const QUICK_PAGES = [
  { title: "Request a Quotation", href: "/request-a-quote", category: "Ordering" },
  { title: "Request a Sample", href: "/request-a-sample", category: "Ordering" },
  { title: "How to Order", href: "/how-to-order", category: "Guide" },
  { title: "Reseller Apparel Printing", href: "/reseller", category: "Business" },
  { title: "Visit Islamabad Studio", href: "/visit-islamabad", category: "Location" },
  { title: "DPI & Print-Size Calculator", href: "/tools/dpi-print-size-calculator", category: "Tool" },
  { title: "Artwork Preflight Checklist", href: "/tools/artwork-preflight-checklist", category: "Tool" },
  { title: "Quote Preparation Checklist", href: "/tools/quote-preparation-checklist", category: "Tool" },
];

export default function SearchPage() {
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();

  const products = CATALOG.filter(
    (c) =>
      !needle ||
      c.name.toLowerCase().includes(needle) ||
      c.category.toLowerCase().includes(needle) ||
      c.shortDesc.toLowerCase().includes(needle),
  );

  const pages = QUICK_PAGES.filter(
    (p) => !needle || p.title.toLowerCase().includes(needle) || p.category.toLowerCase().includes(needle),
  );

  return (
    <div className="bg-[#f7f4ef] py-12">
      <div className="mx-auto max-w-[1000px] px-4 lg:px-6">
        <h1 className="font-display text-4xl font-bold text-[#14243a]">Search</h1>
        <div className="relative mt-5">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#526171]" />
          <input
            type="search"
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search apparel, hoodies, DTF, embroidery, tools..."
            className="w-full rounded-2xl border border-[#dce2e8] bg-white py-4 pl-12 pr-4 text-base text-[#14243a] outline-none focus:border-[#14243a]"
          />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="rounded-2xl border border-[#dce2e8] bg-white p-4 transition hover:border-[#14243a]"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#ff7a24]">
                {item.category}
              </span>
              <p className="mt-1 font-display text-base font-bold text-[#14243a]">
                {item.name}
              </p>
              <p className="mt-1 text-xs text-[#526171]">{item.fabricWeight}</p>
            </Link>
          ))}
          {pages.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="rounded-2xl border border-[#dce2e8] bg-[#f0ebe3] p-4 transition hover:border-[#14243a]"
            >
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#526171]">
                {p.category}
              </span>
              <p className="mt-1 font-display text-base font-bold text-[#14243a]">
                {p.title}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

