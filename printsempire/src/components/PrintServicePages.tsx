import Link from "next/link";
import { ArtworkPreflightTool } from "@/components/ArtworkPreflightTool";
import {
  ClientLogosStrip,
  FaqItem,
  FaqSection,
  ReviewsSection,
  StudioContactCard,
} from "@/components/SharedSections";
import { buildWhatsAppUrl } from "@/data/printsempire";

type ServicePageDefinition = {
  path: string;
  title: string;
  image: string;
  imageAlt: string;
  lead: string;
  product: string;
  method: string;
  pageCode: string;
  facts: Array<[string, string]>;
  specificationTitle: string;
  specifications: Array<[string, string]>;
  ordering: string;
  related: string[];
  faqs: FaqItem[];
};

const SERVICE_PAGES: ServicePageDefinition[] = [
  {
    path: "/services/dtf-printing",
    title: "DTF Printing",
    image: "/media/product-covers/dtf-printing/cover-86eecacf46ca.webp",
    imageAlt: "DTF Printing",
    lead: "DTF printing areas as listed. These are catalogue print areas, not ISO paper sizes.",
    product: "DTF printing services",
    method: "DTF printing",
    pageCode: "PE-PF-02-001",
    facts: [
      ["A4 print area", "8.5 × 11.5 inches"],
      ["A3 print area", "11.5 × 16 inches"],
      ["Placement examples", "4×4 inch examples on sleeve and chest"],
    ],
    specificationTitle: "Key specifications",
    specifications: [
      ["A4 print area on the sheet", "8.5 × 11.5 inches"],
      ["A3 print area on the sheet", "11.5 × 16 inches"],
      ["Placement examples", "4×4 inch examples shown on a sleeve and on a chest"],
    ],
    ordering:
      "The price is confirmed in a written quotation. Share your design, quantity and delivery city. Sending the form does not place an order.",
    related: ["/services/embroidery", "/services/screen-printing", "/services/sublimation-printing"],
    faqs: [
      {
        q: "What print areas are listed for DTF?",
        a: "The listed sheet areas are 8.5 × 11.5 inches for A4 and 11.5 × 16 inches for A3. These are catalogue print areas, not ISO paper sizes.",
      },
      {
        q: "Does the DTF page use t-shirt sizes?",
        a: "No. DTF printing is a printing service, not a t-shirt. Garment sizing depends on the product you choose.",
      },
      {
        q: "How is DTF pricing confirmed?",
        a: "The price and scope are confirmed in a written quotation after the design, quantity and delivery city are reviewed.",
      },
    ],
  },
  {
    path: "/services/screen-printing",
    title: "Screen Printing",
    image: "/media/product-covers/screen-printing/cover-76eaeb530e49.webp",
    imageAlt: "Automatic carousel screen printing press printing a navy t-shirt",
    lead: "Screen printing for solid-colour designs on suitable garments. Colour count, placements and quantities are confirmed in the quotation.",
    product: "Screen printing for apparel",
    method: "Screen printing",
    pageCode: "PE-PF-02-002",
    facts: [
      ["Suitable work", "Solid-colour designs on suitable garments"],
      ["Colour count", "Confirmed for your brief"],
      ["Placement and quantity", "Confirmed in the written quotation"],
    ],
    specificationTitle: "Screen printing for apparel",
    specifications: [
      ["Design", "Solid-colour artwork"],
      ["Garment suitability", "Confirmed for your brief"],
      ["Colour count and placements", "Confirmed in the written quotation"],
      ["Minimum order", "No minimum is stated on this page"],
    ],
    ordering:
      "Share artwork, garment and quantity for a written quotation. No minimum is stated here. The price is confirmed in a written quotation.",
    related: ["/services/dtf-printing", "/services/embroidery", "/services/sublimation-printing"],
    faqs: [
      {
        q: "What artwork is screen printing suited to?",
        a: "The service page describes screen printing for solid-colour designs on suitable garments. Suitability is confirmed for your brief.",
      },
      {
        q: "Is there a published minimum order?",
        a: "No minimum is stated on this page. Share the garment, artwork and quantity to request a written quotation.",
      },
      {
        q: "Are colour count and placement fixed?",
        a: "No. Colour count, placements and quantities are confirmed in the quotation for your specific order.",
      },
    ],
  },
  {
    path: "/services/embroidery",
    title: "Embroidery",
    image: "/media/product-covers/embroidery/cover-29386758283c.webp",
    imageAlt: "Embroidery",
    lead: "Embroidery for bulk orders. The quote depends on the design and the embroidery size. No numeric minimum is printed.",
    product: "Embroidery for apparel and caps",
    method: "Embroidery",
    pageCode: "PE-PF-02-003",
    facts: [
      ["Order scope", "Bulk orders only"],
      ["Pricing", "Depends on design and embroidery size"],
      ["Piece-count minimum", "Not stated"],
    ],
    specificationTitle: "Key specifications",
    specifications: [
      ["Ordering", "Bulk orders only"],
      ["Pricing", "Depends on the design and the embroidery size"],
      ["Piece-count minimum", "No numeric minimum is printed"],
    ],
    ordering:
      "Bulk orders only. Send the design for a quotation. A piece-count minimum is not stated. The price is confirmed in a written quotation.",
    related: ["/services/dtf-printing", "/services/screen-printing", "/services/sublimation-printing"],
    faqs: [
      {
        q: "How does embroidery pricing work?",
        a: "The quotation depends on the design and embroidery size.",
      },
      {
        q: "Does the page publish a numeric minimum?",
        a: "No numeric piece-count minimum is printed. The page states that embroidery is for bulk orders.",
      },
      {
        q: "What should I send to request a quote?",
        a: "Send the design and share the quantity and delivery city so the team can review the scope.",
      },
    ],
  },
  {
    path: "/services/sublimation-printing",
    title: "Sublimation Printing",
    image: "/media/product-covers/sublimation-printing/cover-e51065448423.webp",
    imageAlt: "Sublimation Printing",
    lead: "Dye sublimation for compatible polyester fabric or a coated substrate. Suitability is confirmed in the quotation.",
    product: "Sublimation printing",
    method: "Sublimation printing",
    pageCode: "PE-PF-02-078",
    facts: [
      ["Suitable substrates", "Compatible polyester or coated substrate"],
      ["Method choice", "Confirmed for your brief"],
      ["Price", "Confirmed in a written quotation"],
    ],
    specificationTitle: "Sublimation printing",
    specifications: [
      ["Process", "Dye sublimation"],
      ["Suitable substrate", "Compatible polyester fabric or a coated substrate"],
      ["Suitability", "Confirmed in the quotation"],
      ["Not assumed for", "Untreated cotton or every dark garment"],
    ],
    ordering:
      "Sublimation is not assumed for untreated cotton or every dark garment. Share the fabric and artwork for a written quotation.",
    related: ["/services/dtf-printing", "/services/embroidery", "/services/screen-printing"],
    faqs: [
      {
        q: "Which materials are suitable for sublimation?",
        a: "The page describes compatible polyester fabric or a coated substrate. Suitability is confirmed in the quotation.",
      },
      {
        q: "Can sublimation be assumed for cotton or every dark garment?",
        a: "No. It is not assumed for untreated cotton or every dark garment. Share the fabric and artwork for review.",
      },
      {
        q: "How is the method confirmed?",
        a: "The method and price are confirmed in a written quotation for your brief.",
      },
    ],
  },
];

const SERVICE_PAGE_META: Record<string, { title: string; description: string }> = {
  "/services/custom-t-shirt-printing": {
    title: "Custom t-shirt printing for brands, teams and events",
    description:
      "Plan a custom t-shirt order around garment choice, artwork, placement and quantity — then request a written quotation.",
  },
  "/resources/artwork-file-types": {
    title: "Artwork file types — practical guide",
    description:
      "Prepare artwork files for a Prints Empire enquiry. The website form accepts JPEG, PNG and PDF.",
  },
  "/tools/artwork-preflight-checklist": {
    title: "Artwork preflight checklist",
    description:
      "Check artwork details and organise the inputs for a Prints Empire enquiry.",
  },
};

export function getPrintServicePageMetadata(path: string) {
  const service = SERVICE_PAGES.find((item) => item.path === path);
  if (service) {
    return { title: service.title, description: service.lead };
  }
  return SERVICE_PAGE_META[path] || null;
}

export function isPrintServicePage(path: string) {
  return SERVICE_PAGES.some((item) => item.path === path) || path in SERVICE_PAGE_META;
}

function quoteHref(product: string, method: string, pageCode: string) {
  const params = new URLSearchParams({
    product,
    method,
    type: "Product enquiry",
    notes: `Page context: ${pageCode}`,
  });
  return `/request-a-quote?${params.toString()}`;
}

function Breadcrumb({
  section,
  pageTitle,
}: {
  section: string;
  pageTitle: string;
}) {
  return (
    <nav className="breadcrumb container" aria-label="Breadcrumb">
      <ol className="breadcrumb__list">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link href="/products-and-services">{section}</Link>
        </li>
        <li aria-hidden="true">/</li>
        <li aria-current="page">{pageTitle}</li>
      </ol>
    </nav>
  );
}

function ServiceDetailPage({ service }: { service: ServicePageDefinition }) {
  const waHref = buildWhatsAppUrl({
    type: "product-enquiry",
    about: service.title,
    method: service.method,
  });
  const related = SERVICE_PAGES.filter(
    (item) => service.related.includes(item.path),
  );

  return (
    <main className="bg-[#f7f4ef]">
      <Breadcrumb section="Printing Services" pageTitle={service.title} />

      <section className="product-hero container">
        <div className="product-hero__grid">
          <div className="product-hero__media">
            <div className="cover-frame cover-frame--hero">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={service.image} alt={service.imageAlt} />
            </div>
          </div>
          <div className="product-hero__content">
            <p className="section-eyebrow">Printing service</p>
            <h1>{service.title}</h1>
            <p className="product-hero__lead">{service.lead}</p>
            <dl className="product-hero__specs">
              {service.facts.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <div className="product-hero__actions">
              <Link
                href={quoteHref(service.product, service.method, service.pageCode)}
                className="btn btn--primary"
              >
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
          </div>
        </div>
      </section>

      <section className="product-details container">
        <article className="product-panel">
          <h2>{service.specificationTitle}</h2>
          <div className="overflow-x-auto">
            <table className="data-table">
              <tbody>
                {service.specifications.map(([label, value]) => (
                  <tr key={label}>
                    <th>{label}</th>
                    <td>{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>

        <article className="product-panel flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="m-0">Ordering</h2>
            <p className="muted m-0 mt-2 max-w-[720px]">{service.ordering}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href={quoteHref(service.product, service.method, service.pageCode)}
              className="btn btn--primary"
            >
              Get a Quote
            </Link>
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="btn btn--accent">
              WhatsApp
            </a>
          </div>
        </article>

        <article className="product-panel">
          <h2>Related products</h2>
          <div className="related-product-cards">
            {related.map((item) => (
              <Link key={item.path} href={item.path} className="related-product-card">
                <div className="cover-frame cover-frame--card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={item.image} alt={item.imageAlt} loading="lazy" />
                </div>
                <strong className="text-sm text-[#14243a]">{item.title}</strong>
                <span className="text-xs text-[#526171]">{item.lead}</span>
              </Link>
            ))}
          </div>
        </article>

        <article className="product-panel">
          <h2>Real Work Examples</h2>
          <p className="muted m-0">Real pictures will be added here soon.</p>
        </article>
      </section>

      <ClientLogosStrip />
      <ReviewsSection />
      <FaqSection faqs={service.faqs} />
      <StudioContactCard />
    </main>
  );
}

const CUSTOM_TSHIRT_SECTIONS = [
  {
    id: "intro",
    title: "Start with the shirt programme, not only the print method",
    paragraphs: [
      "Most buyers already picture a finished tee: the right blank, decoration that matches the brand or event, and delivery before a deadline. This page helps you specify that programme so we can map confirmed production options to your brief.",
      "You do not need to have chosen DTF versus screen printing before you enquire. Be ready to discuss artwork type, approximate quantity, size mix, placements, and how the shirts will be used.",
    ],
  },
  {
    id: "decisions",
    title: "Decisions that shape your enquiry",
    list: [
      "Garment — fabric feel, colour, and fit (unisex vs fitted; adult vs youth).",
      "Artwork — spot-colour logo, full-colour illustration, or text; file readiness.",
      "Placement — left chest, full front, back, sleeve, or more than one location.",
      "Quantity — exact count, approximate band, or “not sure yet”.",
      "Delivery city — where finished goods should arrive.",
    ],
    paragraphs: [
      "Each choice can change decoration suitability and commercial scope. None of them require inventing a public price list first.",
    ],
  },
  {
    id: "garment",
    title: "How the garment affects the quote",
    list: [
      "Fabric content (cotton, cotton-poly, blends) affects decoration feel and suitability discussions.",
      "Weight and hand-feel change how prints sit on the cloth. GSM guides explain the vocabulary, not confirmed inventory.",
      "Fit and cut change which size chart recipients should use.",
      "Blank colour can change underbase needs and colour-matching strategy.",
    ],
  },
  {
    id: "artwork-placement",
    title: "Artwork and placement",
    list: [
      "Separate files for front, back or sleeve when designs differ.",
      "Intended size of the print on the garment.",
      "Whether the design is flat spot colour or photographic / gradient.",
      "Dark vs light shirt colours.",
    ],
    paragraphs: [
      "Placement examples buyers often need include left-chest logos, full-front graphics, full-back prints, or multi-placement sets. Names and numbers for kits may need extra fields per size.",
    ],
  },
  {
    id: "methods",
    title: "Decoration trade-offs (general guidance)",
    paragraphs: [
      "These comparisons are industry education, not a confirmed Prints Empire machine list or price card. Final method availability for your job is confirmed in the written quote.",
      "Sublimation is not assumed for untreated cotton or every dark garment.",
    ],
  },
  {
    id: "quantity",
    title: "Quantity and sizing",
    paragraphs: [
      "You can submit an exact, approximate, or “not sure yet” quantity on the enquiry form. Approximate size runs (for example, more M/L than S/XL) help planning even when totals are still moving.",
      "Mixed adult and youth sizes should be listed separately. If recipients will choose sizes themselves, plan how you will collect that data before production.",
    ],
  },
  {
    id: "submit",
    title: "What to submit",
    list: [
      "Garment category and intended use.",
      "Approximate quantity and size mix, if known.",
      "Artwork status, print placements and intended print size.",
      "Delivery city and any deadline that is a request rather than a commitment.",
    ],
  },
  {
    id: "what-next",
    title: "What happens next",
    paragraphs: [
      "Send the brief through the enquiry form or WhatsApp. Prints Empire reviews the garment, artwork, placements and quantity, then confirms available options and scope in a written quotation.",
      "Submitting an enquiry does not place an order or confirm a delivery date.",
    ],
  },
  {
    id: "example",
    title: "Planning example (illustrative only)",
    paragraphs: [
      "A team lead collecting sizes for an event separates adult and youth quantities, marks the intended front and back placements, and sends the current artwork version with the delivery city. This is a planning example, not a real order or turnaround promise.",
    ],
  },
  {
    id: "images-needed",
    title: "Photography still needed",
    paragraphs: [
      "Fabric and garment imagery is illustrative detail, not a tested fabric specification or guaranteed print result.",
    ],
  },
];

const ARTWORK_FILE_SECTIONS = [
  {
    id: "intro",
    title: "Practical prep: Artwork file types",
    paragraphs: [
      "This resource explains artwork file types for people preparing files before a Prints Empire enquiry.",
      "The live form upload accepts JPEG, PNG and PDF only. AI, PSD, SVG and ZIP files need a separately arranged handoff if requested — they are not accepted by this webpage form.",
    ],
  },
  {
    id: "why",
    title: "Why Artwork file types changes print conversations",
    paragraphs: [
      "Treat the file as a concrete prep checkpoint in your artwork pipeline before you ask for a quotation. Unclear files create back-and-forth that delays sampling decisions.",
      "A short, specific checklist beats a generic “high quality artwork” claim.",
    ],
  },
  {
    id: "steps",
    title: "Step-by-step for Artwork file types",
    list: [
      "Define what “done” means for the artwork.",
      "Produce a proof the enquiry form can accept: JPEG, PNG or PDF.",
      "Name versions clearly.",
      "List open questions in the notes field without pasting private URLs.",
    ],
  },
  {
    id: "checks",
    title: "Preflight checks for Artwork file types before you upload",
    list: [
      "Keep the final print size in mind, not only screen zoom.",
      "Make transparent areas intentional, especially in PNG files.",
      "Outline or flatten text when your process requires it.",
      "Flatten effects if they rely on live editability the printer will not see.",
      "Include the design version and placement in the filename.",
    ],
  },
  {
    id: "scenario",
    title: "Planning scenario: Artwork file types",
    paragraphs: [
      "Hypothetical planning example, not a real Prints Empire order: a reseller in Rawalpindi replaces a low-resolution phone photo with a file prepared at final print size and marks transparent areas explicitly.",
    ],
  },
  {
    id: "mistakes",
    title: "Mistakes to avoid with Artwork file types",
    list: [
      "Uploading unfinished drafts as finals.",
      "Omitting placement context.",
      "Assuming the website form can accept every proprietary format.",
    ],
  },
  {
    id: "pe-status",
    title: "Capability boundary",
    paragraphs: [
      "This page is educational decision support. It does not certify lab results, cure settings, stock availability, or commercial terms. Production options are confirmed for your brief in a written quotation.",
    ],
  },
  {
    id: "next",
    title: "Next step after reviewing Artwork file types",
    paragraphs: [
      "When you are ready, continue to the enquiry form with garment category, approximate quantity, delivery city, and artwork status. Keep page context PE-PF-09-001 in your notes so the team knows which guide you used.",
      "For multi-city teams, name the approval location and delivery location separately when they differ.",
    ],
  },
];

function JumpLinks({ links }: { links: Array<{ id: string; title: string }> }) {
  return (
    <nav className="flex flex-wrap gap-2" aria-label="On this page">
      {links.map((link) => (
        <a
          key={link.id}
          href={`#${link.id}`}
          className="rounded-full border border-[#dce2e8] bg-white px-3 py-1.5 text-sm font-semibold text-[#14243a] hover:border-[#14243a]"
        >
          {link.title}
        </a>
      ))}
    </nav>
  );
}

function ArticleSection({
  id,
  title,
  paragraphs,
  list,
}: {
  id: string;
  title: string;
  paragraphs?: string[];
  list?: string[];
}) {
  return (
    <article id={id} className="product-panel scroll-mt-32">
      <h2>{title}</h2>
      {paragraphs?.map((paragraph) => (
        <p key={paragraph} className="reading">
          {paragraph}
        </p>
      ))}
      {list && (
        <ul className="content-list mt-3 space-y-2 pl-5 text-[#526171]">
          {list.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}
    </article>
  );
}

function CustomTshirtPrintingPage() {
  const pageCode = "PE-PF-02-004";
  const quote = quoteHref(
    "Custom t-shirt printing",
    "Not sure — ask the team",
    pageCode,
  );
  const wa = buildWhatsAppUrl({
    type: "product-enquiry",
    about: "Custom t-shirt printing",
  });
  const jumpLinks = CUSTOM_TSHIRT_SECTIONS.map(({ id, title }) => ({ id, title }));

  return (
    <main className="bg-[#f7f4ef]">
      <Breadcrumb section="Printing Services" pageTitle="Custom t-shirt printing" />
      <header className="page-hero page-hero--split container">
        <div className="page-hero__copy">
          <p className="section-eyebrow">Printing service</p>
          <h1>Custom t-shirt printing for brands, teams and events</h1>
          <p className="lead">
            Plan a custom t-shirt order around garment choice, artwork, placement
            and quantity — then request a written quotation. Decoration method is
            confirmed for your brief, not assumed from a website list.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href={quote} className="btn btn--primary">
              Get a Quote
            </Link>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn--accent">
              WhatsApp
            </a>
          </div>
        </div>
        <div className="page-hero__visual page-hero__visual--film">
          <div className="hero-film">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="hero-film__media"
              src="/media/apparel/derivatives/apparel-detail-fabric-w480.webp"
              alt="Illustrative close-up of garment fabric and a soft left-chest print area"
            />
          </div>
          <p className="caption mt-2">
            Illustrative detail — not a tested fabric or print result.
          </p>
        </div>
      </header>

      <section className="container pb-8" aria-labelledby="ordering-steps-heading">
        <h2 id="ordering-steps-heading" className="font-display text-2xl font-bold text-[#14243a]">
          How ordering works
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {[
            ["1", "Decide the brief", "Garment, artwork, placements, quantity band and delivery city."],
            ["2", "Request a quotation", "Submit the form with context from this page, or use WhatsApp."],
            ["3", "Review the written quote", "Confirmed options and scope arrive after we review your enquiry."],
          ].map(([step, title, description]) => (
            <article key={step} className="product-panel">
              <p className="section-eyebrow">Step {step}</p>
              <h3 className="font-display text-lg font-bold text-[#14243a]">{title}</h3>
              <p className="muted m-0">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container pb-8">
        <JumpLinks links={jumpLinks} />
      </section>

      <section className="product-details container">
        {CUSTOM_TSHIRT_SECTIONS.map((section) => (
          <ArticleSection key={section.id} {...section} />
        ))}
        <article className="product-panel">
          <h2>Continue with your brief</h2>
          <p className="muted">
            The form can carry a garment-led enquiry. You can mark the quantity
            as approximate or “not sure yet” and add artwork context in the notes.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href={quote} className="btn btn--primary">
              Continue with my brief
            </Link>
            <Link href="/resources/artwork-file-types" className="btn btn--outline">
              Artwork file types
            </Link>
            <Link href="/tools/artwork-preflight-checklist" className="btn btn--outline">
              Artwork preflight checklist
            </Link>
          </div>
        </article>
      </section>

      <ClientLogosStrip />
      <ReviewsSection />
      <FaqSection
        faqs={[
          {
            q: "Do I need to choose DTF or screen printing before I enquire?",
            a: "No. Share the artwork, garment, approximate quantity, size mix and placements. The method is confirmed for your brief in the written quotation.",
          },
          {
            q: "What information should I prepare?",
            a: "Garment choice or use case, artwork status, placements, quantity band, size mix and delivery city.",
          },
          {
            q: "Is a delivery date confirmed when I submit the enquiry?",
            a: "No. A requested-by date is a request only; confirmed scope and timing arrive in the written quotation.",
          },
        ]}
      />
      <StudioContactCard />
    </main>
  );
}

function ArtworkFileTypesPage() {
  const pageCode = "PE-PF-09-001";
  const quote = quoteHref(
    "Artwork file types",
    "Not sure — ask the team",
    pageCode,
  );
  const jumpLinks = ARTWORK_FILE_SECTIONS.map(({ id, title }) => ({ id, title }));

  return (
    <main className="bg-[#f7f4ef]">
      <Breadcrumb section="Artwork & care" pageTitle="Artwork file types" />
      <header className="container py-8">
        <p className="section-eyebrow">Artwork &amp; care</p>
        <h1 className="font-display text-4xl font-bold text-[#14243a] md:text-5xl">
          Artwork file types — practical guide
        </h1>
        <p className="mt-3 max-w-[760px] text-lg leading-relaxed text-[#526171]">
          Prepare artwork files for a Prints Empire enquiry. The live form accepts
          JPEG, PNG and PDF only; other formats need a separately arranged handoff.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href={quote} className="btn btn--primary">
            Prepare a quotation
          </Link>
          <Link href="/tools/artwork-preflight-checklist" className="btn btn--outline">
            Use the preflight checklist
          </Link>
        </div>
      </header>

      <section className="container pb-8">
        <div className="product-panel border-l-4 border-l-[#ff7a24]">
          <h2>Accepted website upload formats</h2>
          <p className="muted">
            JPEG, PNG and PDF are accepted by the live enquiry form. AI, PSD, SVG
            and ZIP need a separately arranged handoff if requested.
          </p>
          <p className="m-0 text-sm font-semibold text-[#14243a]">
            Educational guidance — not a guarantee of stock, lab results or
            production methods unless separately confirmed.
          </p>
        </div>
      </section>

      <section className="container pb-8">
        <JumpLinks links={jumpLinks} />
      </section>

      <section className="product-details container">
        {ARTWORK_FILE_SECTIONS.map((section) => (
          <ArticleSection key={section.id} {...section} />
        ))}
        <article className="product-panel">
          <h2>Related resources</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/services/custom-t-shirt-printing" className="btn btn--outline">
              Custom t-shirt printing
            </Link>
            <Link href="/tools/artwork-preflight-checklist" className="btn btn--outline">
              Artwork preflight checklist
            </Link>
            <Link href="/tools/quote-prep-checklist-tool" className="btn btn--outline">
              Quote preparation checklist
            </Link>
          </div>
        </article>
      </section>

      <ClientLogosStrip />
      <ReviewsSection />
      <FaqSection
        faqs={[
          {
            q: "Which file types can I upload on the enquiry form?",
            a: "The live form accepts JPEG, PNG and PDF. AI, PSD, SVG and ZIP require a separately arranged handoff if requested.",
          },
          {
            q: "Should I send a private artwork URL in the notes?",
            a: "No. List open questions in the notes field without pasting private artwork URLs.",
          },
          {
            q: "Does this guide approve my artwork for production?",
            a: "No. It is educational decision support. Production scope and artwork suitability are confirmed for your brief in writing.",
          },
        ]}
      />
      <StudioContactCard />
    </main>
  );
}

function ArtworkPreflightPage() {
  return (
    <main className="bg-[#f7f4ef]">
      <Breadcrumb section="Tools" pageTitle="Artwork preflight checklist" />
      <header className="container py-8">
        <p className="section-eyebrow">Tool / resource</p>
        <h1 className="font-display text-4xl font-bold text-[#14243a] md:text-5xl">
          Artwork preflight checklist
        </h1>
        <p className="mt-3 max-w-[760px] text-lg leading-relaxed text-[#526171]">
          This checklist helps you organise inputs before a Prints Empire enquiry.
          Outputs are planning aids — not quotations, approvals, or production tickets.
        </p>
      </header>

      <section className="product-details container">
        <ArtworkPreflightTool />
        <article className="product-panel">
          <h2>Assumptions and limits</h2>
          <ul className="content-list space-y-2 pl-5 text-[#526171]">
            <li>Processing is local in your browser unless you submit an enquiry.</li>
            <li>No public price list or size chart is used as a hidden default.</li>
            <li>The enquiry form accepts JPEG, PNG and PDF only (default 5 MiB).</li>
            <li>Do not paste private artwork URLs into public fields.</li>
            <li>This tool does not check live stock or provide binding commercial terms.</li>
          </ul>
        </article>
        <article className="product-panel">
          <h2>How to use: Artwork preflight checklist</h2>
          <ol className="content-list space-y-2 pl-5 text-[#526171]">
            <li>Gather garment category, quantity band, city, artwork status and placements.</li>
            <li>Mark each item you have checked; add only non-sensitive session notes.</li>
            <li>Download a CSV or printable HTML copy for your records.</li>
            <li>Continue to an enquiry when you are ready; checklist completion is not approval.</li>
          </ol>
        </article>
        <article className="product-panel">
          <h2>Next step after reviewing the checklist</h2>
          <p className="muted">
            Continue with garment category, approximate quantity, delivery city,
            artwork status and any questions for the team.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href={quoteHref(
                "Artwork preflight checklist",
                "Not sure — ask the team",
                "PE-PF-12-004",
              )}
              className="btn btn--primary"
            >
              Request a quotation
            </Link>
            <Link href="/resources/artwork-file-types" className="btn btn--outline">
              Artwork file types
            </Link>
          </div>
        </article>
        <article className="product-panel">
          <h2>Related resources</h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/tools/quote-prep-checklist-tool" className="btn btn--outline">
              Quote preparation checklist
            </Link>
            <Link href="/services/custom-t-shirt-printing" className="btn btn--outline">
              Custom t-shirt printing
            </Link>
            <Link href="/resources/artwork-file-types" className="btn btn--outline">
              Artwork file types guide
            </Link>
          </div>
        </article>
      </section>

      <ClientLogosStrip />
      <ReviewsSection />
      <FaqSection
        faqs={[
          {
            q: "Does completing the checklist approve artwork?",
            a: "No. The checklist is a planning aid, not an artwork approval, production ticket or quotation.",
          },
          {
            q: "Are checklist answers sent to Prints Empire?",
            a: "No. Checklist processing stays in your browser unless you separately submit an enquiry.",
          },
          {
            q: "What file types does the enquiry form accept?",
            a: "JPEG, PNG and PDF. Other formats require a separately arranged handoff if requested.",
          },
        ]}
      />
      <StudioContactCard />
    </main>
  );
}

export function PrintServicePage({ path }: { path: string }) {
  const service = SERVICE_PAGES.find((item) => item.path === path);
  if (service) return <ServiceDetailPage service={service} />;
  if (path === "/services/custom-t-shirt-printing") {
    return <CustomTshirtPrintingPage />;
  }
  if (path === "/resources/artwork-file-types") {
    return <ArtworkFileTypesPage />;
  }
  if (path === "/tools/artwork-preflight-checklist") {
    return <ArtworkPreflightPage />;
  }
  return null;
}
