"use client";

import React, { useState } from "react";
import Link from "next/link";
import { StudioContactCard } from "@/components/SharedSections";

export default function DpiCalculatorPage() {
  const [pxW, setPxW] = useState(3000);
  const [pxH, setPxH] = useState(3600);
  const [widthIn, setWidthIn] = useState(10);

  const dpi = widthIn > 0 ? Math.round(pxW / widthIn) : 0;
  const heightIn = pxW > 0 ? ((pxH / pxW) * widthIn).toFixed(1) : "0";
  const quality =
    dpi >= 300
      ? { label: "Print-ready (300+ DPI)", cls: "bg-[#dcfce7] text-[#166534]" }
      : dpi >= 180
        ? { label: "Acceptable for large format (180–299 DPI)", cls: "bg-[#fef3c7] text-[#92400e]" }
        : { label: "Too low resolution (< 180 DPI)", cls: "bg-[#fee2e2] text-[#b91c1c]" };

  return (
    <div className="bg-[#f7f4ef] pt-10">
      <div className="mx-auto max-w-[900px] px-4 pb-12 lg:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#ff7a24]">
          Artwork Tool
        </p>
        <h1 className="mt-1 font-display text-4xl font-bold text-[#14243a]">
          DPI & print-size calculator
        </h1>
        <p className="mt-2 text-base text-[#526171]">
          Verify whether your PNG or JPEG artwork has enough pixels for crisp DTF or screen printing.
        </p>

        <div className="mt-8 rounded-[24px] border border-[#dce2e8] bg-white p-6 shadow-sm md:p-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#14243a]">
                Artwork width (px)
              </label>
              <input
                type="number"
                value={pxW}
                onChange={(e) => setPxW(Number(e.target.value) || 0)}
                className="w-full rounded-xl border border-[#dce2e8] bg-[#f7f4ef] px-3.5 py-2.5 text-sm font-bold text-[#14243a]"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#14243a]">
                Artwork height (px)
              </label>
              <input
                type="number"
                value={pxH}
                onChange={(e) => setPxH(Number(e.target.value) || 0)}
                className="w-full rounded-xl border border-[#dce2e8] bg-[#f7f4ef] px-3.5 py-2.5 text-sm font-bold text-[#14243a]"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#14243a]">
                Desired print width (inches)
              </label>
              <input
                type="number"
                step="0.5"
                value={widthIn}
                onChange={(e) => setWidthIn(Number(e.target.value) || 0)}
                className="w-full rounded-xl border border-[#dce2e8] bg-[#f7f4ef] px-3.5 py-2.5 text-sm font-bold text-[#14243a]"
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#f7f4ef] p-5">
            <div>
              <p className="text-xs font-semibold text-[#526171]">
                Effective print resolution
              </p>
              <p className="font-display text-3xl font-bold text-[#14243a]">
                {dpi} DPI{" "}
                <span className="text-sm font-normal text-[#526171]">
                  ({widthIn}&quot; × {heightIn}&quot;)
                </span>
              </p>
            </div>
            <span className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${quality.cls}`}>
              {quality.label}
            </span>
          </div>

          <div className="mt-6 flex gap-3">
            <Link href="/request-a-quote" className="btn btn--primary text-sm">
              Upload artwork in a quote
            </Link>
            <Link href="/products-and-services" className="btn btn--outline text-sm">
              Browse garments
            </Link>
          </div>
        </div>
      </div>

      <StudioContactCard />
    </div>
  );
}

