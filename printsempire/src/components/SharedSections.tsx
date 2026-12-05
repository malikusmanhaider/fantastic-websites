"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import {
  CLIENT_LOGOS,
  EMAIL_ADDRESS,
  HOME_FAQS,
  PHONE_DISPLAY,
  REVIEWS,
  STUDIO_ADDRESS,
  buildWhatsAppUrl,
} from "@/data/printsempire";

export interface FaqItem {
  q: string;
  a: string;
}

export function ClientLogosStrip() {
  return (
    <div className="section section--band-white">
      <section className="logo-slider" aria-label="Clients we have worked with">
        <p className="logo-slider__eyebrow section-eyebrow">Clients we have worked with</p>
        <div className="logo-slider__track-wrapper">
          <ul className="logo-slider__track">
            {CLIENT_LOGOS.map((logo) => (
              <li key={logo.src} className="logo-slider__item">
                <img
                  src={logo.src}
                  alt={logo.name}
                  width={160}
                  height={72}
                  loading="lazy"
                  decoding="async"
                />
              </li>
            ))}
          </ul>
          <ul className="logo-slider__track" aria-hidden="true">
            {CLIENT_LOGOS.map((logo) => (
              <li key={`dup-${logo.src}`} className="logo-slider__item">
                <img
                  src={logo.src}
                  alt=""
                  width={160}
                  height={72}
                  loading="lazy"
                  decoding="async"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

export function ReviewsSection() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [expandedMap, setExpandedMap] = useState<Record<string, boolean>>({});

  const scrollByCard = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 420, behavior: "smooth" });
  };

  const toggleExpand = (id: string) => {
    setExpandedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="section section--band-warm" id="reviews">
      <section
        className="review-section review-section--homepage"
        aria-labelledby="reviews-heading"
      >
        <div className="review-section__head">
          <div>
            <p className="section-eyebrow">Customer feedback</p>
            <h2 id="reviews-heading">What customers say</h2>
            <p className="review-section__meta muted">
              <span className="review-stars" aria-label="5 out of 5 stars">
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
                <span>★</span>
              </span>{" "}
              <span>5.0 from 89 Google reviews</span>
            </p>
          </div>
          <div className="review-section__actions">
            <div className="review-slider__controls">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                className="review-slider__nav"
                aria-label="Previous reviews"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                className="review-slider__nav"
                aria-label="Next reviews"
              >
                ›
              </button>
            </div>
            <a
              className="btn btn--ghost"
              href="https://g.page/r/Cayqv8c5EtZfEAE/review"
              target="_blank"
              rel="noopener noreferrer"
            >
              View on Google
            </a>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="review-scroller"
          tabIndex={0}
          aria-label="Google reviews"
        >
          {REVIEWS.map((review) => {
            const isLong = review.text.length > 185;
            const isExpanded = !!expandedMap[review.id];
            const displayText =
              isLong && !isExpanded ? `${review.text.slice(0, 182).trimEnd()}…` : review.text;

            return (
              <blockquote key={review.id} className="review-card">
                <span className="review-stars" aria-label="5 out of 5 stars">
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                  <span>★</span>
                </span>
                <p className="review-card__text">{displayText}</p>
                {isLong && (
                  <button
                    type="button"
                    onClick={() => toggleExpand(review.id)}
                    className="review-card__more"
                    aria-expanded={isExpanded}
                  >
                    {isExpanded ? "Show less" : "Read full review"}
                  </button>
                )}
                <footer className="review-card__meta">
                  <cite>{review.author}</cite>
                  <span className="caption"> · {review.date}</span>
                  <span className="caption"> · Google</span>
                </footer>
              </blockquote>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export function FaqSection({
  faqs = HOME_FAQS,
  onOpenQuote,
}: {
  faqs?: FaqItem[];
  onOpenQuote?: () => void;
}) {
  const [query, setQuery] = useState("");
  const filteredFaqs = faqs.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q);
  });

  return (
    <section
      className="faq-section faq-section--stack"
      aria-labelledby="faqs-heading"
      id="faqs"
    >
      <div className="faq-section__head">
        <h2 id="faqs-heading">Frequently asked questions</h2>
        <p className="muted faq-section__lede">
          Answers about garments, printing methods, artwork and how an enquiry becomes a written quotation.
        </p>
      </div>

      <div className="faq-section__main">
        <div className="faq-search">
          <label htmlFor="faq-search-input">Search questions</label>
          <div className="faq-search__row">
            <input
              id="faq-search-input"
              type="search"
              placeholder="Type a keyword"
              autoComplete="off"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <p className="caption faq-search__count" aria-live="polite">
            {filteredFaqs.length} {filteredFaqs.length === 1 ? "question" : "questions"}
          </p>
        </div>

        <div className="faq-list" id="faqs-list">
          {filteredFaqs.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>
                <span className="faq-item__question">{item.q}</span>
                <span className="faq-item__marker" aria-hidden="true" />
              </summary>
              <div className="faq-answer reading">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>

        <div className="faq-section__prompt">
          <h3>Still have a question?</h3>
          <p>
            Tell us the garment, approximate quantity and delivery city. We confirm the job in a written quotation.
          </p>
          <div className="action-group" role="group" aria-label="Question follow-up">
            {onOpenQuote ? (
              <button type="button" onClick={onOpenQuote} className="btn btn--primary">
                Get a Quote
              </button>
            ) : (
              <Link className="btn btn--primary" href="/enquire">
                Get a Quote
              </Link>
            )}
            <a
              className="btn btn--accent"
              href={buildWhatsAppUrl({
                customText: "Hello Prints Empire — I have a question about custom apparel.",
              })}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StudioContactCard({ onOpenQuote }: { onOpenQuote?: () => void }) {
  const [copied, setCopied] = useState<"phone" | "email" | null>(null);

  const handleCopy = async (kind: "phone" | "email", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(kind);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <section
      className="contact-section contact-section--full-contact"
      aria-labelledby="studio-contact-heading"
      id="contact"
    >
      <div className="contact-section__layout">
        <div className="contact-section__media">
          <figure className="media-frame">
            <img
              src="/media/apparel/derivatives/apparel-contact-desk-w480.webp"
              alt="Illustrative folded apparel and blank planning paper on a warm desk"
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
            />
            <figcaption className="caption">
              Illustrative planning composition — not a customer project photo.
            </figcaption>
          </figure>
        </div>

        <div className="contact-section__copy">
          <div className="mb-2 text-[#14243a]" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 17h4l2-5V7H5v5h4z" />
              <path d="M15 17h4l2-5V7h-8v5h4z" />
            </svg>
          </div>
          <h2 id="studio-contact-heading">Let’s discuss your order</h2>
          <p className="muted">
            Tell us the product, quantity, delivery city and artwork. We reply with a written quotation. This page does not place an order.
          </p>

          <div className="action-group contact-section__actions" role="group" aria-label="Contact actions">
            {onOpenQuote ? (
              <button type="button" onClick={onOpenQuote} className="btn btn--primary">
                Get a Quote
              </button>
            ) : (
              <Link className="btn btn--primary" href="/enquire">
                Get a Quote
              </Link>
            )}
            <a
              className="btn btn--accent"
              href={buildWhatsAppUrl({
                customText: "Hello Prints Empire — I would like to enquire about an order.",
              })}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <a className="btn btn--ghost" href="tel:+923397002222">
              {PHONE_DISPLAY}
            </a>
            <a className="btn btn--ghost" href={`mailto:${EMAIL_ADDRESS}`}>
              {EMAIL_ADDRESS}
            </a>
          </div>

          <div className="contact-section__meta">
            <p className="contact-section__address">
              <a
                href="https://maps.google.com/?q=Plot+24-B,+Makah+City+Center,+Main+PWD+Rd,+Islamabad,+44000,+Pakistan"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>{STUDIO_ADDRESS} · Open in maps</span>
              </a>
            </p>
            <p className="caption">
              Hours: Monday–Saturday: 10:00 AM–10:00 PM Asia/Karachi; Sunday: Closed
            </p>
            <div className="contact-section__copy-row">
              <button
                type="button"
                onClick={() => handleCopy("phone", PHONE_DISPLAY)}
                className="btn btn--ghost btn--sm"
              >
                {copied === "phone" ? "Phone copied ✓" : "Copy phone"}
              </button>
              <button
                type="button"
                onClick={() => handleCopy("email", EMAIL_ADDRESS)}
                className="btn btn--ghost btn--sm"
              >
                {copied === "email" ? "Email copied ✓" : "Copy email"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
