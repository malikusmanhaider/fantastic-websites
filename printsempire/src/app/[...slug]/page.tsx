import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ChevronRight } from "lucide-react";
import {
  buildWhatsAppUrl,
  CATALOG,
  STUDIO_ADDRESS,
} from "@/data/printsempire";
import { CatalogDetailView } from "@/components/CatalogDetailView";
import { HtmlContentPage } from "@/components/HtmlContentPage";
import { isHtmlPageSourceRoute } from "@/data/htmlPageSources";
import {
  ClientLogosStrip,
  FaqSection,
  StudioContactCard,
} from "@/components/SharedSections";
import {
  getPrintServicePageMetadata,
  isPrintServicePage,
  PrintServicePage,
} from "@/components/PrintServicePages";
import { LIVE_ROUTE_PATHS } from "@/data/liveRoutes";

function titleFromSlug(slug: string) {
  return slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

type SolutionPageDefinition = {
  title: string;
  description: string;
  eyebrow: string;
  intro: string;
  pageCode: string;
  enquiryWarning: string;
  sections: Array<{ title: string; body: string; points: string[] }>;
  scenario: { title: string; body: string };
};

const SOLUTION_PAGES: Record<string, SolutionPageDefinition> = {
  "/brands/clothing-brand-printing": {
    title: "Printing partner for clothing brands",
    description:
      "Plan repeatable garment decoration for clothing brands with clear specifications, approval records and reorder notes.",
    eyebrow: "Brands & Resellers",
    intro:
      "Printing partner for clothing brands \u2014 drop-ready decoration planning for collections, launches and repeat restocks.",
    pageCode: "PE-PF-06-001",
    enquiryWarning:
      "Not a substitute for neighbouring topic “Streetwear brand printing considerations”. Request a written quotation with garment category, quantity, city and artwork status.",
    sections: [
      {
        title: "Clothing brand printing",
        body:
          "Brand and reseller programmes need repeatable specs: blank preference, decoration placement, approval rules and reorder notes.",
        points: [
          "Garment category and approved colourway",
          "Placement map and artwork version",
          "Quantity bands and packaging notes",
        ],
      },
      {
        title: "Operating rhythm",
        body:
          "Design freeze → sample or strike-off discussion → bulk quote → reorder card for the next drop.",
        points: [
          "Confirm the approval checkpoint",
          "Review a physical or photo sample path",
          "Keep artwork and blank specs aligned",
        ],
      },
      {
        title: "Spec fields to keep",
        body:
          "A usable specification sheet protects colour, placement and finish expectations between the brand and the printing team.",
        points: [
          "Blank preference and garment category",
          "Artwork version and placement map",
          "Delivery city and reorder instructions",
        ],
      },
    ],
    scenario: {
      title: "Planning scenario",
      body:
        "A clothing label in Peshawar splits an 18-piece brief into sample-first versus bulk-risk paths. It requests a written quote instead of treating this page as live stock or a price card.",
    },
  },
  "/for/corporate-offices": {
    title: "Custom apparel for corporate offices",
    description:
      "Plan staff apparel for corporate offices with role-specific garments, consistent branding and written approval details.",
    eyebrow: "Business Uniforms",
    intro:
      "Custom apparel for corporate offices \u2014 multi-department staff planning for retail, operations, events and office teams.",
    pageCode: "PE-PF-04-001",
    enquiryWarning:
      "No certifications, safety performance or protective claims are shown. Credit terms, branch packing and certifications are requests, not default offers.",
    sections: [
      {
        title: "Branded apparel planning",
        body:
          "Plan staff or programme apparel around roles, laundry reality and brand consistency without treating other garment guides as live stock.",
        points: [
          "Define garment tiers by role",
          "Match fabric and fit to daily use",
          "Keep logo placement consistent",
        ],
      },
      {
        title: "Buyer task",
        body:
          "Collect sizes by role, not as one guessed spreadsheet. State which department or use case needs a different garment or colour.",
        points: [
          "Department, role and headcount",
          "Logo size and decoration type",
          "Approval location and delivery city",
        ],
      },
      {
        title: "Trade-offs",
        body:
          "Dark garments hide stains but may complicate light artwork assumptions. Decoration suitability remains quote-gated.",
        points: [
          "Embroidery-style marks for compact logos",
          "Full-colour marks for detailed artwork",
          "Polo, tee, hoodie or work-shirt category",
        ],
      },
    ],
    scenario: {
      title: "Planning scenario",
      body:
        "An office HR team aligns multi-department staff wear in Karachi. It lists garment category, quantity, size mix, logo artwork and delivery city before requesting a written quotation.",
    },
  },
  "/groups/university-societies": {
    title: "Group apparel for university societies",
    description:
      "Coordinate treasurer-led society merchandise with accurate sizing, artwork approval and payment planning.",
    eyebrow: "Teams & Events",
    intro:
      "Group apparel for university societies \u2014 treasurer-led merch drives for societies, teams and campus events.",
    pageCode: "PE-PF-05-001",
    enquiryWarning:
      "Production time and courier time are separate. Event-date delivery is not promised without operational confirmation in a written quote.",
    sections: [
      {
        title: "Group ordering notes",
        body:
          "Group buys succeed when size collection, artwork lock and payment coordination are planned before production talk.",
        points: [
          "One named treasurer or coordinator",
          "One approved artwork master",
          "Confirmed participant size list",
        ],
      },
      {
        title: "Coordination flow",
        body:
          "Freeze the design, collect sizes, confirm the quantity band and enquire with city and artwork status.",
        points: [
          "Set a size collection deadline",
          "Decide the organiser's spare policy",
          "Share the written quote before private payment",
        ],
      },
      {
        title: "Group-order risks",
        body:
          "Avoid late size changes, conflicting logo files and assumptions about an event-date delivery.",
        points: [
          "Late size changes after approval",
          "Members sending different logo files",
          "Event timing without a quote timeline",
        ],
      },
    ],
    scenario: {
      title: "Planning scenario",
      body:
        "A 60-member society locks a single artwork master and confirmed size sheet, then submits city and delivery details for a written quotation.",
    },
  },
};

function SolutionPage({
  path,
  section,
}: {
  path: string;
  section: string;
}) {
  const page = SOLUTION_PAGES[path];
  if (!page) return null;

  return (
    <main className="bg-[#f7f4ef]">
      <div className="mx-auto max-w-[1240px] px-4 pb-12 pt-8 lg:px-6">
        <nav className="flex items-center gap-1.5 text-xs font-semibold text-[#526171]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[#14243a]">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span>Business &amp; Brands</span>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-[#14243a]">{page.title}</span>
        </nav>

        <section className="mt-6 rounded-[24px] border border-[#dce2e8] bg-white p-6 shadow-sm md:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#ff7a24]">
            {page.eyebrow}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#14243a] md:text-5xl">
            {page.title}
          </h1>
          <p className="mt-4 max-w-[760px] text-base leading-relaxed text-[#526171]">
            {page.intro}
          </p>
          <p className="mt-3 max-w-[760px] text-sm leading-7 text-[#526171]">
            {page.enquiryWarning}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={`/request-a-quote?product=${encodeURIComponent(page.title)}&notes=${encodeURIComponent(`Page context: ${page.pageCode}`)}`}
              className="btn btn--primary"
            >
              Get a Quote
            </Link>
            <a
              href={buildWhatsAppUrl({ type: section, about: page.title })}
              target="_blank"
              rel="noreferrer"
              className="btn btn--accent"
            >
              WhatsApp Enquiry
            </a>
          </div>
        </section>
      </div>

      <div className="section section--band-white">
        <section className="section" aria-labelledby="planning-heading">
          <div className="section-heading">
            <p className="section-eyebrow">Programme planning</p>
            <h2 id="planning-heading">Plan before production</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {page.sections.map((item) => (
              <article key={item.title} className="rounded-2xl border border-[#dce2e8] bg-white p-5">
                <h3 className="h4 text-[#14243a]">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#526171]">{item.body}</p>
                <ul className="mt-4 space-y-2">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm font-semibold text-[#14243a]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ff7a24]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </div>

      <div className="section section--band-warm">
        <section className="section grid gap-6 md:grid-cols-[1fr_1fr]">
          <article className="rounded-2xl border border-[#dce2e8] bg-white p-6">
            <p className="section-eyebrow">Illustrative plan</p>
            <h2>{page.scenario.title}</h2>
            <p className="mt-3 text-[#526171]">{page.scenario.body}</p>
          </article>
          <article className="rounded-2xl border border-[#dce2e8] bg-white p-6">
            <p className="section-eyebrow">Next step</p>
            <h2>Send the working details</h2>
            <p className="mt-3 text-[#526171]">
              Share garment preference, quantity, artwork status, deadline and delivery city for a written quotation.
            </p>
            <Link
              href={`/request-a-quote?product=${encodeURIComponent(page.title)}&notes=${encodeURIComponent(`Page context: ${page.pageCode}`)}`}
              className="btn btn--primary mt-5"
            >
              Prepare a Quote
            </Link>
          </article>
        </section>
      </div>

      <ClientLogosStrip />
      <StudioContactCard />
    </main>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const title = titleFromSlug(slug[slug.length - 1] || "Prints Empire");
  const section = slug[0] || "Prints Empire";
  const fullPath = `/${slug.join("/")}`;
  const printServicePage = getPrintServicePageMetadata(fullPath);
  const solutionPage = SOLUTION_PAGES[fullPath];
  return {
    title: `${printServicePage?.title || solutionPage?.title || title} — Prints Empire`,
    description:
      printServicePage?.description ||
      solutionPage?.description ||
      `Explore ${title} from Prints Empire. Request a written quote for custom apparel, gifts and printing services in Pakistan.`,
    alternates: {
      canonical: `https://printsempire.com/${slug.join("/")}`,
    },
  };
}

const STATIC_APP_ROUTES = new Set([
  "/",
  "/contact",
  "/enquire",
  "/products-and-services",
  "/request-a-quote",
  "/reseller",
  "/search",
  "/tools/dpi-print-size-calculator",
  "/tools/dpi-size-calculator",
]);

export const dynamicParams = false;

export function generateStaticParams() {
  return [...new Set(LIVE_ROUTE_PATHS)]
    .filter((path) => path !== "/" && !STATIC_APP_ROUTES.has(path))
    .map((path) => ({
      slug: path.split("/").filter(Boolean),
    }));
}

export default async function CatchAllRoutePage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;
  const fullPath = `/${slug.join("/")}`;
  const lastSegment = slug[slug.length - 1] || "";
  const section = slug[0] || "info";

  if (isHtmlPageSourceRoute(fullPath)) {
    return <HtmlContentPage path={fullPath} />;
  }

  if (isPrintServicePage(fullPath)) {
    return <PrintServicePage path={fullPath} />;
  }

  if (SOLUTION_PAGES[fullPath]) {
    return <SolutionPage path={fullPath} section={section} />;
  }

  // 1. Exact match in our 36 catalog items
  const exactItem = CATALOG.find(
    (c) => c.href === fullPath || c.slug === lastSegment,
  );
  if (exactItem) {
    return <CatalogDetailView item={exactItem} />;
  }

  // 2. If it's another /apparel/* or /services/* or /gifts/* URL from sitemap, match closest or create tailored product view
  if (section === "apparel" || section === "services" || section === "gifts" || section === "products") {
    const fallback = CATALOG.find((c) =>
      lastSegment.includes("hoodie")
        ? c.slug === "heavyweight-hoodies"
        : lastSegment.includes("polo")
          ? c.slug === "polo-shirts"
          : lastSegment.includes("jersey")
            ? c.slug === "sports-jersey-enquiry"
            : lastSegment.includes("jacket")
              ? c.slug === "varsity-jackets-enquiry"
              : lastSegment.includes("cap") || lastSegment.includes("hat")
                ? c.slug === "caps-and-headwear"
                : lastSegment.includes("bag") || lastSegment.includes("tote")
                  ? c.slug === "tote-bags"
                  : lastSegment.includes("mug")
                    ? c.slug === "custom-mugs"
                    : c.slug === "round-neck-t-shirts",
    ) || CATALOG[0];

    return (
      <CatalogDetailView
        item={{
          ...fallback,
          name: titleFromSlug(lastSegment),
          slug: lastSegment,
          href: fullPath,
        }}
      />
    );
  }

  // 3. Dedicated rich content for Company, Reseller, Visit, Policies, Tools, Guides, Brands, Groups
  const pageTitle = titleFromSlug(lastSegment);
  const categoryLabel =
    section === "policies"
      ? "Policy"
      : section === "tools"
        ? "Planning Tool"
        : section === "guides"
          ? "Guide"
          : section === "brands" || section === "for" || section === "groups"
            ? "Solutions"
            : "Prints Empire";

  const bullets =
    lastSegment === "reseller"
      ? [
          "Zero inventory risk — print and dispatch orders on demand across Pakistan",
          "Consistent 170–400 GSM blanks stocked in Islamabad",
          "Blind packaging options so your brand stays front and center",
          "Direct WhatsApp production updates for every batch",
        ]
      : lastSegment === "visit-islamabad"
        ? [
            `Address: ${STUDIO_ADDRESS}`,
            "Hours: Monday–Saturday, 10:00 AM–10:00 PM (Asia/Karachi)",
            "Inspect GSM fabric weights, stitching & DTF/Embroidery samples in person",
            "Book a quick slot on WhatsApp before arriving for bulk reviews",
          ]
        : [
            "Clear specification review before production starts",
            "DTF, Screen Printing, Embroidery & Sublimation available",
            "Tracked nationwide delivery across Pakistan",
            "Direct WhatsApp & email quotation support",
          ];

  return (
    <div className="bg-[#f7f4ef]">
      <div className="mx-auto max-w-[1240px] px-4 pb-12 pt-8 lg:px-6">
        <nav className="flex items-center gap-1.5 text-xs font-semibold text-[#526171]">
          <Link href="/" className="hover:text-[#14243a]">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="capitalize">{section.replace(/-/g, " ")}</span>
          {slug.length > 1 && (
            <>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-[#14243a]">{pageTitle}</span>
            </>
          )}
        </nav>

        <div className="mt-6 rounded-[24px] border border-[#dce2e8] bg-white p-6 shadow-sm md:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#ff7a24]">
            {categoryLabel}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#14243a] md:text-5xl">
            {pageTitle}
          </h1>
          <p className="mt-3 max-w-[680px] text-base leading-relaxed text-[#526171]">
            Plan your custom apparel, print-on-demand or promotional merchandise order with Prints Empire in Islamabad and nationwide across Pakistan.
          </p>

          <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {bullets.map((b) => (
              <li
                key={b}
                className="flex items-start gap-2.5 rounded-xl border border-[#dce2e8] bg-[#f7f4ef] p-4 text-sm font-semibold text-[#14243a]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#ff7a24]" />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={`/request-a-quote?product=${encodeURIComponent(pageTitle)}`}
              className="btn btn--primary"
            >
              Get a Quote
            </Link>
            <a
              href={buildWhatsAppUrl({ type: section, about: pageTitle })}
              target="_blank"
              rel="noreferrer"
              className="btn btn--accent"
            >
              WhatsApp Enquiry
            </a>
            <Link href="/products-and-services" className="btn btn--outline">
              Browse 36 Products & Services
            </Link>
          </div>
        </div>
      </div>

      <ClientLogosStrip />
      <FaqSection />
      <StudioContactCard />
    </div>
  );
}

