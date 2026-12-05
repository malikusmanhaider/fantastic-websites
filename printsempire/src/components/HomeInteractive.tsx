"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  CATALOG,
  EMAIL_ADDRESS,
  PAKISTAN_CITIES,
  PHONE_DISPLAY,
  buildWhatsAppUrl,
  type CatalogItem,
} from "@/data/printsempire";
import {
  ClientLogosStrip,
  FaqSection,
  ReviewsSection,
  StudioContactCard,
} from "@/components/SharedSections";

type AudienceKey = "brands" | "business" | "teams" | "resellers" | "personal";
type MethodKey = "dtf" | "screen" | "embroidery" | "sublimation";
type GarmentKind = "T-shirt" | "Hoodie" | "Polo";
type PlacementZone = "Front chest" | "Front centre" | "Back" | "Sleeve";

const AUDIENCES: {
  key: AudienceKey;
  label: string;
  title: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  alt: string;
}[] = [
  {
    key: "brands",
    label: "Clothing brands",
    title: "Built for labels and drops",
    body: "Consistent blanks, sizing curves and print placements for clothing brands launching drops or restocking core lines across Pakistan.",
    ctaLabel: "Clothing brand printing",
    ctaHref: "/brands/clothing-brand-printing",
    image: "/media/product-covers/round-neck-half-sleeve/cover-be65bd84d58b.webp",
    alt: "Round Neck Half Sleeve T-Shirts",
  },
  {
    key: "business",
    label: "Businesses and uniforms",
    title: "Uniforms and staff wear",
    body: "Branded polo shirts, office hoodies and event crew tees with embroidered or DTF logos and written quotations for procurement.",
    ctaLabel: "Explore polo shirts",
    ctaHref: "/apparel/polo-shirts",
    image: "/media/product-covers/polo-shirt/cover-40f17060a478.webp",
    alt: "Polo Shirts",
  },
  {
    key: "teams",
    label: "Teams and events",
    title: "Universities, clubs & events",
    body: "Batch hoodies, society tees and event shirts with coordinated colours, sizes and optional names or numbers.",
    ctaLabel: "View heavyweight hoodies",
    ctaHref: "/apparel/heavyweight-hoodies",
    image: "/media/product-covers/heavyweight-hoodie/cover-702ec4798ec7.webp",
    alt: "Heavyweight Hoodies",
  },
  {
    key: "resellers",
    label: "Resellers",
    title: "Print-on-demand & reselling",
    body: "Partner with Prints Empire for blank sourcing, print fulfilment and nationwide dispatch for your own storefront.",
    ctaLabel: "Reseller programme",
    ctaHref: "/reseller",
    image: "/media/product-covers/lightweight-hoodie/cover-e156b756ad42.webp",
    alt: "Lightweight Hoodies",
  },
  {
    key: "personal",
    label: "Personal orders & gifts",
    title: "Made for you",
    body: "Custom clothing, personalized gifts and printed products for yourself, family or friends. Tell us what you have in mind.",
    ctaLabel: "Explore products",
    ctaHref: "/products-and-services",
    image: "/media/product-covers/custom-mug/cover-06fed382bfe1.webp",
    alt: "Custom Mugs",
  },
];

const METHODS: {
  key: MethodKey;
  label: string;
  title: string;
  body: string;
  href: string;
  ctaLabel: string;
  image: string;
  alt: string;
}[] = [
  {
    key: "dtf",
    label: "DTF printing",
    title: "DTF printing",
    body: "Discussed for full-colour and detailed artwork on suitable garments. Confirmed fit for your brief appears only in the written quote.",
    href: "/services/dtf-printing",
    ctaLabel: "View DTF printing",
    image: "/media/product-covers/dtf-printing/cover-86eecacf46ca.webp",
    alt: "DTF Printing",
  },
  {
    key: "screen",
    label: "Screen printing",
    title: "Screen printing",
    body: "Discussed for solid spot-colour artwork and larger batch quantities. Screen setup and colour counts are confirmed in the written quote.",
    href: "/services/screen-printing",
    ctaLabel: "View screen printing",
    image: "/media/product-covers/round-neck-half-sleeve/cover-be65bd84d58b.webp",
    alt: "Screen Printing",
  },
  {
    key: "embroidery",
    label: "Embroidery",
    title: "Embroidery",
    body: "Discussed for left-chest logos, text and executive uniforms on piqué polos and heavyweight fleece. Stitch area is confirmed in the quote.",
    href: "/services/embroidery",
    ctaLabel: "View embroidery",
    image: "/media/product-covers/polo-shirt/cover-40f17060a478.webp",
    alt: "Embroidery",
  },
  {
    key: "sublimation",
    label: "Sublimation printing",
    title: "Sublimation printing",
    body: "Suits compatible polyester fabric or coated blanks for full-colour prints. Fabric suitability is confirmed in the written quotation.",
    href: "/services/sublimation-printing",
    ctaLabel: "View sublimation printing",
    image: "/media/product-covers/sweatshirt/cover-ca0ef6af83a0.webp",
    alt: "Sublimation Printing",
  },
];

const BRIEF_GARMENTS: { label: GarmentKind; image: string; alt: string }[] = [
  {
    label: "T-shirt",
    image: "/media/product-covers/round-neck-half-sleeve/cover-be65bd84d58b.webp",
    alt: "Round Neck Half Sleeve T-Shirts",
  },
  {
    label: "Hoodie",
    image: "/media/product-covers/heavyweight-hoodie/cover-702ec4798ec7.webp",
    alt: "Heavyweight Hoodies",
  },
  {
    label: "Polo",
    image: "/media/product-covers/polo-shirt/cover-40f17060a478.webp",
    alt: "Polo Shirts",
  },
];

const QUANTITY_OPTIONS = ["Not sure", "1–24", "25–99", "100+", "Exact quantity"] as const;

const METHOD_CHIPS = [
  "DTF printing",
  "Screen printing",
  "Embroidery",
  "Sublimation printing",
  "Not sure — ask the team",
] as const;

const PLACEMENT_ZONES: PlacementZone[] = ["Front chest", "Front centre", "Back", "Sleeve"];

export function HomeInteractive() {
  const featuredProducts = useMemo(() => {
    const slugs = [
      "round-neck-t-shirts",
      "polo-shirts",
      "heavyweight-hoodies",
      "lightweight-hoodies",
      "crewneck-sweatshirts",
      "kids-polos",
    ];
    const matched = slugs
      .map((s) => CATALOG.find((item) => item.slug === s))
      .filter((x): x is CatalogItem => Boolean(x));
    return matched.length === 6 ? matched : CATALOG.filter((i) => i.kind === "product").slice(0, 6);
  }, []);

  const [audienceKey, setAudienceKey] = useState<AudienceKey>("personal");
  const [methodKey, setMethodKey] = useState<MethodKey>("dtf");

  // Build your order state
  const [garment, setGarment] = useState<GarmentKind>("Hoodie");
  const [qtyOption, setQtyOption] = useState<string>("Not sure");
  const [exactQty, setExactQty] = useState<string>("30");
  const [city, setCity] = useState<string>("");
  const [cityFocused, setCityFocused] = useState(false);
  const [briefMethod, setBriefMethod] = useState<string>("");

  // Placement planner state
  const [viewSide, setViewSide] = useState<"Front" | "Back">("Front");
  const [placements, setPlacements] = useState<PlacementZone[]>([]);

  // Modals & helper
  const [quickViewProduct, setQuickViewProduct] = useState<CatalogItem | null>(null);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [showStartGuide, setShowStartGuide] = useState(false);
  const [quoteName, setQuoteName] = useState("");
  const [quotePhone, setQuotePhone] = useState("");
  const [quoteSent, setQuoteSent] = useState(false);

  const activeAudience = AUDIENCES.find((a) => a.key === audienceKey) ?? AUDIENCES[4];
  const activeMethod = METHODS.find((m) => m.key === methodKey) ?? METHODS[0];
  const selectedGarmentObj =
    BRIEF_GARMENTS.find((g) => g.label === garment) ?? BRIEF_GARMENTS[1];

  const citySuggestions = useMemo(() => {
    const q = city.trim().toLowerCase();
    if (!q) return PAKISTAN_CITIES.slice(0, 6);
    return PAKISTAN_CITIES.filter((c) => c.toLowerCase().includes(q)).slice(0, 6);
  }, [city]);

  const effectiveQty =
    qtyOption === "Exact quantity" ? `${exactQty || "1"} pcs` : qtyOption === "Not sure" ? "Not sure yet" : qtyOption;

  const togglePlacement = (zone: PlacementZone) => {
    setPlacements((prev) =>
      prev.includes(zone) ? prev.filter((z) => z !== zone) : [...prev, zone]
    );
    if (zone === "Back") {
      setViewSide("Back");
    } else {
      setViewSide("Front");
    }
  };

  const resetBrief = () => {
    setGarment("Hoodie");
    setQtyOption("Not sure");
    setCity("");
    setBriefMethod("");
    setPlacements([]);
    setViewSide("Front");
  };

  const enquiryQueryUrl = `/enquire?garment=${encodeURIComponent(
    garment.toLowerCase()
  )}&qty=${encodeURIComponent(effectiveQty)}&city=${encodeURIComponent(
    city || "Not selected"
  )}&method=${encodeURIComponent(briefMethod || "Not selected")}&placements=${encodeURIComponent(
    placements.join(", ") || "None"
  )}`;

  const briefWhatsAppText = `Hello Prints Empire — I would like a quote.\n• Garment: ${garment}\n• Quantity: ${effectiveQty}\n• City: ${
    city || "Not selected"
  }\n• Method: ${briefMethod || "Not selected"}\n• Placements: ${
    placements.length ? placements.join(", ") : "To be discussed"
  }`;

  return (
    <>
      <article className="page-template page-template--home home-studio">
        <div className="container page-template__inner">
          {/* Jump nav */}
          <nav className="page-jump" aria-label="On this homepage">
            <p className="page-jump__label caption">Jump to</p>
            <ul className="page-jump__list">
              <li>
                <a href="#garments">Garments</a>
              </li>
              <li>
                <a href="#audiences">Who we work with</a>
              </li>
              <li>
                <a href="#order-brief">Order</a>
              </li>
              <li>
                <a href="#methods">Methods</a>
              </li>
              <li>
                <a href="#process">Process</a>
              </li>
              <li>
                <a href="#reviews">Reviews</a>
              </li>
              <li>
                <a href="#faqs">FAQs</a>
              </li>
            </ul>
          </nav>

          {/* Hero */}
          <header className="page-hero page-hero--home page-hero--split">
            <div className="page-hero__copy">
              <p className="brand-signal">
                <span className="prints">PRINTS</span>{" "}
                <span className="empire">EMPIRE</span>
              </p>
              <p className="page-hero__brand-line">
                Pakistan&apos;s Biggest Print On Demand &amp; Dropshipping Company
              </p>
              <h1>Custom printed apparel for brands, teams and businesses in Pakistan</h1>
              <p className="lead">
                Prints Empire helps you plan decorated garments — from brand merch and staff wear to group and event orders — then respond with a written quotation once your brief is clear.
              </p>
              <div className="action-group cta-row" role="group" aria-label="Primary contact actions">
                <button
                  type="button"
                  onClick={() => setQuoteOpen(true)}
                  className="btn btn--primary"
                >
                  Get a Quote
                </button>
                <a
                  className="btn btn--accent"
                  href={buildWhatsAppUrl({
                    customText: "Hello Prints Empire — I would like to enquire about custom apparel.",
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="page-hero__visual page-hero__visual--film">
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
          </header>

          {/* Talk to us strip */}
          <section className="home-contact-strip" aria-labelledby="trust-intro-heading">
            <h2 id="trust-intro-heading" className="home-contact-strip__label">
              Talk to us
            </h2>
            <ul className="home-contact-strip__list">
              <li>
                <a href="tel:+923397002222">{PHONE_DISPLAY}</a>
              </li>
              <li>
                <a href={`mailto:${EMAIL_ADDRESS}`}>{EMAIL_ADDRESS}</a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl({
                    customText: "Hello Prints Empire — I would like to talk about custom apparel.",
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a href="#reviews">Customer reviews</a>
              </li>
            </ul>
          </section>

          {/* Clients Marquee */}
          <ClientLogosStrip />

          {/* Garments to decorate */}
          <div className="section section--band-white">
            <section
              className="section garment-categories"
              aria-labelledby="garment-cat-heading"
              id="garments"
            >
              <div className="section-heading">
                <p className="section-eyebrow">Apparel</p>
                <h2 id="garment-cat-heading">Garments to decorate</h2>
                <p className="muted">
                  Six garments from the current catalogue. Covers are illustrations or mockups, not photographs of finished orders.
                </p>
              </div>

              <ul className="garment-category-grid">
                {featuredProducts.map((product) => (
                  <li key={product.id} className="garment-card">
                    <div className="garment-card__media">
                      <figure className="cover-frame cover-frame--card">
                        <img
                          src={product.image}
                          width={746}
                          height={932}
                          alt={product.name}
                          decoding="async"
                        />
                      </figure>
                    </div>
                    <h3 className="garment-card__title">{product.name}</h3>
                    <p className="garment-card__body muted">{product.shortDesc}</p>
                    <ul className="garment-card__chips" aria-label="Listed specifications">
                      <li className="garment-card__chip">{product.fabricWeight}</li>
                      {product.sizes.length > 0 && (
                        <li className="garment-card__chip">
                          {product.sizes.length > 1
                            ? `${product.sizes[0]}–${product.sizes[product.sizes.length - 1]}`
                            : product.sizes[0]}
                        </li>
                      )}
                    </ul>
                    <div className="garment-card__actions">
                      <Link className="btn btn--primary" href={product.href}>
                        View product
                      </Link>
                      <button
                        type="button"
                        onClick={() => setQuickViewProduct(product)}
                        className="garment-card__quick"
                      >
                        Quick view
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <p className="section-more">
                <Link className="btn btn--secondary" href="/products-and-services">
                  View all products
                </Link>
              </p>
            </section>
          </div>

          {/* Audiences Studio Box */}
          <div className="section section--band-navy">
            <section
              className="section audience-selector audience-selector--studio"
              aria-labelledby="audiences-heading"
              id="audiences"
            >
              <div className="section-heading">
                <p className="section-eyebrow">Audiences</p>
                <h2 id="audiences-heading">Who we work with</h2>
                <p className="muted">
                  Ordering for yourself, your brand or your business? Find the right option below.
                </p>
              </div>

              <div className="audience-selector__layout">
                <div className="audience-selector__tabs" role="tablist" aria-label="Customer type">
                  {AUDIENCES.map((item) => {
                    const selected = audienceKey === item.key;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setAudienceKey(item.key)}
                        className={`audience-tab${selected ? " is-selected" : ""}`}
                      >
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="audience-selector__panel reading" role="tabpanel">
                  <figure className="audience-selector__figure">
                    <img
                      src={activeAudience.image}
                      alt={activeAudience.alt}
                      width={746}
                      height={932}
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                  <div>
                    <p>
                      <strong>{activeAudience.title}</strong>
                    </p>
                    <p>{activeAudience.body}</p>
                    <p className="audience-selector__cta">
                      <Link className="btn btn--primary" href={activeAudience.ctaHref}>
                        {activeAudience.ctaLabel} →
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Build Your Order + Print Placement */}
          <section className="section section--band-warm build-order-section" aria-label="Build your order">
            <form
              className="build-order quote-starter"
              id="order-brief"
              onSubmit={(e) => {
                e.preventDefault();
                setQuoteOpen(true);
              }}
            >
              <div className="build-order__intro">
                <p className="section-eyebrow">Order brief</p>
                <h2 id="build-order-heading">Build your order</h2>
                <p className="muted">Tell us what you need—we’ll help with the details.</p>
              </div>

              <div className="build-order__layout">
                <div className="build-order__steps">
                  {/* Step 1 */}
                  <fieldset className="build-order__step">
                    <legend>
                      <span className="build-order__step-num" aria-hidden="true">
                        1
                      </span>
                      Choose your garment
                    </legend>
                    <div className="build-order__garments" role="radiogroup" aria-label="Garment preference">
                      {BRIEF_GARMENTS.map((item) => {
                        const selected = garment === item.label;
                        return (
                          <button
                            key={item.label}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => setGarment(item.label)}
                            className={`build-order__garment${selected ? " is-selected" : ""}`}
                          >
                            <span className="build-order__garment-media" aria-hidden="true">
                              <img src={item.image} alt={item.alt} width={160} height={160} />
                              {selected && <span className="build-order__check">✓</span>}
                            </span>
                            <span className="build-order__garment-label">
                              {item.label}
                              {selected && <span className="build-order__selected">Selected</span>}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Step 2 */}
                  <fieldset className="build-order__step">
                    <legend>
                      <span className="build-order__step-num" aria-hidden="true">
                        2
                      </span>
                      Select your quantity
                    </legend>
                    <p className="caption">
                      Choose a range, an exact number, or say you are not sure yet.
                    </p>
                    <div className="chip-row" role="radiogroup" aria-label="Quantity preference">
                      {QUANTITY_OPTIONS.map((opt) => {
                        const selected = qtyOption === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => setQtyOption(opt)}
                            className={`chip${selected ? " is-selected" : ""}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {qtyOption === "Exact quantity" && (
                      <div className="build-order__exact">
                        <label htmlFor="exact-qty-input" className="caption">
                          Enter exact pieces
                        </label>
                        <input
                          id="exact-qty-input"
                          type="number"
                          min={1}
                          value={exactQty}
                          onChange={(e) => setExactQty(e.target.value)}
                        />
                      </div>
                    )}
                  </fieldset>

                  {/* Step 3 */}
                  <div className="build-order__step build-order__city">
                    <label htmlFor="quote-city" className="build-order__legend-like">
                      <span className="build-order__step-num" aria-hidden="true">
                        3
                      </span>
                      Delivery city
                    </label>
                    <p className="caption">
                      Type a city. Suggestions are examples, not a delivery area.
                    </p>
                    <input
                      id="quote-city"
                      type="text"
                      placeholder="City or town"
                      value={city}
                      onFocus={() => setCityFocused(true)}
                      onBlur={() => setTimeout(() => setCityFocused(false), 180)}
                      onChange={(e) => setCity(e.target.value)}
                    />
                    {cityFocused && citySuggestions.length > 0 && (
                      <ul className="city-suggest" role="listbox">
                        {citySuggestions.map((c) => (
                          <li key={c}>
                            <button
                              type="button"
                              onMouseDown={() => {
                                setCity(c);
                                setCityFocused(false);
                              }}
                            >
                              {c}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Step 4 */}
                  <fieldset className="build-order__step">
                    <legend>
                      <span className="build-order__step-num" aria-hidden="true">
                        4
                      </span>
                      Printing method
                    </legend>
                    <p className="caption">
                      A preference only. The quotation confirms whether it suits the garment.
                    </p>
                    <div className="chip-row" role="radiogroup" aria-label="Printing method">
                      {METHOD_CHIPS.map((m) => {
                        const selected = briefMethod === m;
                        return (
                          <button
                            key={m}
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            onClick={() => setBriefMethod(m)}
                            className={`chip${selected ? " is-selected" : ""}`}
                          >
                            {m}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                </div>

                {/* Sticky Brief Summary */}
                <aside className="build-order__summary" aria-live="polite">
                  <h3 className="build-order__summary-title">Your brief</h3>
                  <div className="build-order__summary-card">
                    <div className="build-order__summary-thumb" aria-hidden="true">
                      <img src={selectedGarmentObj.image} alt={selectedGarmentObj.alt} />
                    </div>
                    <dl className="build-order__summary-dl">
                      <div>
                        <dt>Garment</dt>
                        <dd>{garment}</dd>
                      </div>
                      <div>
                        <dt>Quantity</dt>
                        <dd>{effectiveQty}</dd>
                      </div>
                      <div>
                        <dt>City</dt>
                        <dd>{city.trim() || "Not selected"}</dd>
                      </div>
                      <div>
                        <dt>Method</dt>
                        <dd>{briefMethod || "Not selected"}</dd>
                      </div>
                    </dl>
                  </div>
                  <div className="action-group build-order__actions">
                    <button type="submit" className="btn btn--primary">
                      Continue to My Quote →
                    </button>
                  </div>
                  <button type="button" onClick={resetBrief} className="build-order__reset">
                    Reset
                  </button>
                  <a className="build-order__help-link" href="#help-me-choose">
                    Need help choosing?
                  </a>
                </aside>
              </div>

              <p className="build-order__note caption">
                This sends an enquiry. Pricing is confirmed in the quotation.
              </p>
            </form>

            {/* Print Placement Planner */}
            <section
              className="placement-planner placement-planner--joined"
              aria-labelledby="placement-planner-heading"
            >
              <div className="section-heading">
                <p className="section-eyebrow">Print placement</p>
                <h2 id="placement-planner-heading">Where should the print sit?</h2>
                <p className="muted">
                  Mark where the decoration should sit. Your choices stay with the quotation.
                </p>
              </div>

              <div className="placement-planner__layout">
                <div className="placement-planner__controls">
                  <div className="garment-controls" role="group" aria-label="Garment">
                    {(["T-shirt", "Hoodie", "Polo"] as GarmentKind[]).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setGarment(g)}
                        aria-pressed={garment === g}
                        className={`chip${garment === g ? " is-selected" : ""}`}
                      >
                        {g}
                      </button>
                    ))}
                  </div>

                  <div className="garment-controls" role="group" aria-label="View side">
                    {(["Front", "Back"] as const).map((side) => (
                      <button
                        key={side}
                        type="button"
                        onClick={() => setViewSide(side)}
                        aria-pressed={viewSide === side}
                        className={`chip${viewSide === side ? " is-selected" : ""}`}
                      >
                        {side}
                      </button>
                    ))}
                  </div>

                  <fieldset className="placement-selector">
                    <legend>Print placement preference</legend>
                    <p className="caption">
                      Select one or more. Planning only — not a print proof or size guarantee.
                    </p>
                    <div className="chip-row" role="group" aria-label="Print placements">
                      {PLACEMENT_ZONES.map((zone) => {
                        const selected = placements.includes(zone);
                        return (
                          <button
                            key={zone}
                            type="button"
                            onClick={() => togglePlacement(zone)}
                            aria-pressed={selected}
                            className={`chip${selected ? " is-selected" : ""}`}
                          >
                            {zone}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <p className="helper-text">
                    The quotation confirms decoration, quantity and timing.
                  </p>
                  <Link className="btn btn--primary" href={enquiryQueryUrl}>
                    Use these preferences in a quote
                  </Link>
                </div>

                <div className="placement-planner__stage">
                  <div className="garment-preview__stage">
                    <svg
                      viewBox="0 0 200 220"
                      className="garment-svg"
                      role="img"
                      aria-label={`${garment}, ${viewSide.toLowerCase()}`}
                    >
                      <title>{`${garment} (${viewSide.toLowerCase()})`}</title>
                      {garment === "Hoodie" ? (
                        <>
                          <path
                            className="garment-svg__body"
                            d="M70 40c0-12 10-22 30-22s30 10 30 22v8l28 18-16 18v98H58V84L42 66l28-18V40z"
                          />
                          <path
                            className="garment-svg__collar"
                            d="M78 48c8 14 16 18 22 18s14-4 22-18"
                          />
                        </>
                      ) : (
                        <>
                          <path
                            className="garment-svg__body"
                            d="M72 36c8 8 20 10 28 10s20-2 28-10l30 18-14 28-14-10v112H70V72L56 82 42 54l30-18z"
                          />
                          {garment === "Polo" && viewSide === "Front" && (
                            <path className="garment-svg__collar" d="M78 38l22 16 22-16M100 54v26" />
                          )}
                        </>
                      )}
                      {viewSide === "Front" ? (
                        <>
                          <path className="garment-svg__print" d="M90 96h20v28H90z" />
                          <rect
                            className="garment-svg__print garment-svg__print--soft"
                            x="74"
                            y="128"
                            width="52"
                            height="32"
                            rx="3"
                          />
                        </>
                      ) : (
                        <rect
                          className="garment-svg__print"
                          x="72"
                          y="74"
                          width="56"
                          height="70"
                          rx="4"
                        />
                      )}
                    </svg>

                    {viewSide === "Front" ? (
                      <>
                        <button
                          type="button"
                          onClick={() => togglePlacement("Front chest")}
                          className={`garment-hotspot${
                            placements.includes("Front chest") ? " is-selected" : ""
                          }`}
                          style={{ left: "50%", top: "38%" }}
                        >
                          <span className="garment-hotspot__dot" aria-hidden="true" />
                          <span className="garment-hotspot__label">Front chest</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => togglePlacement("Front centre")}
                          className={`garment-hotspot${
                            placements.includes("Front centre") ? " is-selected" : ""
                          }`}
                          style={{ left: "50%", top: "52%" }}
                        >
                          <span className="garment-hotspot__dot" aria-hidden="true" />
                          <span className="garment-hotspot__label">Front centre</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => togglePlacement("Sleeve")}
                          className={`garment-hotspot${
                            placements.includes("Sleeve") ? " is-selected" : ""
                          }`}
                          style={{ left: "22%", top: "36%" }}
                        >
                          <span className="garment-hotspot__dot" aria-hidden="true" />
                          <span className="garment-hotspot__label">Sleeve</span>
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => togglePlacement("Back")}
                        className={`garment-hotspot${
                          placements.includes("Back") ? " is-selected" : ""
                        }`}
                        style={{ left: "50%", top: "45%" }}
                      >
                        <span className="garment-hotspot__dot" aria-hidden="true" />
                        <span className="garment-hotspot__label">Back</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </section>

            <div id="help-me-choose" className="build-order-section__guide">
              <p className="order-guide-launch">
                <button
                  type="button"
                  onClick={() => setShowStartGuide((prev) => !prev)}
                  className="btn btn--ghost"
                >
                  Not sure where to start?
                </button>
              </p>
              {showStartGuide && (
                <div className="order-guide">
                  <p className="muted">
                    Start with <strong>T-shirt</strong> or <strong>Hoodie</strong>, choose{" "}
                    <strong>Not sure</strong> for quantity, and message us on WhatsApp — our team will guide you on fabric GSM and printing method.
                  </p>
                  <div className="action-group">
                    <a
                      href={buildWhatsAppUrl({ customText: briefWhatsAppText })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--accent"
                    >
                      Ask on WhatsApp
                    </a>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Printing Methods */}
          <div className="section section--band-white">
            <section
              className="section method-explorer"
              aria-labelledby="methods-heading"
              id="methods"
            >
              <div className="section-heading">
                <p className="section-eyebrow">Decoration</p>
                <h2 id="methods-heading">Printing methods</h2>
                <p className="muted">
                  Choose a method to discuss. Whether it fits your garment and artwork is confirmed in the quotation.
                </p>
              </div>

              <div className="method-explorer__tabs" role="tablist" aria-label="Decoration methods">
                {METHODS.map((m) => {
                  const selected = methodKey === m.key;
                  return (
                    <button
                      key={m.key}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setMethodKey(m.key)}
                      className={`method-tab${selected ? " is-selected" : ""}`}
                    >
                      <span>{m.label}</span>
                      {selected && <span className="method-tab__state">Selected</span>}
                    </button>
                  );
                })}
              </div>

              <div className="method-explorer__panel" role="tabpanel">
                <figure className="method-explorer__figure">
                  <img
                    src={activeMethod.image}
                    alt={activeMethod.alt}
                    width={746}
                    height={932}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
                <div className="method-explorer__copy reading">
                  <h3 className="h4">{activeMethod.title}</h3>
                  <p>{activeMethod.body}</p>
                  <p className="muted">
                    {briefMethod === activeMethod.label
                      ? `Added to your order brief (${activeMethod.label}).`
                      : "Not added yet."}
                  </p>
                  <div className="cta-row">
                    <Link className="btn btn--primary" href={activeMethod.href}>
                      {activeMethod.ctaLabel}
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setBriefMethod(activeMethod.label);
                        setQuoteOpen(true);
                      }}
                      className="btn btn--ghost"
                    >
                      Not sure — ask the team
                    </button>
                  </div>
                </div>
              </div>

              <details className="method-compare">
                <summary>Compare methods</summary>
                <div className="table-scroll" tabIndex={0} role="region">
                  <table className="data-table">
                    <caption>A starting comparison. Suitability is confirmed in your quotation.</caption>
                    <thead>
                      <tr>
                        <th scope="col">Factor</th>
                        <th scope="col">DTF</th>
                        <th scope="col">Screen printing</th>
                        <th scope="col">Embroidery</th>
                        <th scope="col">Sublimation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Typical artwork</th>
                        <td>Full-colour / photo-style</td>
                        <td>Solid spot colours</td>
                        <td>Logos and text</td>
                        <td>Full-colour on compatible polyester or coated blanks</td>
                      </tr>
                      <tr>
                        <th scope="row">Discuss when</th>
                        <td>Detailed colour art</td>
                        <td>Suitable colour count + volume</td>
                        <td>Logo and text programmes</td>
                        <td>Polyester fabric or a coated substrate</td>
                      </tr>
                      <tr>
                        <th scope="row">Confirm in quote</th>
                        <td>Garment + file fit</td>
                        <td>Colour count + placements</td>
                        <td>Stitch area + fabric</td>
                        <td>Fabric or coating, and garment colour</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </details>
            </section>
          </div>

          {/* Process */}
          <div className="section section--band-muted">
            <section className="section order-process" aria-labelledby="process-heading" id="process">
              <div className="section-heading">
                <p className="section-eyebrow">Process</p>
                <h2 id="process-heading">How ordering works</h2>
              </div>

              <ol className="order-process__list">
                <li className="order-process__step">
                  <div className="order-process__icon" aria-hidden="true">
                    <span className="order-process__num">1</span>
                  </div>
                  <div className="order-process__body">
                    <h3 className="h4">Share your requirements</h3>
                    <p className="reading">
                      Tell us the garment, approximate quantity, delivery city and how to reach you.
                    </p>
                  </div>
                </li>
                <li className="order-process__step">
                  <div className="order-process__icon" aria-hidden="true">
                    <span className="order-process__num">2</span>
                  </div>
                  <div className="order-process__body">
                    <h3 className="h4">Confirm garment and artwork details</h3>
                    <p className="reading">
                      We check sizes, placements and artwork before planning the job.
                    </p>
                  </div>
                </li>
                <li className="order-process__step">
                  <div className="order-process__icon" aria-hidden="true">
                    <span className="order-process__num">3</span>
                  </div>
                  <div className="order-process__body">
                    <h3 className="h4">Receive your quotation</h3>
                    <p className="reading">
                      This is an enquiry. Pricing and what is included are confirmed in the quotation.
                    </p>
                  </div>
                </li>
              </ol>

              <p className="order-process__cta">
                <Link className="btn btn--primary" href={enquiryQueryUrl}>
                  Continue to a quotation →
                </Link>
              </p>
            </section>
          </div>

          {/* Resources / Guides */}
          <div className="section section--band-white">
            <section className="section resource-grid-section" aria-labelledby="tools-heading">
              <div className="section-heading">
                <p className="section-eyebrow">Resources</p>
                <h2 id="tools-heading">Guides</h2>
                <p className="muted">Short tools for preparing an enquiry.</p>
              </div>

              <ul className="resource-grid">
                <li className="tool-card">
                  <h3 className="tool-card__title">Quote preparation checklist</h3>
                  <p className="tool-card__body muted">
                    Gather garment, quantity, city and artwork status before you enquire.
                  </p>
                  <Link className="tool-card__link" href="/tools/quote-prep-checklist-tool">
                    Open tool →
                  </Link>
                </li>
                <li className="tool-card">
                  <h3 className="tool-card__title">DPI and print-size calculator</h3>
                  <p className="tool-card__body muted">
                    Plan artwork resolution at final print size.
                  </p>
                  <Link className="tool-card__link" href="/tools/dpi-print-size-calculator">
                    Open tool →
                  </Link>
                </li>
                <li className="tool-card">
                  <h3 className="tool-card__title">Artwork preflight checklist</h3>
                  <p className="tool-card__body muted">
                    Check files before you attach them to an enquiry.
                  </p>
                  <Link className="tool-card__link" href="/tools/artwork-preflight-checklist">
                    Open tool →
                  </Link>
                </li>
              </ul>

              <p className="home-also">
                <Link href="/services/custom-t-shirt-printing">Custom t-shirt printing</Link>
                <Link href="/how-to-order">How to order</Link>
              </p>
            </section>
          </div>

          {/* Reviews */}
          <ReviewsSection />

          {/* FAQs */}
          <FaqSection onOpenQuote={() => setQuoteOpen(true)} />

          {/* Studio Contact Card */}
          <StudioContactCard onOpenQuote={() => setQuoteOpen(true)} />
        </div>
      </article>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <div
          className="garment-quickview"
          role="dialog"
          aria-modal="true"
          aria-label={quickViewProduct.name}
        >
          <button
            type="button"
            className="garment-quickview__backdrop"
            onClick={() => setQuickViewProduct(null)}
            aria-label="Close quick view"
          />
          <div className="garment-quickview__panel">
            <div className="garment-quickview__head">
              <h3>{quickViewProduct.name}</h3>
              <button
                type="button"
                onClick={() => setQuickViewProduct(null)}
                className="btn btn--ghost btn--sm"
                aria-label="Close"
              >
                ✕
              </button>
            </div>
            <figure className="cover-frame">
              <img src={quickViewProduct.image} alt={quickViewProduct.name} />
            </figure>
            <p className="muted">{quickViewProduct.shortDesc}</p>
            <p className="caption">
              {quickViewProduct.fabricWeight} · {quickViewProduct.composition}
            </p>
            <div className="action-group">
              <Link href={quickViewProduct.href} className="btn btn--primary">
                View product
              </Link>
              <a
                href={buildWhatsAppUrl({
                  customText: `Hello Prints Empire — I would like a quote for ${quickViewProduct.name}.`,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--accent"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Quote Modal */}
      {quoteOpen && (
        <div
          className="garment-quickview"
          role="dialog"
          aria-modal="true"
          aria-label="Get a Quote"
        >
          <button
            type="button"
            className="garment-quickview__backdrop"
            onClick={() => {
              setQuoteOpen(false);
              setQuoteSent(false);
            }}
            aria-label="Close quote modal"
          />
          <div className="garment-quickview__panel">
            <div className="garment-quickview__head">
              <div>
                <p className="section-eyebrow">Written quotation</p>
                <h3>Get a Quote</h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setQuoteOpen(false);
                  setQuoteSent(false);
                }}
                className="btn btn--ghost btn--sm"
              >
                ✕
              </button>
            </div>

            {quoteSent ? (
              <div>
                <p>
                  <strong>Brief ready!</strong> Open WhatsApp to send these exact details to our team.
                </p>
                <div className="action-group" style={{ marginTop: "1rem" }}>
                  <a
                    href={buildWhatsAppUrl({
                      customText: `Name: ${quoteName || "Customer"}\nPhone: ${quotePhone || "N/A"}\n${briefWhatsAppText}`,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--accent"
                  >
                    Send on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setQuoteOpen(false);
                      setQuoteSent(false);
                    }}
                    className="btn btn--ghost"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setQuoteSent(true);
                }}
                style={{ display: "grid", gap: "0.85rem" }}
              >
                <div className="build-order__exact" style={{ maxWidth: "none" }}>
                  <label htmlFor="modal-name">Your name</label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    value={quoteName}
                    onChange={(e) => setQuoteName(e.target.value)}
                    placeholder="e.g. Hamza Khan"
                  />
                </div>
                <div className="build-order__exact" style={{ maxWidth: "none" }}>
                  <label htmlFor="modal-phone">WhatsApp / Phone</label>
                  <input
                    id="modal-phone"
                    type="tel"
                    required
                    value={quotePhone}
                    onChange={(e) => setQuotePhone(e.target.value)}
                    placeholder="+92 3XX XXXXXXX"
                  />
                </div>
                <p className="caption">
                  Brief: {garment} · {effectiveQty} · {city || "City not set"} ·{" "}
                  {briefMethod || "Method not set"}
                </p>
                <div className="action-group">
                  <button type="submit" className="btn btn--primary">
                    Prepare quote
                  </button>
                  <a
                    href={buildWhatsAppUrl({ customText: briefWhatsAppText })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--accent"
                  >
                    Direct WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
