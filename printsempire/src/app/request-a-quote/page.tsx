"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, ChevronRight, Upload } from "lucide-react";
import {
  buildWhatsAppUrl,
  CATALOG,
  EMAIL_ADDRESS,
  PAKISTAN_CITIES,
  PHONE_DISPLAY,
} from "@/data/printsempire";
import { ClientLogosStrip, StudioContactCard } from "@/components/SharedSections";

const SORTED_CATALOG = [...CATALOG].sort((a, b) => a.name.localeCompare(b.name));
const ENQUIRY_TYPES = [
  "General quotation",
  "Product enquiry",
  "Bulk order",
  "Group / institution order",
  "Sample information",
  "Brand / reseller",
];

function QuoteInner() {
  const params = useSearchParams();

  const requestedProduct = params.get("product");
  const initialEnquiryType =
    ENQUIRY_TYPES.find((type) => type === params.get("type")) ||
    (requestedProduct ? "Product enquiry" : "General quotation");
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [enquiryType, setEnquiryType] = useState(initialEnquiryType);
  const [product, setProduct] = useState(params.get("product") || SORTED_CATALOG[0].name);
  const [method, setMethod] = useState(params.get("method") || "DTF printing");
  const [qtyMode, setQtyMode] = useState(params.get("qty") || "25–99");
  const [city, setCity] = useState(params.get("city") || "Islamabad");
  const [neededBy, setNeededBy] = useState("");
  const [notes, setNotes] = useState(params.get("notes") || "");
  const [artworkName, setArtworkName] = useState("");

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [contactPref, setContactPref] = useState<"WhatsApp" | "Phone" | "Email">("WhatsApp");
  const [contactValue, setContactValue] = useState("");
  const [consent, setConsent] = useState(true);

  const waLink = buildWhatsAppUrl({
    type: enquiryType,
    about: product,
    method,
    qty: qtyMode,
    city,
  });

  const mailtoLink = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
    `Prints Empire Quote: ${product} (${qtyMode})`,
  )}&body=${encodeURIComponent(
    `Enquiry type: ${enquiryType}\nName: ${name || "Customer"}\nCompany: ${company || "-"}\nProduct: ${product}\nMethod: ${method}\nQuantity: ${qtyMode}\nCity: ${city}\nRequired by: ${neededBy || "Flexible"}\nContact (${contactPref}): ${contactValue}\nNotes: ${notes || "-"}\nArtwork file to attach: ${artworkName || "None selected"}\n\nPlease attach the artwork file to this email before sending, if applicable.`,
  )}`;

  const handleQuoteSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    window.location.href = mailtoLink;
    setStep(3);
  };

  return (
    <div className="bg-[#f7f4ef]">
      <div className="mx-auto max-w-[1240px] px-4 pb-12 pt-8 lg:px-6">
        <nav className="flex items-center gap-1.5 text-xs font-semibold text-[#526171]">
          <Link href="/" className="hover:text-[#14243a]">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-[#14243a]">Request a quotation</span>
        </nav>

        <p className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-[#ff7a24]">
          Enquiry
        </p>
        <h1 className="mt-1 font-display text-4xl font-bold text-[#14243a]">
          Request a quotation
        </h1>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Form */}
          <div className="rounded-[24px] border border-[#dce2e8] bg-white p-6 shadow-sm md:p-8 lg:col-span-8">
            {step < 3 && (
              <div className="mb-6">
                <div className="flex items-center justify-between text-xs font-bold text-[#14243a]">
                  <span>Your brief</span>
                  <span className="text-[#526171]">
                    Step {step} of 2 — no account required
                  </span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#f0ebe3]">
                  <div
                    className="h-full rounded-full bg-[#ff7a24] transition-all duration-300"
                    style={{ width: step === 1 ? "50%" : "100%" }}
                  />
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#14243a]">
                      Enquiry type
                    </label>
                    <select
                      value={enquiryType}
                      onChange={(e) => setEnquiryType(e.target.value)}
                      className="w-full rounded-xl border border-[#dce2e8] bg-[#f7f4ef] px-3.5 py-2.5 text-sm text-[#14243a]"
                    >
                      {ENQUIRY_TYPES.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#14243a]">
                      Product / service *
                    </label>
                    <select
                      value={product}
                      onChange={(e) => setProduct(e.target.value)}
                      className="w-full rounded-xl border border-[#dce2e8] bg-[#f7f4ef] px-3.5 py-2.5 text-sm text-[#14243a]"
                    >
                      {!SORTED_CATALOG.some((item) => item.name === product) && (
                        <option value={product}>{product}</option>
                      )}
                      {SORTED_CATALOG.map((c) => (
                        <option key={c.id} value={c.name}>{c.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#14243a]">
                      Printing method
                    </label>
                    <select
                      value={method}
                      onChange={(e) => setMethod(e.target.value)}
                      className="w-full rounded-xl border border-[#dce2e8] bg-[#f7f4ef] px-3.5 py-2.5 text-sm text-[#14243a]"
                    >
                      {[
                        "DTF printing",
                        "Screen printing",
                        "Embroidery",
                        "Sublimation printing",
                        "UV DTF sticker",
                        "Not sure — ask the team",
                      ].map((m) => (
                        <option key={m} value={m}>{m}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#14243a]">
                      Approximate quantity
                    </label>
                    <input
                      type="text"
                      value={qtyMode}
                      onChange={(e) => setQtyMode(e.target.value)}
                      placeholder="e.g. 50 pieces"
                      className="w-full rounded-xl border border-[#dce2e8] bg-[#f7f4ef] px-3.5 py-2.5 text-sm text-[#14243a]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#14243a]">
                      Delivery city *
                    </label>
                    <input
                      list="pe-cities"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full rounded-xl border border-[#dce2e8] bg-[#f7f4ef] px-3.5 py-2.5 text-sm text-[#14243a]"
                    />
                    <datalist id="pe-cities">
                      {PAKISTAN_CITIES.map((c) => (
                        <option key={c} value={c} />
                      ))}
                    </datalist>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#14243a]">
                      Required-by date (optional)
                    </label>
                    <input
                      type="date"
                      value={neededBy}
                      onChange={(e) => setNeededBy(e.target.value)}
                      className="w-full rounded-xl border border-[#dce2e8] bg-[#f7f4ef] px-3.5 py-2.5 text-sm text-[#14243a]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#14243a]">
                    Notes (optional)
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Fabric GSM, colour preference, print sizes or neck labels..."
                    className="w-full rounded-xl border border-[#dce2e8] bg-[#f7f4ef] p-3.5 text-sm text-[#14243a]"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#14243a]">
                    Artwork (JPEG, PNG or PDF · max ~5 MB · optional)
                  </label>
                  <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-[#14243a]/40 bg-[#f7f4ef] p-4 text-xs font-semibold text-[#14243a] hover:border-[#ff7a24]">
                    <Upload className="h-4 w-4 text-[#ff7a24]" />
                    <span>{artworkName || "Choose artwork file (optional)"}</span>
                    <input
                      type="file"
                      accept=".jpg,.jpeg,.png,.pdf"
                      className="hidden"
                      onChange={(e) => setArtworkName(e.target.files?.[0]?.name || "")}
                    />
                  </label>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="btn btn--primary"
                  >
                    Continue
                  </button>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-bold text-[#14243a] underline hover:text-[#ff7a24]"
                  >
                    Or start a WhatsApp chat without submitting this form
                  </a>
                </div>
              </div>
            )}

            {step === 2 && (
              <form
                onSubmit={handleQuoteSubmit}
                className="space-y-4"
              >
                <div className="rounded-xl bg-[#f0ebe3] p-4 text-xs">
                  <p className="font-bold uppercase tracking-wider text-[#526171]">
                    Selected for this enquiry
                  </p>
                  <p className="mt-1 font-bold text-[#14243a]">
                    {product} · {method} · Qty: {qtyMode} · {city}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#14243a]">
                      Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full rounded-xl border border-[#dce2e8] bg-[#f7f4ef] px-3.5 py-2.5 text-sm text-[#14243a]"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#14243a]">
                      Company / brand (optional)
                    </label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Brand or organisation"
                      className="w-full rounded-xl border border-[#dce2e8] bg-[#f7f4ef] px-3.5 py-2.5 text-sm text-[#14243a]"
                    />
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs font-bold text-[#14243a]">
                    Preferred contact method
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {(["WhatsApp", "Phone", "Email"] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setContactPref(m)}
                        className={`cursor-pointer rounded-xl border px-4 py-2 text-xs font-semibold ${
                          contactPref === m
                            ? "border-[#14243a] bg-[#14243a] text-white"
                            : "border-[#dce2e8] bg-[#f7f4ef] text-[#14243a]"
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold text-[#14243a]">
                    {contactPref === "Email" ? "Email address *" : `${contactPref} number *`}
                  </label>
                  <input
                    required
                    type={contactPref === "Email" ? "email" : "tel"}
                    value={contactValue}
                    onChange={(e) => setContactValue(e.target.value)}
                    placeholder={contactPref === "Email" ? "you@example.com" : "03XX XXXXXXX"}
                    className="w-full rounded-xl border border-[#dce2e8] bg-[#f7f4ef] px-3.5 py-2.5 text-sm text-[#14243a]"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-[#526171]">
                  <input
                    type="checkbox"
                    required
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-0.5 accent-[#14243a]"
                  />
                  <span>
                    I agree to be contacted about this enquiry using the details provided.
                  </span>
                </label>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="btn btn--outline"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="btn btn--primary"
                  >
                    Open email draft
                  </button>
                </div>
              </form>
            )}

            {step === 3 && (
              <div className="py-6 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#166534]" />
                <h2 className="mt-4 font-display text-2xl font-bold text-[#14243a]">
                  Your email draft is ready
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#526171]">
                  Your email app should open with the brief for <strong>{product}</strong> ({qtyMode}, {city}). Review it and press Send so our team receives it. If you selected artwork, attach the file to the email manually.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--accent"
                  >
                    Send via WhatsApp
                  </a>
                  <a href={mailtoLink} className="btn btn--primary">
                    Send via Email
                  </a>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="btn btn--outline"
                  >
                    New enquiry
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right Direct Contact Card */}
          <aside className="lg:col-span-4">
            <div className="rounded-[24px] border border-[#dce2e8] bg-white p-6 shadow-sm">
              <h2 className="font-display text-lg font-bold text-[#14243a]">
                Or contact us directly
              </h2>
              <p className="mt-1.5 text-sm text-[#526171]">
                Need an immediate answer on GSM stock or turnaround?
              </p>
              <div className="mt-5 space-y-3 text-sm">
                <p className="font-bold text-[#14243a]">{PHONE_DISPLAY}</p>
                <p className="text-[#526171]">{EMAIL_ADDRESS}</p>
                <p className="text-xs text-[#526171]">
                  Mon–Sat: 10:00 AM–10:00 PM PKT
                </p>
              </div>
              <a
                href={waLink}
                target="_blank"
                rel="noreferrer"
                className="btn btn--accent mt-5 w-full text-sm"
              >
                WhatsApp Enquiry
              </a>
            </div>
          </aside>
        </div>
      </div>

      <ClientLogosStrip />
      <StudioContactCard />
    </div>
  );
}

export default function RequestAQuotePage() {
  return (
    <Suspense fallback={null}>
      <QuoteInner />
    </Suspense>
  );
}

