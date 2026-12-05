"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, ChevronRight, MapPin, Menu, Phone, Search, X } from "lucide-react";
import {
  buildWhatsAppUrl,
  EMAIL_ADDRESS,
  PHONE_DISPLAY,
} from "@/data/printsempire";

type MenuKey = "products" | "services" | "brands" | "resources" | null;

interface MegaMenuItem {
  label: string;
  desc?: string;
  href: string;
}

const PRODUCTS_MENU: {
  tshirts: MegaMenuItem[];
  polosMore: MegaMenuItem[];
  accessories: MegaMenuItem[];
  help: MegaMenuItem[];
} = {
  tshirts: [
    {
      label: "Round neck t-shirts",
      desc: "Round neck half sleeve, 170\u2013180 GSM",
      href: "/apparel/round-neck-t-shirts",
    },
    {
      label: "Long sleeve t-shirts",
      desc: "Round neck full sleeve, sizes S\u2013XL",
      href: "/apparel/long-sleeve-t-shirts",
    },
    {
      label: "Drop-shoulder t-shirts",
      desc: "Drop shoulder, 60/40 cotton-polyester",
      href: "/apparel/drop-shoulder-t-shirts",
    },
    {
      label: "Cropped t-shirts and crop tops",
      desc: "Crop tops in black and white",
      href: "/apparel/cropped-t-shirts-and-crop-tops",
    },
    {
      label: "Sports jersey enquiry",
      desc: "Sublimation jerseys, 6 per design",
      href: "/apparel/sports-jersey-enquiry",
    },
  ],
  polosMore: [
    {
      label: "Polo shirts",
      desc: "Adult polos, 220\u2013240 GSM",
      href: "/apparel/polo-shirts",
    },
    {
      label: "Kids\u2019 polos",
      desc: "Kids\u2019 polos in black, white and royal blue",
      href: "/apparel/kids-polos",
    },
    {
      label: "Kids t-shirts",
      desc: "Kids\u2019 round neck half sleeve",
      href: "/apparel/kids-t-shirts",
    },
    {
      label: "Kids\u2019 Kurta Shalwar",
      desc: "Kids\u2019 kurta shalwar in black and white. Fibre content and GSM are not stated.",
      href: "/apparel/kids-kurta-shalwar",
    },
    {
      label: "Heavyweight hoodies",
      desc: "Heavyweight hoodies, 330\u2013360 GSM",
      href: "/apparel/heavyweight-hoodies",
    },
    {
      label: "Lightweight Hoodies",
      desc: "Lightweight hoodies, 270\u2013280 GSM",
      href: "/apparel/lightweight-hoodies",
    },
    {
      label: "Crewneck sweatshirts",
      desc: "Sweatshirts, sizes S\u2013XL",
      href: "/apparel/crewneck-sweatshirts",
    },
    {
      label: "Varsity jackets enquiry",
      desc: "Varsity jackets",
      href: "/apparel/varsity-jackets-enquiry",
    },
    {
      label: "Safety Jackets",
      desc: "Safety jackets with custom design or logo. The listing says 7+ colours and does not name them.",
      href: "/apparel/safety-jackets",
    },
    {
      label: "Straight Fit Denim Jeans",
      desc: "Straight fit denim jeans in four labelled finishes. Sizes are 30, 32, 34 and 36.",
      href: "/apparel/straight-fit-denim-jeans",
    },
    {
      label: "Sweat Pants",
      desc: "Sweat pants available for custom quotation. Share your required quantity, sizes and design for a quotation.",
      href: "/apparel/sweat-pants",
    },
    {
      label: "Cargo 6 Pocket Trousers",
      desc: "Cargo trousers with six pockets. Share your required quantity, sizes and design for a quotation.",
      href: "/apparel/cargo-6-pocket-trousers",
    },
    {
      label: "Scrub",
      desc: "Medical and workwear scrub",
      href: "/apparel/scrub",
    },
    {
      label: "Dress Shirt",
      desc: "Dress shirts",
      href: "/apparel/dress-shirt",
    },
    {
      label: "Safety Helmet",
      desc: "Safety helmets",
      href: "/apparel/safety-helmet",
    },
    {
      label: "Sublimation Printing Jacket",
      desc: "Custom sublimation printing jackets",
      href: "/apparel/sublimation-printing-jacket",
    },
    {
      label: "Cotton Jersey Trouser Shirt",
      desc: "Cotton jersey trouser and shirt",
      href: "/apparel/cotton-jersey-trouser-shirt",
    },
    {
      label: "School Sash",
      desc: "School sashes",
      href: "/apparel/school-sash",
    },
  ],
  accessories: [
    {
      label: "Caps and headwear",
      desc: "Caps",
      href: "/apparel/caps-and-headwear",
    },
    {
      label: "Tote bags",
      desc: "Cotton tote bags",
      href: "/apparel/tote-bags",
    },
    {
      label: "Aprons",
      desc: "Black and white aprons with space for your design.",
      href: "/apparel/aprons",
    },
    {
      label: "Bottles",
      desc: "Custom bottles",
      href: "/gifts/custom-bottles",
    },
    {
      label: "Mugs",
      desc: "Custom mugs",
      href: "/gifts/custom-mugs",
    },
    {
      label: "Flags",
      desc: "Custom desk flags",
      href: "/apparel/flags",
    },
    {
      label: "Neon Signs",
      desc: "Custom neon signs",
      href: "/gifts/custom-neon-signs",
    },
    {
      label: "Frames",
      desc: "Custom frames",
      href: "/gifts/custom-frames",
    },
    {
      label: "UV DTF Stickers",
      desc: "UV DTF stickers, minimum A3 print",
      href: "/products/uv-dtf-stickers",
    },
    {
      label: "DTF printing services",
      desc: "DTF printing areas",
      href: "/services/dtf-printing",
    },
    {
      label: "Embroidery for apparel and caps",
      desc: "Embroidery for bulk orders",
      href: "/services/embroidery",
    },
  ],
  help: [
    {
      label: "Request a print sample",
      desc: "Share product or service, printing method, quantity and delivery city. Artwork is optional.",
      href: "/request-a-sample",
    },
    {
      label: "T-shirt printing cost factors in Pakistan",
      desc: "Learn which order details shape a written printing quotation.",
      href: "/pricing/t-shirt-printing-cost-factors",
    },
    {
      label: "Quote preparation checklist",
      desc: "This checklist helps you organise inputs before a Prints Empire enquiry.",
      href: "/tools/quote-prep-checklist-tool",
    },
  ],
};

const SERVICES_MENU: {
  methods: MegaMenuItem[];
  paths: MegaMenuItem[];
} = {
  methods: [
    {
      label: "DTF printing services",
      desc: "DTF printing areas as listed; these are catalogue print areas, not ISO paper sizes.",
      href: "/services/dtf-printing",
    },
    {
      label: "Screen printing for apparel",
      desc: "Solid-colour designs on suitable garments; colour count, placements and quantities are confirmed in the quotation.",
      href: "/services/screen-printing",
    },
    {
      label: "Embroidery for apparel and caps",
      desc: "Bulk orders; the quote depends on the design and embroidery size. No numeric minimum is printed.",
      href: "/services/embroidery",
    },
    {
      label: "Sublimation printing",
      desc: "Dye sublimation for compatible polyester fabric or a coated substrate. Suitability is confirmed in the quotation.",
      href: "/services/sublimation-printing",
    },
  ],
  paths: [
    {
      label: "T-shirt printing",
      desc: "Plan a custom t-shirt order around garment choice, artwork, placement and quantity — then request a written quotation.",
      href: "/services/custom-t-shirt-printing",
    },
    {
      label: "Artwork File Types",
      desc: "The live form accepts JPEG, PNG and PDF only; other formats need a separately arranged handoff.",
      href: "/resources/artwork-file-types",
    },
    {
      label: "Artwork preflight checklist",
      desc: "Check artwork details and organise the inputs for a Prints Empire enquiry.",
      href: "/tools/artwork-preflight-checklist",
    },
  ],
};

const BRANDS_MENU: {
  brandsResellers: MegaMenuItem[];
  businessUniforms: MegaMenuItem[];
  teamsEvents: MegaMenuItem[];
} = {
  brandsResellers: [
    {
      label: "Printing partner for clothing brands",
      desc: "Brand and reseller programmes need repeatable specs: blank preference, decoration placement, approval rules, and reorder notes.",
      href: "/brands/clothing-brand-printing",
    },
    {
      label: "Reseller apparel printing \u2014 seller landing",
      desc: "Reseller and seller-oriented apparel printing for Pakistan programmes — enquiry-led quotes for garments, decoration and reorders.",
      href: "/reseller",
    },
  ],
  businessUniforms: [
    {
      label: "Apparel for corporate offices",
      desc: "Plan staff apparel around roles, laundry reality, and brand consistency; then request a written quote.",
      href: "/for/corporate-offices",
    },
  ],
  teamsEvents: [
    {
      label: "Group apparel for university societies",
      desc: "Group orders work best when size collection, artwork lock, and payment coordination are planned in advance.",
      href: "/groups/university-societies",
    },
  ],
};

const RESOURCES_MENU: {
  howToOrder: MegaMenuItem[];
  artworkGuidance: MegaMenuItem[];
  guidesFaqs: MegaMenuItem[];
} = {
  howToOrder: [
    {
      label: "How to order custom printed apparel",
      desc: "Order steps from brief to quotation",
      href: "/how-to-order",
    },
    {
      label: "Request a print sample",
      desc: "Submit garment, printing method, quantity and delivery city; artwork is optional.",
      href: "/request-a-sample",
    },
    {
      label: "T-shirt printing cost factors in Pakistan",
      desc: "Learn which order details shape a written printing quotation.",
      href: "/pricing/t-shirt-printing-cost-factors",
    },
  ],
  artworkGuidance: [
    {
      label: "Artwork File Types",
      desc: "Prepare JPEG, PNG or PDF artwork for the enquiry form.",
      href: "/resources/artwork-file-types",
    },
    {
      label: "Artwork preflight checklist",
      desc: "This checklist helps you organise inputs before a Prints Empire enquiry.",
      href: "/tools/artwork-preflight-checklist",
    },
    {
      label: "DPI and print-size calculator",
      desc: "Estimate print DPI from artwork pixels and the intended print width.",
      href: "/tools/dpi-size-calculator",
    },
  ],
  guidesFaqs: [
    {
      label: "What Is Gsm",
      desc: "What is GSM?",
      href: "/guides/what-is-gsm",
    },
    {
      label: "Quote preparation checklist",
      desc: "This checklist helps you organise inputs before a Prints Empire enquiry.",
      href: "/tools/quote-prep-checklist-tool",
    },
    {
      label: "Prints Empire",
      desc: "Homepage FAQs and overview",
      href: "/#faqs",
    },
  ],
};

function MegaMenuColumn({
  heading,
  items,
  onSelect,
}: {
  heading: string;
  items: MegaMenuItem[];
  onSelect: () => void;
}) {
  return (
    <div className="min-w-0">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.06em] text-[#526171]">
        {heading}
      </p>
      <ul className="space-y-1">
        {items.map((item) => (
          <li key={`${heading}-${item.label}`}>
            <Link
              href={item.href}
              onClick={onSelect}
              className="block rounded-[10px] px-2.5 py-2 -mx-2.5 transition hover:bg-[#f0ebe3]"
            >
              <span className="block text-[15.5px] font-bold leading-snug text-[#14243a]">
                {item.label}
              </span>
              {item.desc && (
                <span className="mt-1 block text-sm leading-snug text-[#64748b]">
                  {item.desc}
                </span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MegaMenuAssistCard({
  heading,
  description,
  ctaLabel,
  ctaHref,
  secondaryLabel,
  secondaryHref,
  onSelect,
}: {
  heading: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
  onSelect: () => void;
}) {
  return (
    <div className="self-start rounded-[14px] bg-[#f0ebe3] p-5">
      <p className="text-xs font-bold uppercase tracking-[0.06em] text-[#14243a]">
        {heading}
      </p>
      <p className="mt-2.5 text-sm leading-relaxed text-[#526171]">
        {description}
      </p>
      <Link
        href={ctaHref}
        onClick={onSelect}
        className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-[10px] bg-[#14243a] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1e3554]"
      >
        <span>{ctaLabel}</span>
        <ChevronRight className="h-3.5 w-3.5" />
      </Link>
      <Link
        href={secondaryHref}
        onClick={onSelect}
        className="mt-3 block text-sm font-bold leading-snug text-[#14243a] hover:text-[#ff7a24]"
      >
        {secondaryLabel}
      </Link>
    </div>
  );
}

function MobileMenuLinks({
  items,
  onSelect,
}: {
  items: MegaMenuItem[];
  onSelect: () => void;
}) {
  return (
    <div className="grid grid-cols-1 gap-1.5 pb-3 pl-3">
      {items.map((item) => (
        <Link
          key={`${item.href}-${item.label}`}
          href={item.href}
          onClick={onSelect}
          className="block rounded-lg px-2.5 py-2 transition hover:bg-[#f0ebe3]"
        >
          <span className="block text-[15px] font-semibold leading-snug text-[#14243a]">
            {item.label}
          </span>
          {item.desc && (
            <span className="mt-1 block text-sm leading-snug text-[#64748b]">
              {item.desc}
            </span>
          )}
        </Link>
      ))}
    </div>
  );
}

function BrandLogo({ onClick }: { onClick: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="flex shrink-0 items-center gap-3">
      <Image src="/brand/pe-icon.jpg" width={40} height={40} alt="" />
      <span className="font-display inline-flex items-center gap-[0.35em] text-[1.05rem] font-bold tracking-[0.02em]">
        <span className="text-[#ff7a24]">PRINTS</span>
        <span className="text-[#14243a]">EMPIRE</span>
      </span>
    </Link>
  );
}

export function Header() {
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuKey>(null);

  return (
    <header
      className="sticky top-0 z-40"
      onMouseLeave={() => setOpenMenu(null)}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setOpenMenu(null);
          setMobileOpen(false);
          setMobileSection(null);
        }
      }}
    >
      {/* Top Utility Bar */}
      <div className="site-utility">
        <div className="container site-utility__inner">
          <div className="site-utility__group flex items-center gap-5">
            <a href="tel:+923397002222" className="site-utility__link">
              <Phone className="h-3.5 w-3.5" />
              <span>{PHONE_DISPLAY}</span>
            </a>
            <a href={`mailto:${EMAIL_ADDRESS}`} className="site-utility__link hidden sm:inline-flex">
              <span>{EMAIL_ADDRESS}</span>
            </a>
            <a
              href={buildWhatsAppUrl({ type: "general-enquiry" })}
              target="_blank"
              rel="noreferrer"
              className="site-utility__link"
            >
              <span>WhatsApp</span>
            </a>
            <Link href="/contact#map" className="site-utility__link hidden md:inline-flex">
              <MapPin className="h-3.5 w-3.5" />
              <span>Visit location</span>
            </Link>
          </div>
          <div className="site-utility__hours hidden lg:flex items-center gap-2">
            <span>Mon–Sat: 10am–10pm · Sunday closed</span>
            <span className="opacity-70">PKT</span>
          </div>
        </div>
      </div>

      {/* Main Header Row */}
      <div className="border-b border-[#dce2e8] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-5 py-3">
          {/* Logo */}
          <BrandLogo onClick={() => setOpenMenu(null)} />

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-1 min-[1100px]:flex">
            <button
              type="button"
              onMouseEnter={() => setOpenMenu("products")}
              onClick={() => setOpenMenu("products")}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-2 text-base font-semibold transition ${
                openMenu === "products"
                  ? "text-[#14243a] underline decoration-[#14243a] decoration-2 underline-offset-4"
                  : "text-[#202a35] hover:bg-[#f7f4ef]"
              }`}
            >
              Products{" "}
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${openMenu === "products" ? "rotate-180" : ""}`}
              />
            </button>

            <button
              type="button"
              onMouseEnter={() => setOpenMenu("services")}
              onClick={() => setOpenMenu("services")}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-2 text-base font-semibold transition ${
                openMenu === "services"
                  ? "text-[#14243a] underline decoration-[#14243a] decoration-2 underline-offset-4"
                  : "text-[#202a35] hover:bg-[#f7f4ef]"
              }`}
            >
              Printing Services{" "}
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${openMenu === "services" ? "rotate-180" : ""}`}
              />
            </button>

            <button
              type="button"
              onMouseEnter={() => setOpenMenu("brands")}
              onClick={() => setOpenMenu("brands")}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-2 text-base font-semibold transition ${
                openMenu === "brands"
                  ? "text-[#14243a] underline decoration-[#14243a] decoration-2 underline-offset-4"
                  : "text-[#202a35] hover:bg-[#f7f4ef]"
              }`}
            >
              Business &amp; Brands{" "}
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${openMenu === "brands" ? "rotate-180" : ""}`}
              />
            </button>

            <Link
              href="/reseller"
              onMouseEnter={() => setOpenMenu(null)}
              className="rounded-lg px-2.5 py-2 text-base font-semibold text-[#202a35] transition hover:bg-[#f7f4ef]"
            >
              Reseller
            </Link>

            <button
              type="button"
              onMouseEnter={() => setOpenMenu("resources")}
              onClick={() => setOpenMenu("resources")}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-2 text-base font-semibold transition ${
                openMenu === "resources"
                  ? "text-[#14243a] underline decoration-[#14243a] decoration-2 underline-offset-4"
                  : "text-[#202a35] hover:bg-[#f7f4ef]"
              }`}
            >
              Resources{" "}
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${openMenu === "resources" ? "rotate-180" : ""}`}
              />
            </button>

            <Link
              href="/contact"
              onMouseEnter={() => setOpenMenu(null)}
              className="rounded-lg px-2.5 py-2 text-base font-semibold text-[#202a35] transition hover:bg-[#f7f4ef]"
            >
              Contact
            </Link>
          </nav>

          {/* Desktop Right */}
          <div className="hidden items-center gap-3 min-[1100px]:flex">
            <Link
              href="/search"
              aria-label="Search"
              onMouseEnter={() => setOpenMenu(null)}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl px-3 text-sm font-semibold text-[#14243a] transition hover:bg-[#f7f4ef]"
            >
              <Search className="h-4 w-4" />
              <span>Search</span>
            </Link>
            <Link
              href="/request-a-quote"
              onMouseEnter={() => setOpenMenu(null)}
              className="btn btn--primary text-sm"
            >
              Get a Quote
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 min-[1100px]:hidden">
            <Link
              href="/search"
              aria-label="Search"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#dce2e8] text-[#14243a]"
            >
              <Search className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[#dce2e8] bg-white px-3 text-sm font-semibold text-[#14243a]"
            >
              <Menu className="h-4 w-4" />
              Menu
            </button>
          </div>
        </div>
      </div>

      {/* Floating Desktop Mega-Menu Shell */}
      {openMenu && (
        <div className="absolute left-0 right-0 top-full z-50 hidden px-5 pt-2 min-[1100px]:block">
          <div className="mx-auto max-h-[calc(100dvh-7rem)] max-w-[1240px] overflow-y-auto rounded-[18px] border border-[#dce2e8]/80 bg-white shadow-[0_24px_56px_rgba(20,36,58,0.16)]">
            {openMenu === "products" && (
              <div className="px-7 py-6">
                <div className="mb-5">
                  <Link
                    href="/products-and-services"
                    onClick={() => setOpenMenu(null)}
                    className="text-[14px] font-bold text-[#14243a] underline decoration-[#14243a] underline-offset-4 hover:text-[#ff7a24]"
                  >
                    All Products &amp; Services
                  </Link>
                </div>
                <div className="grid grid-cols-[1fr_1fr_1fr_1fr_240px] gap-6">
                  <MegaMenuColumn
                    heading="T-SHIRTS"
                    items={PRODUCTS_MENU.tshirts}
                    onSelect={() => setOpenMenu(null)}
                  />
                  <MegaMenuColumn
                    heading="POLOS, HOODIES AND MORE"
                    items={PRODUCTS_MENU.polosMore}
                    onSelect={() => setOpenMenu(null)}
                  />
                  <MegaMenuColumn
                    heading="ACCESSORIES, GIFTS AND TRANSFERS"
                    items={PRODUCTS_MENU.accessories}
                    onSelect={() => setOpenMenu(null)}
                  />
                  <MegaMenuColumn
                    heading="PRODUCT HELP"
                    items={PRODUCTS_MENU.help}
                    onSelect={() => setOpenMenu(null)}
                  />
                  <MegaMenuAssistCard
                    heading="NOT SURE WHICH GARMENT?"
                    description="Start with your use case — brand, team or uniform — then request a written quotation."
                    ctaLabel="Get a Quote"
                    ctaHref="/request-a-quote"
                    secondaryLabel="Browse all products"
                    secondaryHref="/products-and-services"
                    onSelect={() => setOpenMenu(null)}
                  />
                </div>
              </div>
            )}

            {openMenu === "services" && (
              <div className="grid grid-cols-[1fr_1fr_290px] gap-8 px-7 py-6">
                <MegaMenuColumn
                  heading="DECORATION METHODS"
                  items={SERVICES_MENU.methods}
                  onSelect={() => setOpenMenu(null)}
                />
                <MegaMenuColumn
                  heading="SERVICE PATHS"
                  items={SERVICES_MENU.paths}
                  onSelect={() => setOpenMenu(null)}
                />
                <MegaMenuAssistCard
                  heading="HELP ME CHOOSE A METHOD"
                  description="Method fit depends on artwork, quantity and garment — confirmed in your written quote."
                  ctaLabel="Discuss your brief"
                  ctaHref="/request-a-quote"
                  secondaryLabel="Browse all printing services"
                  secondaryHref="/products-and-services"
                  onSelect={() => setOpenMenu(null)}
                />
              </div>
            )}

            {openMenu === "brands" && (
              <div className="grid grid-cols-[1fr_1fr_1fr_260px] gap-7 px-7 py-6">
                <MegaMenuColumn
                  heading="BRANDS & RESELLERS"
                  items={BRANDS_MENU.brandsResellers}
                  onSelect={() => setOpenMenu(null)}
                />
                <MegaMenuColumn
                  heading="BUSINESS UNIFORMS"
                  items={BRANDS_MENU.businessUniforms}
                  onSelect={() => setOpenMenu(null)}
                />
                <MegaMenuColumn
                  heading="TEAMS & EVENTS"
                  items={BRANDS_MENU.teamsEvents}
                  onSelect={() => setOpenMenu(null)}
                />
                <MegaMenuAssistCard
                  heading="TELL US YOUR PROGRAMME"
                  description="Share audience, quantity band and city — we reply with a written quotation."
                  ctaLabel="Get a Quote"
                  ctaHref="/request-a-quote"
                  secondaryLabel="Browse all business & brands"
                  secondaryHref="/products-and-services"
                  onSelect={() => setOpenMenu(null)}
                />
              </div>
            )}

            {openMenu === "resources" && (
              <div className="grid grid-cols-[1fr_1fr_1fr_260px] gap-7 px-7 py-6">
                <MegaMenuColumn
                  heading="HOW TO ORDER"
                  items={RESOURCES_MENU.howToOrder}
                  onSelect={() => setOpenMenu(null)}
                />
                <MegaMenuColumn
                  heading="ARTWORK GUIDANCE"
                  items={RESOURCES_MENU.artworkGuidance}
                  onSelect={() => setOpenMenu(null)}
                />
                <MegaMenuColumn
                  heading="GUIDES & FAQS"
                  items={RESOURCES_MENU.guidesFaqs}
                  onSelect={() => setOpenMenu(null)}
                />
                <MegaMenuAssistCard
                  heading="PREFER A HUMAN PATH?"
                  description="Use Contact or WhatsApp when your brief is clearer than a tool output."
                  ctaLabel="Contact Prints Empire"
                  ctaHref="/contact"
                  secondaryLabel="Browse all resources"
                  secondaryHref="/search"
                  onSelect={() => setOpenMenu(null)}
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Fullscreen Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-white p-5 min-[1100px]:hidden">
          <div className="flex items-center justify-between border-b border-[#dce2e8] pb-3">
            <BrandLogo onClick={() => setMobileOpen(false)} />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#dce2e8]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <Link href="/request-a-quote" onClick={() => setMobileOpen(false)} className="btn btn--primary text-sm">
              Get a Quote
            </Link>
            <a href={buildWhatsAppUrl({ type: "general-enquiry" })} target="_blank" rel="noreferrer" className="btn btn--accent text-sm">
              WhatsApp
            </a>
          </div>

          <div className="mt-5 divide-y divide-[#dce2e8]">
            <Link href="/products-and-services" onClick={() => setMobileOpen(false)} className="block py-3 text-base font-bold text-[#14243a]">
              All Products &amp; Services (36)
            </Link>

            <div>
              <button
                type="button"
                onClick={() => setMobileSection(mobileSection === "products" ? null : "products")}
                className="flex w-full items-center justify-between py-3 text-base font-bold text-[#14243a]"
              >
                Products <ChevronDown className="h-4 w-4" />
              </button>
              {mobileSection === "products" && (
                <MobileMenuLinks
                  items={[
                    ...PRODUCTS_MENU.tshirts,
                    ...PRODUCTS_MENU.polosMore,
                    ...PRODUCTS_MENU.accessories,
                    ...PRODUCTS_MENU.help,
                  ]}
                  onSelect={() => setMobileOpen(false)}
                />
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => setMobileSection(mobileSection === "services" ? null : "services")}
                className="flex w-full items-center justify-between py-3 text-base font-bold text-[#14243a]"
              >
                Printing Services <ChevronDown className="h-4 w-4" />
              </button>
              {mobileSection === "services" && (
                <MobileMenuLinks
                  items={[...SERVICES_MENU.methods, ...SERVICES_MENU.paths]}
                  onSelect={() => setMobileOpen(false)}
                />
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => setMobileSection(mobileSection === "brands" ? null : "brands")}
                className="flex w-full items-center justify-between py-3 text-base font-bold text-[#14243a]"
              >
                Business &amp; Brands <ChevronDown className="h-4 w-4" />
              </button>
              {mobileSection === "brands" && (
                <MobileMenuLinks
                  items={[
                    ...BRANDS_MENU.brandsResellers,
                    ...BRANDS_MENU.businessUniforms,
                    ...BRANDS_MENU.teamsEvents,
                  ]}
                  onSelect={() => setMobileOpen(false)}
                />
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => setMobileSection(mobileSection === "resources" ? null : "resources")}
                className="flex w-full items-center justify-between py-3 text-base font-bold text-[#14243a]"
              >
                Resources <ChevronDown className="h-4 w-4" />
              </button>
              {mobileSection === "resources" && (
                <MobileMenuLinks
                  items={[
                    ...RESOURCES_MENU.howToOrder,
                    ...RESOURCES_MENU.artworkGuidance,
                    ...RESOURCES_MENU.guidesFaqs,
                  ]}
                  onSelect={() => setMobileOpen(false)}
                />
              )}
            </div>

            <Link href="/reseller" onClick={() => setMobileOpen(false)} className="block py-3 text-base font-bold text-[#14243a]">
              Reseller
            </Link>
            <Link href="/contact" onClick={() => setMobileOpen(false)} className="block py-3 text-base font-bold text-[#14243a]">
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
