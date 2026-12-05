"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  buildWhatsAppUrl,
  CATALOG,
  CatalogItem,
  EMAIL_ADDRESS,
  PHONE_DISPLAY,
} from "@/data/printsempire";
import {
  ClientLogosStrip,
  FaqSection,
  ReviewsSection,
  StudioContactCard,
} from "@/components/SharedSections";

const EARN_PRODUCTS = [
  { name: "Shirt", cost: 600, defaultSell: 1200, min: 600, max: 5000, img: "/media/apparel/derivatives/apparel-tshirt-hero-w768.webp" },
  { name: "Hoodie", cost: 1650, defaultSell: 3200, min: 1650, max: 7500, img: "/media/apparel/apparel-hoodie-category.jpg" },
  { name: "Sweatshirt", cost: 1350, defaultSell: 2600, min: 1350, max: 6500, img: "/media/apparel/apparel-sweatshirt-category.jpg" },
  { name: "Bottoms", cost: 1250, defaultSell: 2500, min: 1250, max: 6000, img: "/media/apparel/apparel-hero-trio.jpg" },
  { name: "Cap", cost: 420, defaultSell: 950, min: 420, max: 3000, img: "/media/apparel/apparel-hero-trio.jpg" },
  { name: "Mug", cost: 380, defaultSell: 900, min: 380, max: 2500, img: "/media/apparel/apparel-contact-desk.jpg" },
  { name: "Sports wear", cost: 950, defaultSell: 2100, min: 950, max: 5500, img: "/media/apparel/apparel-tshirt-hero.jpg" },
  { name: "Dress shirt", cost: 1450, defaultSell: 2900, min: 1450, max: 7000, img: "/media/apparel/apparel-polo-category.jpg" },
  { name: "Safety uniform", cost: 1100, defaultSell: 2300, min: 1100, max: 5500, img: "/media/apparel/apparel-hero-trio.jpg" },
  { name: "Stickers", cost: 120, defaultSell: 350, min: 120, max: 1500, img: "/media/apparel/apparel-contact-desk.jpg" },
  { name: "Long sleeves", cost: 780, defaultSell: 1600, min: 780, max: 5500, img: "/media/apparel/apparel-tshirt-hero.jpg" },
  { name: "Dropshoulder", cost: 850, defaultSell: 1850, min: 850, max: 5500, img: "/media/apparel/apparel-tshirt-hero.jpg" },
  { name: "Oversized", cost: 880, defaultSell: 1950, min: 880, max: 5500, img: "/media/apparel/apparel-tshirt-hero.jpg" },
  { name: "Bags", cost: 360, defaultSell: 850, min: 360, max: 3000, img: "/media/apparel/apparel-contact-desk.jpg" },
];

const GARMENT_GUIDES = [
  {
    title: "Round neck t-shirts",
    desc: "Core seller garment for drops, merch and everyday branded tees.",
    img: "/media/apparel/apparel-tshirt-hero.jpg",
    alt: "Illustrative blank navy t-shirt on a clean studio background",
    chips: ["Enquiry-led", "Front / back", "Quote for stock"],
    href: "/apparel/round-neck-t-shirts",
    slug: "round-neck-t-shirts",
  },
  {
    title: "Pullover hoodies",
    desc: "Seasonal drops and team wear with placement planning.",
    img: "/media/apparel/apparel-hoodie-category.jpg",
    alt: "Illustrative blank hoodie showing hood, cuffs and kangaroo pocket",
    chips: ["Drops", "Placement planning", "Quote for stock"],
    href: "/apparel/heavyweight-hoodies",
    slug: "heavyweight-hoodies",
  },
  {
    title: "Polo shirts",
    desc: "Staff, retail and uniform-adjacent seller programmes.",
    img: "/media/apparel/apparel-polo-category.jpg",
    alt: "Illustrative blank polo shirt with collar and placket detail",
    chips: ["Chest logo common", "Uniform-adjacent", "Quote for stock"],
    href: "/apparel/polo-shirts",
    slug: "polo-shirts",
  },
  {
    title: "Crewneck sweatshirts",
    desc: "Campus, event and brand crew programmes.",
    img: "/media/apparel/apparel-sweatshirt-category.jpg",
    alt: "Illustrative blank crewneck sweatshirt without a hood",
    chips: ["Events", "Decoration planning", "Quote for stock"],
    href: "/apparel/crewneck-sweatshirts",
    slug: "crewneck-sweatshirts",
  },
];

const RESELLER_FAQS = [
  {
    q: "Can resellers order decorated apparel through Prints Empire?",
    a: "Yes — share garment category, approximate quantity, delivery city and artwork status on the enquiry form. Commercial terms are confirmed only in a written quotation.",
  },
  {
    q: "Do you publish a live product catalogue with stock counts?",
    a: "No. Garment pages are ordering guides. Blank availability and specifications are confirmed per brief.",
  },
  {
    q: "Is print-on-demand with automated store sync included?",
    a: "Marketplace dashboards and automated store sync are not claimed as live features on this site. Ask in your enquiry if you need a specific workflow discussed.",
  },
  {
    q: "How do I estimate what I can sell garments for?",
    a: "Use the earnings calculator on this page to sketch a monthly figure in PKR, then request a written production quote. The calculator is a planning estimate, not a binding price card.",
  },
  {
    q: "What should I send for a first reseller brief?",
    a: 'Garment type, size run approach, placements, artwork readiness, city and quantity band. Mark "not sure" where needed.',
  },
  {
    q: "Can I reorder the same design later?",
    a: "Ask us to keep a reorder note after a confirmed programme. Artwork version and blank preference should be restated each time.",
  },
  {
    q: "Which decoration methods can resellers discuss?",
    a: "DTF, screen printing, embroidery and sublimation printing can be discussed. Sublimation is for compatible polyester fabric or a coated substrate, not every fabric or every dark garment. Fit for the artwork and garment is confirmed in the quote.",
  },
  {
    q: "Do you integrate with Shopify, Etsy or TikTok Shop?",
    a: "Storefront integrations are not listed as confirmed live capabilities here. Contact us if you need order handoff discussed in writing.",
  },
  {
    q: "Can I request a sample before a larger run?",
    a: "Sample requests can be included in your enquiry. Sample scope and cost are quote-specific.",
  },
  {
    q: "Where do I start if I am new to reselling printed apparel?",
    a: "Browse garment guides, prepare artwork notes, then use Get a Quote or WhatsApp. Prefer a written quotation before promising stock to your customers.",
  },
  {
    q: "Will the enquiry form place a binding order?",
    a: "No. Form submission is an enquiry. The written quotation is commercial confirmation.",
  },
  {
    q: "Can I use my own blank garments?",
    a: "Customer-supplied blanks may be discussed — they are not assumed. State this clearly in the enquiry.",
  },
];

export default function ResellerPage() {
  const [guidanceOpen, setGuidanceOpen] = useState<Record<number, boolean>>({});
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [sellPrice, setSellPrice] = useState(EARN_PRODUCTS[0].defaultSell);
  const [dailySales, setDailySales] = useState(1);
  const [quickViewItem, setQuickViewItem] = useState<CatalogItem | null>(null);
  const [helpOpen, setHelpOpen] = useState(false);
  const chipsRef = useRef<HTMLDivElement>(null);

  const activeProd = EARN_PRODUCTS[selectedIdx];
  const profitPerUnit = Math.max(0, sellPrice - activeProd.cost);
  const monthlyEarnings = 31 * dailySales * profitPerUnit;

  const selectProduct = (idx: number) => {
    setSelectedIdx(idx);
    setSellPrice(EARN_PRODUCTS[idx].defaultSell);
  };

  const scrollChips = (dir: -1 | 1) => {
    chipsRef.current?.scrollBy({ left: dir * 220, behavior: "smooth" });
  };

  const openQuickView = (slug: string, fallbackTitle: string) => {
    const found =
      CATALOG.find((c) => c.slug === slug) ||
      CATALOG.find((c) => c.name.toLowerCase().includes(fallbackTitle.toLowerCase())) ||
      CATALOG[0];
    setQuickViewItem(found);
  };

  const steps = useMemo(
    () => [
      {
        num: "1",
        title: "Choose a garment path",
        body: "Start with t-shirts, polos, hoodies or sweatshirts as planning guides — not live warehouse stock.",
        guidance:
          "Pick 1–2 hero silhouettes (like Round Neck T-Shirts or Pullover Hoodies) and confirm GSM & colour preferences in your written enquiry.",
        icon: (
          <svg className="pe-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 6 4.5 8.5 7 11v9h10v-9l2.5-2.5L16 6l-1.5 1.5h-5L8 6z" />
          </svg>
        ),
      },
      {
        num: "2",
        title: "Share artwork and placements",
        body: "Send logos, print sides and any sample preference. Files can stay optional on the first enquiry.",
        guidance:
          "State chest width or back print dimensions in inches, or upload transparent 300 DPI PNG / vector PDF artwork when ready.",
        icon: (
          <svg className="pe-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="4" y="5" width="16" height="14" rx="1" />
            <circle cx="9" cy="10" r="1.5" />
            <path d="m4 16 5-4 3 2 4-5 4 5" />
          </svg>
        ),
      },
      {
        num: "3",
        title: "Receive a written quote",
        body: "You set your own retail price for customers. We confirm production scope in writing — not as a public price card.",
        guidance:
          "Written quotes lock in garment spec, print method, unit price, sample options and estimated dispatch timeline to your city.",
        icon: (
          <svg className="pe-icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 17h4l2-5V7H5v5h4z" />
            <path d="M15 17h4l2-5V7h-8v5h4z" />
          </svg>
        ),
      },
    ],
    [],
  );

  return (
    <article className="page-template page-template--reseller page-template--reseller-landing">
      <div className="container page-template__inner">
        {/* Breadcrumbs */}
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/brands/clothing-brand-printing">
                Printing partner for clothing brands — drop-ready decoration planning
              </Link>
            </li>
            <li>
              <span aria-current="page">
                Sell decorated apparel with a clearer production brief
              </span>
            </li>
          </ol>
        </nav>

        {/* Split Hero */}
        <header className="page-hero page-hero--editorial page-hero--split">
          <div className="page-hero__copy motion-enter">
            <p className="brand-signal">
              <span className="prints">PRINTS</span>{" "}
              <span className="empire">EMPIRE</span>
            </p>
            <p className="page-hero__brand-line">
              Pakistan&apos;s Biggest Print On Demand &amp; Dropshipping Company
            </p>
            <h1>Sell decorated apparel with a clearer production brief</h1>
            <p className="lead">
              Reseller and seller-oriented apparel printing for Pakistan programmes — enquiry-led quotes for garments, decoration and reorders. Not a live catalogue, marketplace sync or public price card.
            </p>
            <div
              className="action-group cta-row"
              role="group"
              aria-label="Primary contact actions"
            >
              <Link
                className="btn btn--primary"
                href="/enquire?page=PE-PF-06-071&qty=not-sure&qtyMode=unknown&type=product-enquiry"
              >
                Get a Quote
              </Link>
              <a
                className="btn btn--accent"
                href={buildWhatsAppUrl({
                  customText:
                    "Hello Prints Empire — I would like to enquire about reseller apparel printing (PE-PF-06-071).",
                })}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="pe-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3a9 9 0 0 0-7.8 13.4L3 21l4.8-1.3A9 9 0 1 0 12 3zm0 2a7 7 0 0 1 5.9 10.7l.3.5-.4 1.5-1.5.4-.5.3A7 7 0 1 1 12 5zm-2.4 3.2c.2 0 .4 0 .6.4l.9 2.1c.1.2 0 .4-.1.6l-.4.5c-.1.1-.1.3 0 .5.4.7 1.2 1.5 1.9 1.9.2.1.4.1.5 0l.5-.4c.2-.1.4-.2.6-.1l2.1.9c.2.1.4.3.4.6 0 .3-.1.9-.4 1.3-.3.4-.8.6-1.3.6h-.2c-1.2-.1-2.4-.6-3.5-1.4-1.1-.8-2-1.9-2.6-3.1-.6-1.2-.8-2.4-.7-3.5 0-.5.2-1 .6-1.3.3-.3.8-.5 1.1-.5z" />
                </svg>
                WhatsApp
              </a>
            </div>
          </div>

          <div className="page-hero__visual page-hero__visual--film motion-enter motion-enter--delay">
            <div className="hero-film-wrap">
              <div className="hero-film">
                <video
                  className="hero-film__media"
                  poster="/media/apparel/prints-empire-apparel-hero-poster.jpg"
                  width={1200}
                  height={900}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label="Prints Empire apparel film"
                  src="/media/apparel/prints-empire-apparel-hero-1200x900.mp4"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Section 1: Reseller checks (Muted band) */}
        <section
          className="section section--band-muted reseller-checks"
          aria-labelledby="reseller-checks-heading"
        >
          <div className="section-heading">
            <p className="section-eyebrow">Reseller path</p>
            <h2 id="reseller-checks-heading">What you can count on here</h2>
            <p className="muted">
              Clear seller positioning. The calculator below uses the production figures listed there as a planning sketch — it is not a binding price card, and this page does not claim marketplace sync.
            </p>
          </div>
          <ul className="reseller-checks__list list-plain">
            <li className="reseller-checks__item">
              <svg className="pe-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 6h11M9 12h11M9 18h11" />
                <path d="m4 6 1.5 1.5L8 5M4 12l1.5 1.5L8 11M4 18l1.5 1.5L8 17" />
              </svg>
              <span>Enquiry-led quotations — no live stock dashboard claimed</span>
            </li>
            <li className="reseller-checks__item">
              <svg className="pe-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 6h11M9 12h11M9 18h11" />
                <path d="m4 6 1.5 1.5L8 5M4 12l1.5 1.5L8 11M4 18l1.5 1.5L8 17" />
              </svg>
              <span>Garment guides for sellers — not a confirmed SKU catalogue</span>
            </li>
            <li className="reseller-checks__item">
              <svg className="pe-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 6h11M9 12h11M9 18h11" />
                <path d="m4 6 1.5 1.5L8 5M4 12l1.5 1.5L8 11M4 18l1.5 1.5L8 17" />
              </svg>
              <span>Pakistan-focused production discussion via phone, WhatsApp or form</span>
            </li>
          </ul>
          <div className="action-group cta-row" role="group" aria-label="Reseller start actions">
            <Link
              className="btn btn--primary"
              href="/enquire?page=PE-PF-06-071&qty=not-sure&qtyMode=unknown&type=product-enquiry"
            >
              Get a Quote
            </Link>
            <a
              className="btn btn--accent"
              href={buildWhatsAppUrl({
                customText:
                  "Hello Prints Empire — I would like to discuss reseller apparel printing.",
              })}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </section>

        {/* Section 2: Order process (White band) */}
        <div className="section section--band-white">
          <section className="section order-process" aria-labelledby="process-heading" id="process">
            <div className="section-heading">
              <p className="section-eyebrow">Process</p>
              <h2 id="process-heading">How a reseller brief works</h2>
            </div>
            <ol className="order-process__list">
              {steps.map((step, idx) => (
                <li key={step.num} className="order-process__step reveal is-in">
                  <div className="order-process__icon" aria-hidden="true">
                    <span className="order-process__num">{step.num}</span>
                    {step.icon}
                  </div>
                  <div className="order-process__body">
                    <h3 className="h4">{step.title}</h3>
                    <p className="reading">{step.body}</p>
                    <button
                      type="button"
                      className="order-process__more"
                      aria-expanded={Boolean(guidanceOpen[idx])}
                      onClick={() =>
                        setGuidanceOpen((prev) => ({ ...prev, [idx]: !prev[idx] }))
                      }
                    >
                      {guidanceOpen[idx] ? "Hide guidance" : "More guidance"}
                    </button>
                    {guidanceOpen[idx] && (
                      <div className="order-process__guidance">{step.guidance}</div>
                    )}
                  </div>
                </li>
              ))}
            </ol>
            <p className="order-process__cta">
              <Link
                className="btn btn--primary"
                href="/enquire?page=PE-PF-06-071&qty=not-sure&qtyMode=unknown&type=product-enquiry"
              >
                Continue to a quotation
                <svg className="pe-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 6 6 6-6 6" />
                </svg>
              </Link>
            </p>
          </section>
        </div>

        {/* Section 3: Full-bleed Navy Earnings Calculator */}
        <section
          className="earn-calc"
          aria-labelledby="earnings-calc-heading"
          id="earnings-calculator"
        >
          <h2 id="earnings-calc-heading" className="earn-calc__title">
            See how much you can make
          </h2>
          <div className="earn-calc__card">
            <div className="earn-calc__visual">
              <figure className="media-frame earn-calc__photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={activeProd.img}
                  alt={`Illustrative ${activeProd.name} on a clean studio background`}
                  width={1152}
                  height={864}
                />
              </figure>
            </div>

            <div className="earn-calc__panel">
              <div className="earn-calc__panel-head">
                <h3 className="earn-calc__choose">Choose a product</h3>
                <p className="earn-calc__cost">
                  Production cost*: PKR {activeProd.cost.toLocaleString()}
                </p>
              </div>

              <div className="earn-calc__picker">
                <button
                  type="button"
                  className="earn-calc__arrow"
                  aria-label="Scroll products back"
                  onClick={() => scrollChips(-1)}
                >
                  <svg className="pe-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m15 6-6 6 6 6" />
                  </svg>
                </button>
                <div
                  ref={chipsRef}
                  className="earn-calc__chips"
                  role="radiogroup"
                  aria-label="Calculator products"
                >
                  {EARN_PRODUCTS.map((p, idx) => (
                    <button
                      key={p.name}
                      type="button"
                      role="radio"
                      aria-checked={selectedIdx === idx}
                      onClick={() => selectProduct(idx)}
                      className={`earn-calc__chip ${selectedIdx === idx ? "is-selected" : ""}`}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="earn-calc__arrow"
                  aria-label="Scroll products forward"
                  onClick={() => scrollChips(1)}
                >
                  <svg className="pe-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m9 6 6 6-6 6" />
                  </svg>
                </button>
              </div>

              <h3 className="earn-calc__qty-title">Quantity and price</h3>

              <label className="earn-calc__field">
                <span>Sell it for</span>
                <input
                  type="range"
                  min={activeProd.min}
                  max={activeProd.max}
                  step={50}
                  value={sellPrice}
                  onChange={(e) => setSellPrice(Number(e.target.value))}
                  aria-label="Sell price slider"
                />
                <span className="earn-calc__money">
                  <span className="earn-calc__currency" aria-hidden="true">
                    PKR
                  </span>
                  <input
                    type="number"
                    inputMode="numeric"
                    min={activeProd.min}
                    max={activeProd.max}
                    step={50}
                    value={sellPrice}
                    onChange={(e) =>
                      setSellPrice(Math.max(0, Number(e.target.value) || 0))
                    }
                    aria-label="Selling price in PKR"
                  />
                </span>
              </label>

              <label className="earn-calc__field">
                <span>Daily sales</span>
                <input
                  type="range"
                  min={1}
                  max={30}
                  step={1}
                  value={dailySales}
                  onChange={(e) => setDailySales(Number(e.target.value))}
                  aria-label="Daily sales slider"
                />
                <span className="earn-calc__value">
                  <input
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={300}
                    step={1}
                    value={dailySales}
                    onChange={(e) =>
                      setDailySales(Math.max(1, Number(e.target.value) || 1))
                    }
                    aria-label="Daily sales"
                  />
                </span>
              </label>

              <div className="earn-calc__result" aria-live="polite">
                <p className="earn-calc__result-label">Your monthly earnings</p>
                <p className="earn-calc__result-figure">
                  PKR {monthlyEarnings.toLocaleString()}
                </p>
                <Link
                  className="earn-calc__cta"
                  href={`/request-a-quote?product=${encodeURIComponent(activeProd.name)}&notes=${encodeURIComponent(`Reseller plan: ${dailySales}/day at PKR ${sellPrice}`)}`}
                >
                  Get a Quote
                </Link>
              </div>
            </div>
          </div>

          <p className="earn-calc__note">
            *Production cost is the planning figure for one item in this calculator. Printing cost is not included. It does not include shipping, taxes, or other selling expenses. Monthly earnings use 31 days at the selling price and daily sales you set. A written quotation confirms the order.
          </p>
        </section>

        {/* Section 4: Garments sellers usually start with */}
        <div className="section section--band-warm">
          <section
            className="section garment-categories"
            aria-labelledby="garment-cat-heading"
            id="garments"
          >
            <div className="section-heading">
              <p className="section-eyebrow">Apparel</p>
              <h2 id="garment-cat-heading">Garments sellers usually start with</h2>
              <p className="muted">
                Ordering guides for planning — blank stock is confirmed per written quote, not shown as live inventory.
              </p>
            </div>

            <ul className="garment-category-grid">
              {GARMENT_GUIDES.map((g) => (
                <li key={g.title} className="garment-card reveal is-in">
                  <div className="garment-card__media">
                    <figure className="cover-frame cover-frame--card">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={g.img} alt={g.alt} loading="lazy" />
                    </figure>
                  </div>
                  <h3 className="garment-card__title">{g.title}</h3>
                  <p className="garment-card__body muted">{g.desc}</p>
                  <ul className="garment-card__chips" aria-label="Listed specifications">
                    {g.chips.map((c) => (
                      <li key={c} className="garment-card__chip">
                        {c}
                      </li>
                    ))}
                  </ul>
                  <div className="garment-card__actions">
                    <Link className="btn btn--primary" href={g.href}>
                      View product
                    </Link>
                    <button
                      type="button"
                      className="garment-card__quick"
                      onClick={() => openQuickView(g.slug, g.title)}
                    >
                      Quick view
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <p className="section-more">
              <Link className="btn btn--secondary" href="/products-and-services">
                View all garments
              </Link>
            </p>
          </section>
        </div>

        {/* Section 5: Client logos marquee */}
        <ClientLogosStrip />

        {/* Section 6: Google Reviews */}
        <ReviewsSection />

        {/* Section 7: Connect through verified channels */}
        <section
          className="section section--band-white reseller-connect"
          aria-labelledby="reseller-connect-heading"
        >
          <div className="section-heading">
            <p className="section-eyebrow">Reach us</p>
            <h2 id="reseller-connect-heading">Connect through verified channels</h2>
            <p className="muted">
              Shopify, Etsy, TikTok Shop and similar storefront integrations are not listed as confirmed live capabilities here. Start with the contact paths below — order handoff details can be discussed in writing if needed.
            </p>
          </div>
          <ul className="reseller-connect__grid list-plain">
            <li>
              <a
                className="reseller-connect__card"
                href={`tel:${PHONE_DISPLAY.replace(/\s+/g, "")}`}
              >
                <svg className="pe-icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6.5 4h3l1.5 4-2 1.5a12 12 0 0 0 5.5 5.5L16 13l4 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4.5 6.2 2 2 0 0 1 6.5 4z" />
                </svg>
                <span className="h4">Phone</span>
                <span className="muted">{PHONE_DISPLAY}</span>
              </a>
            </li>
            <li>
              <a
                className="reseller-connect__card"
                href={buildWhatsAppUrl({
                  customText:
                    "Hello Prints Empire — I would like to connect regarding reseller printing.",
                })}
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="pe-icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 3a9 9 0 0 0-7.8 13.4L3 21l4.8-1.3A9 9 0 1 0 12 3zm0 2a7 7 0 0 1 5.9 10.7l.3.5-.4 1.5-1.5.4-.5.3A7 7 0 1 1 12 5zm-2.4 3.2c.2 0 .4 0 .6.4l.9 2.1c.1.2 0 .4-.1.6l-.4.5c-.1.1-.1.3 0 .5.4.7 1.2 1.5 1.9 1.9.2.1.4.1.5 0l.5-.4c.2-.1.4-.2.6-.1l2.1.9c.2.1.4.3.4.6 0 .3-.1.9-.4 1.3-.3.4-.8.6-1.3.6h-.2c-1.2-.1-2.4-.6-3.5-1.4-1.1-.8-2-1.9-2.6-3.1-.6-1.2-.8-2.4-.7-3.5 0-.5.2-1 .6-1.3.3-.3.8-.5 1.1-.5z" />
                </svg>
                <span className="h4">WhatsApp</span>
                <span className="muted">Message the enquiry number</span>
              </a>
            </li>
            <li>
              <a
                className="reseller-connect__card"
                href={`mailto:${EMAIL_ADDRESS}`}
              >
                <svg className="pe-icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
                <span className="h4">Email</span>
                <span className="muted">{EMAIL_ADDRESS}</span>
              </a>
            </li>
            <li>
              <Link
                className="reseller-connect__card"
                href="/enquire?page=PE-PF-06-071&qty=not-sure&qtyMode=unknown&type=product-enquiry"
              >
                <svg className="pe-icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 17h4l2-5V7H5v5h4z" />
                  <path d="M15 17h4l2-5V7h-8v5h4z" />
                </svg>
                <span className="h4">Enquiry form</span>
                <span className="muted">Carry page context into Get a Quote</span>
              </Link>
            </li>
          </ul>
        </section>

        {/* Section 8: Coverage Navy Band */}
        <section
          className="section section--band-navy reseller-coverage"
          aria-labelledby="reseller-coverage-heading"
        >
          <div className="section-heading section-heading--on-navy">
            <p className="section-eyebrow">Coverage</p>
            <h2 id="reseller-coverage-heading">Pakistan-focused programmes</h2>
            <p className="muted">
              Delivery city belongs in your brief. We do not publish invented country counts, facility totals or lifetime order metrics on this page.
            </p>
          </div>
          <ul className="reseller-coverage__points list-plain">
            <li>
              <strong>City in the brief</strong>
              <span>Name delivery location so the quote can address logistics assumptions.</span>
            </li>
            <li>
              <strong>Quote-gated stock</strong>
              <span>Confirmed public SKU count remains 0 — guides are not a warehouse catalogue.</span>
            </li>
            <li>
              <strong>Reorder notes</strong>
              <span>Ask us to keep a reorder note after a confirmed programme; restate artwork version each time.</span>
            </li>
          </ul>
        </section>

        {/* Section 9: Tools & guides */}
        <div className="section section--band-muted">
          <section className="section resource-grid-section" aria-labelledby="tools-heading">
            <div className="section-heading">
              <p className="section-eyebrow">Resources</p>
              <h2 id="tools-heading">Tools and guides for sellers</h2>
              <p className="muted">
                Practical pages already on this site — checklists and educational cost notes, not marketplace dashboards.
              </p>
            </div>
            <ul className="resource-grid">
              {[
                {
                  title: "Quote preparation checklist",
                  body: "Gather garment, quantity, city and artwork status before you enquire.",
                  href: "/tools/quote-preparation-checklist",
                },
                {
                  title: "Artwork preflight checklist",
                  body: "Check files before attaching them to a reseller brief.",
                  href: "/tools/artwork-preflight-checklist",
                },
                {
                  title: "DPI and print-size calculator",
                  body: "Plan artwork resolution at final print size.",
                  href: "/tools/dpi-print-size-calculator",
                },
                {
                  title: "Cost factors before you quote",
                  body: "Educational cost drivers — not a public price list.",
                  href: "/pricing/t-shirt-printing-cost-pakistan",
                },
                {
                  title: "Reseller printing overview",
                  body: "Trade decoration planning notes for repeatable briefs.",
                  href: "/brands/reseller-printing-overview",
                },
                {
                  title: "Clothing brand partner path",
                  body: "Brand-led programmes when your label needs a longer brief.",
                  href: "/brands/clothing-brand-printing",
                },
              ].map((tool) => (
                <li key={tool.title} className="tool-card">
                  <div className="tool-card__icon" aria-hidden="true">
                    <svg className="pe-icon" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 6h11M9 12h11M9 18h11" />
                      <path d="m4 6 1.5 1.5L8 5M4 12l1.5 1.5L8 11M4 18l1.5 1.5L8 17" />
                    </svg>
                  </div>
                  <h3 className="tool-card__title">{tool.title}</h3>
                  <p className="tool-card__body muted">{tool.body}</p>
                  <Link className="tool-card__link" href={tool.href}>
                    Open tool
                    <svg className="pe-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="m9 6 6 6-6 6" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Section 10: Need help choosing a starting garment? */}
        <section
          className="contact-section contact-section--compact"
          aria-labelledby="garment-help-heading"
          id="reseller-garment-help"
        >
          <div className="contact-section__layout">
            <div className="contact-section__media">
              <figure className="media-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/media/apparel/derivatives/apparel-detail-fabric-w480.webp"
                  alt="Illustrative close-up of garment fabric and a soft left-chest print area"
                  width={1152}
                  height={864}
                  loading="lazy"
                />
                <figcaption className="caption">
                  Illustrative detail — not a tested fabric or print result.
                </figcaption>
              </figure>
            </div>
            <div className="contact-section__copy">
              <h2 id="garment-help-heading">Need help choosing a starting garment?</h2>
              <p className="muted">
                If you know you want to resell decorated apparel but are unsure which blank path fits, start a short chat — preferences can carry into your enquiry.
              </p>
              <div className="action-group contact-section__actions" role="group" aria-label="Contact actions">
                <a
                  className="btn btn--accent"
                  href={buildWhatsAppUrl({
                    customText:
                      "Hello Prints Empire — I would like to enquire. Type: product-enquiry Page: PE-PF-06-071",
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
                <button
                  type="button"
                  className="btn btn--primary"
                  onClick={() => setHelpOpen((prev) => !prev)}
                >
                  Help me choose
                </button>
              </div>
              {helpOpen && (
                <div className="mt-4 rounded-xl border border-[#dce2e8] bg-[#f7f4ef] p-4 text-sm text-[#14243a]">
                  <strong>Quick starting advice:</strong> Most Pakistani POD sellers start with{" "}
                  <Link href="/apparel/round-neck-t-shirts" className="underline font-bold">
                    Round Neck T-Shirts
                  </Link>{" "}
                  for summer drops and{" "}
                  <Link href="/apparel/heavyweight-hoodies" className="underline font-bold">
                    Pullover Hoodies
                  </Link>{" "}
                  for winter campaigns. Use{" "}
                  <Link href="/request-a-quote" className="underline font-bold">
                    Get a Quote
                  </Link>{" "}
                  to confirm GSM options.
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Section 11: Planning notes */}
        <section
          className="section section--band-white reseller-editorial"
          aria-labelledby="reseller-editorial-heading"
        >
          <div className="section-heading">
            <p className="section-eyebrow">More detail</p>
            <h2 id="reseller-editorial-heading">Planning notes for reseller briefs</h2>
          </div>
          <div className="content-blocks">
            <section id="intro" className="content-block content-block--prose">
              <h2>Built for sellers who need production partners</h2>
              <div className="safe-markdown">
                <p className="reading">
                  Prints Empire helps clothing resellers, boutique sellers and emerging labels plan decorated apparel programmes through written quotations.
                </p>
                <p className="reading">
                  This page explains how to brief garments, artwork and quantities — without inventing live stock, storefront sync or guaranteed margins.
                </p>
                <p className="reading">
                  Educational guidance for planning — not a Prints Empire stock specification, lab certificate, or binding price.
                </p>
              </div>
            </section>

            <section id="honest-limits" className="content-block content-block--callout">
              <h2>What this page does not claim</h2>
              <aside className="callout" aria-label="What this page does not claim">
                <div className="safe-markdown">
                  <p className="reading">
                    <strong>Honest limits:</strong> The earnings calculator on this page is a planning sketch using the production figures listed there — not a binding price card. No invented “millions of sellers” metrics. No assumed Shopify, Etsy or TikTok integrations. No confirmed SKU catalogue (<code>confirmedSkuCount</code> is <strong>0</strong>). Commercial confirmation arrives only in a written quotation.
                  </p>
                </div>
              </aside>
            </section>

            <section id="next" className="content-block content-block--prose">
              <h2>Next step for reseller programmes</h2>
              <div className="safe-markdown">
                <p className="reading">
                  When you are ready, continue to the enquiry form with garment category, approximate quantity, delivery city and artwork status.
                </p>
                <p className="reading">
                  Keep page context <code>PE-PF-06-071</code> in the enquiry so the team can see you used the Reseller landing page.
                </p>
              </div>
            </section>
          </div>
        </section>

        {/* Section 12: FAQs */}
        <FaqSection faqs={RESELLER_FAQS} />

        {/* Section 13: Related resources */}
        <section className="related-resources" aria-labelledby="related-heading">
          <h2 id="related-heading">Related resources</h2>
          <ul className="related-grid">
            {[
              {
                title: "Reseller printing overview — trade decoration enquiry",
                href: "/brands/reseller-printing-overview",
              },
              {
                title: "Printing partner for clothing brands — drop-ready decoration planning",
                summary:
                  "Not a substitute for neighbouring topic “Streetwear brand printing considerations”. Request a written quotation with garment",
                href: "/brands/clothing-brand-printing",
              },
              {
                title: "Print-on-demand explained for Pakistan sellers — scope and responsibilities",
                href: "/brands/pod-explained-pakistan",
              },
              {
                title: "Round Neck Half Sleeve T-Shirts",
                summary: "Adult round neck half sleeve t-shirts",
                href: "/apparel/round-neck-t-shirts",
              },
              {
                title: "Custom pullover hoodies — ordering guide",
                href: "/apparel/heavyweight-hoodies",
              },
              {
                title: "Custom t-shirt printing for brands, teams and events",
                summary:
                  "Plan a custom t-shirt order around garment choice, artwork, placement and quantity — then request a written quotation.",
                href: "/services/custom-t-shirt-printing",
              },
            ].map((item) => (
              <li key={item.title} className="related-card">
                <Link href={item.href} className="related-card__link">
                  <span className="related-card__title">{item.title}</span>
                  {item.summary && (
                    <span className="related-card__summary">{item.summary}</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Section 14: Ready to brief a reseller programme? */}
        <StudioContactCard />
      </div>

      {/* Quick View Modal */}
      {quickViewItem && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${quickViewItem.name} quick view`}
          onClick={() => setQuickViewItem(null)}
        >
          <div className="quick-view-modal" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="section-eyebrow">{quickViewItem.category}</p>
                <h2 className="m-0 text-2xl">{quickViewItem.name}</h2>
              </div>
              <button
                type="button"
                onClick={() => setQuickViewItem(null)}
                className="btn btn--ghost btn--sm"
              >
                Close ✕
              </button>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-[#f7f4ef] p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={quickViewItem.image}
                  alt={quickViewItem.name}
                  className="h-56 w-full object-contain"
                />
              </div>
              <div className="flex flex-col justify-between gap-3">
                <p className="text-sm text-[#526171]">{quickViewItem.shortDesc}</p>
                <dl className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <dt className="font-bold text-[#526171]">Spec</dt>
                    <dd className="m-0 font-semibold text-[#14243a]">
                      {quickViewItem.fabricWeight}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-bold text-[#526171]">Min Order</dt>
                    <dd className="m-0 font-semibold text-[#14243a]">
                      {quickViewItem.minOrder}
                    </dd>
                  </div>
                </dl>
                <div className="flex flex-wrap gap-2">
                  <Link href={quickViewItem.href} className="btn btn--primary btn--sm">
                    View full product
                  </Link>
                  <Link
                    href={`/request-a-quote?product=${encodeURIComponent(quickViewItem.name)}`}
                    className="btn btn--outline btn--sm"
                  >
                    Get a Quote
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
