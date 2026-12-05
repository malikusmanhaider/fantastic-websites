"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  buildWhatsAppUrl,
  CATALOG,
  CatalogItem,
  EMAIL_ADDRESS,
  GARMENT_COLORS,
  PHONE_DISPLAY,
  SIZE_CHART,
} from "@/data/printsempire";
import {
  ClientLogosStrip,
  FaqItem,
  FaqSection,
  ReviewsSection,
  StudioContactCard,
} from "@/components/SharedSections";

function getProductColors(item: CatalogItem) {
  const slug = item.slug.toLowerCase();
  if (slug.includes("mug") || slug.includes("bottle") || slug.includes("frame")) {
    return [
      { name: "White", hex: "#f8f8f8" },
      { name: "Black", hex: "#141414" },
      { name: "Navy Blue", hex: "#17253e" },
      { name: "Red", hex: "#c62828" },
    ];
  }
  if (slug.includes("safety-helmet")) {
    return [
      { name: "Yellow", hex: "#fdd835" },
      { name: "White", hex: "#f8f8f8" },
      { name: "Red", hex: "#c62828" },
      { name: "Royal Blue", hex: "#1e4fd6" },
      { name: "Orange", hex: "#ff7a24" },
      { name: "Green", hex: "#2e7d32" },
    ];
  }
  if (slug.includes("safety-jacket")) {
    return [
      { name: "Neon", hex: "#c6ff00" },
      { name: "Orange", hex: "#ff7a24" },
      { name: "Navy Blue", hex: "#17253e" },
      { name: "Black", hex: "#141414" },
    ];
  }
  if (slug.includes("denim")) {
    return [
      { name: "Indigo Blue", hex: "#1d3557" },
      { name: "Black", hex: "#141414" },
      { name: "Charcoal Grey", hex: "#3c4146" },
      { name: "Sky Blue", hex: "#5cb3e8" },
    ];
  }
  if (slug.includes("scrub")) {
    return [
      { name: "Navy Blue", hex: "#17253e" },
      { name: "Sea Green", hex: "#2e8b7a" },
      { name: "Petrol Blue", hex: "#1d4e5f" },
      { name: "Sky Blue", hex: "#5cb3e8" },
      { name: "Black", hex: "#141414" },
      { name: "Maroon", hex: "#641b26" },
    ];
  }
  return GARMENT_COLORS;
}

function buildProductFaqs(item: CatalogItem, colorCount: number): FaqItem[] {
  const methodsText = item.methods.join(", ");
  return [
    {
      q: `What fabric or material specification does ${item.name} use?`,
      a: `${item.name} is produced to ${item.fabricWeight} (${item.composition}). Contact our desk on WhatsApp or request a sample if you want to inspect the finish in person.`,
    },
    {
      q: `What is the minimum order quantity for ${item.name}?`,
      a: `Minimum order for ${item.name} starts at ${item.minOrder}, depending on the chosen printing or decoration method (${methodsText}).`,
    },
    {
      q: `Which printing and branding methods work best on ${item.name}?`,
      a: `We recommend ${methodsText} for ${item.name}. DTF works well for full-colour small runs, while screen printing and embroidery are ideal for larger batches and uniforms.`,
    },
    {
      q: `How many colours and sizes are available for ${item.name}?`,
      a: `${item.name} is available across ${colorCount} core colour options and sizes ${item.sizes.join(", ")}. Custom Pantone dyeing can be quoted for bulk brand runs.`,
    },
    {
      q: `How long does production and delivery take for ${item.name}?`,
      a: `Typical production turnaround is ${item.turnaround} after written quotation approval and artwork confirmation, with tracked courier delivery across Pakistan.`,
    },
    {
      q: `What artwork format should I send for ${item.name}?`,
      a: `Send 300 DPI transparent PNGs sized to print dimensions, or vector PDF/AI/SVG files with fonts outlined.`,
    },
  ];
}

export function CatalogDetailView({ item }: { item: CatalogItem }) {
  const palette = useMemo(() => getProductColors(item), [item]);
  const [selectedColor, setSelectedColor] = useState(palette[0]?.name || "Black");
  const [selectedSize, setSelectedSize] = useState(
    item.sizes[1] || item.sizes[0] || "M",
  );
  const [selectedMethod, setSelectedMethod] = useState(
    item.methods[0] || "DTF printing",
  );
  const [contactMenuOpen, setContactMenuOpen] = useState(false);

  const productFaqs = useMemo(
    () => buildProductFaqs(item, palette.length),
    [item, palette.length],
  );

  const related = useMemo(() => {
    const sameCat = CATALOG.filter(
      (c) => c.slug !== item.slug && c.category === item.category,
    );
    const others = CATALOG.filter(
      (c) => c.slug !== item.slug && c.category !== item.category,
    );
    return [...sameCat, ...others].slice(0, 4);
  }, [item.slug, item.category]);

  const quoteHref = `/request-a-quote?product=${encodeURIComponent(item.name)}&method=${encodeURIComponent(selectedMethod)}&notes=${encodeURIComponent(`Colour: ${selectedColor}, Size: ${selectedSize}`)}`;

  const waHref = buildWhatsAppUrl({
    type: `${item.kind}-enquiry`,
    about: `${item.name} (${selectedColor}, Size ${selectedSize})`,
    method: selectedMethod,
  });

  return (
    <div className="bg-[var(--color-bg-warm,#f7f4ef)]">
      {/* Breadcrumb */}
      <nav className="breadcrumb container" aria-label="Breadcrumb">
        <ol className="breadcrumb__list">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href="/products-and-services">Products &amp; Services</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{item.name}</li>
        </ol>
      </nav>

      {/* Product Hero */}
      <section className="product-hero container">
        <div className="product-hero__grid">
          <div className="product-hero__media">
            <div className="cover-frame cover-frame--hero">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image} alt={item.name} />
            </div>
          </div>

          <div className="product-hero__content">
            <p className="section-eyebrow">
              {item.kind === "service" ? "Printing Service" : "Product"} · {item.category}
            </p>
            <h1>{item.name}</h1>
            <p className="product-hero__lead">{item.shortDesc}</p>

            <dl className="product-hero__specs">
              <div>
                <dt>Fabric / Spec</dt>
                <dd>{item.fabricWeight}</dd>
              </div>
              <div>
                <dt>Composition</dt>
                <dd>{item.composition}</dd>
              </div>
              <div>
                <dt>Minimum order</dt>
                <dd>{item.minOrder}</dd>
              </div>
              <div>
                <dt>Turnaround</dt>
                <dd>{item.turnaround}</dd>
              </div>
            </dl>

            <div className="product-hero__actions">
              <Link href={quoteHref} className="btn btn--primary">
                Get a Quote
              </Link>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--accent"
              >
                WhatsApp
              </a>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setContactMenuOpen((prev) => !prev)}
                  className="btn btn--outline"
                  aria-expanded={contactMenuOpen}
                >
                  Contact options ▾
                </button>
                {contactMenuOpen && (
                  <div className="absolute left-0 top-full z-20 mt-2 w-60 rounded-xl border border-[#dce2e8] bg-white p-2 shadow-lg">
                    <a
                      href={`tel:${PHONE_DISPLAY.replace(/\s+/g, "")}`}
                      className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#14243a] hover:bg-[#f7f4ef]"
                    >
                      Call {PHONE_DISPLAY}
                    </a>
                    <a
                      href={`mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(`Enquiry: ${item.name}`)}`}
                      className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#14243a] hover:bg-[#f7f4ef]"
                    >
                      Email {EMAIL_ADDRESS}
                    </a>
                    <Link
                      href="/contact"
                      className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#14243a] hover:bg-[#f7f4ef]"
                    >
                      Contact page &amp; studio address
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Details Stacked Panels */}
      <section className="product-details container">
        {/* Key Specifications */}
        <article className="product-panel">
          <h2>Key specifications</h2>
          <p className="muted mb-4">
            Standard specification for {item.name}. Preferences selected on this page are carried straight into your quote brief.
          </p>
          <div className="overflow-x-auto">
            <table className="data-table">
              <tbody>
                <tr>
                  <th>Product / Service</th>
                  <td>{item.name}</td>
                </tr>
                <tr>
                  <th>Category</th>
                  <td>{item.category}</td>
                </tr>
                <tr>
                  <th>Material / Weight</th>
                  <td>{item.fabricWeight}</td>
                </tr>
                <tr>
                  <th>Composition</th>
                  <td>{item.composition}</td>
                </tr>
                <tr>
                  <th>Minimum order</th>
                  <td>{item.minOrder}</td>
                </tr>
                <tr>
                  <th>Estimated turnaround</th>
                  <td>{item.turnaround}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </article>

        {/* Available Colours */}
        <article className="product-panel catalogue-colours">
          <div className="catalogue-colours__header">
            <h2 className="m-0">Available colours ({palette.length})</h2>
            <span className="text-sm text-[#526171]">
              Selected: <strong className="text-[#14243a]">{selectedColor}</strong>
            </span>
          </div>
          <div className="catalogue-colours__grid">
            {palette.map((c) => {
              const active = selectedColor === c.name;
              return (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setSelectedColor(c.name)}
                  className={`colour-swatch ${active ? "is-selected" : ""}`}
                >
                  <span
                    className="colour-swatch__dot"
                    style={{ backgroundColor: c.hex }}
                  />
                  <span>{c.name}</span>
                </button>
              );
            })}
          </div>
        </article>

        {/* Sizes & Measurements */}
        <article className="product-panel">
          <div className="catalogue-colours__header">
            <h2 className="m-0">Sizes &amp; chart</h2>
            <label className="flex items-center gap-2 text-sm font-semibold text-[#14243a]">
              <span>Size for enquiry:</span>
              <select
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                className="rounded-lg border border-[#dce2e8] bg-[#f7f4ef] px-3 py-1.5 font-bold text-[#14243a]"
              >
                {item.sizes.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Size</th>
                  <th>Chest / Width</th>
                  <th>Length</th>
                  <th>Shoulder</th>
                </tr>
              </thead>
              <tbody>
                {SIZE_CHART.map((row) => (
                  <tr key={row.size}>
                    <td className="font-bold text-[#14243a]">{row.size}</td>
                    <td>{row.chest}</td>
                    <td>{row.length}</td>
                    <td>{row.shoulder}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        {/* Customisation */}
        <article className="product-panel">
          <h2>Customisation</h2>
          <p className="muted mb-3">
            Select your preferred printing or decoration method for {item.name}:
          </p>
          <div className="flex flex-wrap gap-2">
            {item.methods.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setSelectedMethod(m)}
                className={`cursor-pointer rounded-xl border px-4 py-2 text-sm font-semibold transition ${
                  selectedMethod === m
                    ? "border-[#ff7a24] bg-[#ff7a24] text-[#14243a]"
                    : "border-[#dce2e8] bg-[#f7f4ef] text-[#14243a] hover:border-[#14243a]"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </article>

        {/* Ordering */}
        <article className="product-panel flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="m-0">Ordering {item.name}</h2>
            <p className="muted m-0 mt-1">
              Ready to quote with <strong>{selectedColor}</strong>, size{" "}
              <strong>{selectedSize}</strong>, and <strong>{selectedMethod}</strong>.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href={quoteHref} className="btn btn--primary">
              Get a Quote
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--accent"
            >
              WhatsApp
            </a>
          </div>
        </article>

        {/* Related Products */}
        <article className="product-panel">
          <h2>Related products</h2>
          <div className="related-product-cards">
            {related.map((r) => (
              <Link key={r.id} href={r.href} className="related-product-card">
                <div className="cover-frame cover-frame--card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.thumb} alt={r.name} loading="lazy" />
                </div>
                <strong className="text-sm text-[#14243a]">{r.name}</strong>
                <span className="text-xs text-[#526171]">{r.fabricWeight}</span>
              </Link>
            ))}
          </div>
        </article>

        {/* Real Product Photos */}
        <article className="product-panel">
          <h2>Real product photos</h2>
          <p className="muted mb-4">
            Studio cover and production views for {item.name} and related apparel finishes.
          </p>
          <div className="photo-gallery-grid">
            <div className="photo-gallery-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={item.image} alt={`${item.name} studio view`} loading="lazy" />
            </div>
            <div className="photo-gallery-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/media/apparel/apparel-hero-trio.jpg"
                alt="Prints Empire apparel range"
                loading="lazy"
              />
            </div>
            <div className="photo-gallery-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/media/apparel/apparel-contact-desk.jpg"
                alt="Folded custom apparel and print planning"
                loading="lazy"
              />
            </div>
          </div>
        </article>
      </section>

      <ClientLogosStrip />
      <ReviewsSection />
      <FaqSection faqs={productFaqs} />
      <StudioContactCard />
    </div>
  );
}
