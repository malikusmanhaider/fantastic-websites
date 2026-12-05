"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  buildWhatsAppUrl,
  EMAIL_ADDRESS,
  PHONE_DISPLAY,
  STUDIO_ADDRESS,
} from "@/data/printsempire";
import { ClientLogosStrip } from "@/components/SharedSections";

const TEAM = [
  {
    name: "Asad Ullah Izhar",
    role: "Founder",
    photo: "/images/team/asad-ullah-izhar.jpg",
    bio: "Founded Prints Empire to give clothing brands, teams and resellers in Pakistan reliable blank garments and consistent print quality.",
    linkedin: "https://www.linkedin.com/in/asad-ullah-izhar-18954b138/",
  },
  {
    name: "Muhammad Ahmad",
    role: "Chief Executive Officer",
    photo: "/images/team/muhammad-ahmad.jpg",
    bio: "Leads operations, production scheduling, and nationwide partner accounts from our Islamabad studio.",
    linkedin: "https://www.linkedin.com/in/muhammad-ahmad-4b1546259/",
  },
  {
    name: "Shahid Bilal",
    role: "Managing Director",
    photo: "/images/team/shahid-bilal.jpg",
    bio: "Oversees garment sourcing, fabric GSM standards, DTF/screen/embroidery quality control, and dispatch.",
    linkedin: "https://pk.linkedin.com/in/muhammad-shahid-bilal-b36b1b446",
  },
];

export default function ContactPage() {
  const [name, setName] = useState("");
  const [replyMethod, setReplyMethod] = useState("WhatsApp");
  const [contactDetail, setContactDetail] = useState("");
  const [topic, setTopic] = useState("General enquiry");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const mailtoLink = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
    `Prints Empire: ${topic}`,
  )}&body=${encodeURIComponent(
    `Name: ${name}\nPreferred reply method: ${replyMethod}\nContact details: ${contactDetail}\nTopic: ${topic}\n\n${message}`,
  )}`;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    window.location.href = mailtoLink;
    setSubmitted(true);
  };

  return (
    <div className="bg-[var(--color-bg-warm,#f7f4ef)]">
      {/* Breadcrumb */}
      <nav className="breadcrumb container" aria-label="Breadcrumb">
        <ol className="breadcrumb__list">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">Contact</li>
        </ol>
      </nav>

      {/* Compact Header */}
      <header className="page-header page-header--compact container">
        <p className="section-eyebrow">Contact</p>
        <h1>Contact Prints Empire</h1>
        <p className="lead">
          Reach our Islamabad production desk by WhatsApp, phone, email, or the enquiry form below. For order pricing, include your garment, quantity, and print placement.
        </p>
      </header>

      {/* Client Logos */}
      <ClientLogosStrip />

      {/* Contact Methods */}
      <section className="contact-methods container" aria-labelledby="contact-methods-heading">
        <p className="section-eyebrow">Direct channels</p>
        <h2 id="contact-methods-heading">Contact methods</h2>
        <div className="contact-methods__list">
          <article className="contact-method">
            <span className="contact-method__label">Fastest response</span>
            <h3>WhatsApp</h3>
            <p>
              Share garment preferences, mockups, or artwork files directly with our order desk.
            </p>
            <a
              href={buildWhatsAppUrl({
                type: "contact-page",
                customText: "Hello Prints Empire — I have a question from the contact page.",
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--accent btn--sm"
            >
              Message on WhatsApp
            </a>
          </article>

          <article className="contact-method">
            <span className="contact-method__label">Direct call</span>
            <h3>Phone</h3>
            <p>
              Speak with our team Monday to Saturday, 10:00 AM–10:00 PM PKT for urgent production queries.
            </p>
            <a
              href={`tel:${PHONE_DISPLAY.replace(/\s+/g, "")}`}
              className="btn btn--outline btn--sm"
            >
              Call {PHONE_DISPLAY}
            </a>
          </article>

          <article className="contact-method">
            <span className="contact-method__label">Written briefs</span>
            <h3>Email</h3>
            <p>
              Send vector artwork, PO details, or corporate uniform specifications for a written quotation.
            </p>
            <a href={`mailto:${EMAIL_ADDRESS}`} className="btn btn--outline btn--sm">
              Email {EMAIL_ADDRESS}
            </a>
          </article>
        </div>
      </section>

      {/* Two-Column Form + Business Information */}
      <section className="contact-page__layout container" aria-label="Message form and business info">
        <div className="contact-form-card">
          <h2>Send a message</h2>
          <p className="muted">
            Have a question before ordering? Send us a note or{" "}
            <Link href="/request-a-quote" className="font-semibold text-[var(--color-brand-navy)] underline">
              request a quote.
            </Link>
          </p>

          {submitted ? (
            <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-950">
              <p className="font-bold">Your email draft is ready, {name}.</p>
              <p className="mt-1">
                Your email app should open with your message. Review the draft and press Send so our team receives it. We can reply via <strong>{replyMethod}</strong> ({contactDetail || "your contact details"}) during business hours (Mon–Sat, 10:00 AM–10:00 PM PKT).
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a href={mailtoLink} className="btn btn--outline btn--sm">
                  Open email draft again
                </a>
                <a
                  href={buildWhatsAppUrl({
                    type: "contact-message",
                    about: `${topic} — ${name}`,
                    customText: `Hello Prints Empire, my name is ${name}. Topic: ${topic}. ${message}`,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--accent btn--sm"
                >
                  Send via WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage("");
                  }}
                  className="btn btn--ghost btn--sm"
                >
                  Send another message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="contact-form__grid">
                <div className="contact-form__field">
                  <label htmlFor="contact-name">Name *</label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="contact-form__field">
                  <label htmlFor="contact-reply-method">Preferred reply method</label>
                  <select
                    id="contact-reply-method"
                    value={replyMethod}
                    onChange={(e) => setReplyMethod(e.target.value)}
                  >
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="Email">Email</option>
                    <option value="Phone">Phone</option>
                  </select>
                </div>
                <div className="contact-form__field">
                  <label htmlFor="contact-detail">Email or phone number *</label>
                  <input
                    id="contact-detail"
                    type="text"
                    required
                    placeholder="+92 3XX XXXXXXX or you@domain.com"
                    value={contactDetail}
                    onChange={(e) => setContactDetail(e.target.value)}
                  />
                </div>
                <div className="contact-form__field">
                  <label htmlFor="contact-topic">Topic (optional)</label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                  >
                    <option value="General enquiry">General enquiry</option>
                    <option value="Custom t-shirts / hoodies">Custom t-shirts / hoodies</option>
                    <option value="Reseller / Print on Demand">Reseller / Print on Demand</option>
                    <option value="Corporate & team uniforms">Corporate &amp; team uniforms</option>
                    <option value="Artwork & file check">Artwork &amp; file check</option>
                    <option value="Visit Islamabad studio">Visit Islamabad studio</option>
                  </select>
                </div>
                <div className="contact-form__field contact-form__field--full">
                  <label htmlFor="contact-message">Message *</label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    placeholder="Tell us about your project, garment preferences, quantity or question..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>
              </div>

              <div className="contact-form__footer">
                <p className="contact-form__privacy">
                  By sending a message you agree to our{" "}
                  <Link href="/policies/privacy" className="underline">
                    Privacy Policy
                  </Link>
                  . We only use your contact details to reply to your enquiry.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <button type="submit" className="btn btn--primary">
                    Send Message
                  </button>
                  <Link href="/request-a-quote" className="btn btn--outline">
                    Request a quote
                  </Link>
                </div>
              </div>
            </form>
          )}
        </div>

        <aside className="contact-info-card">
          <h2>Business information</h2>
          <p className="muted">
            Visit our studio in Islamabad to inspect blank fabrics, GSM weights, and print samples.
          </p>

          <div className="contact-info__group">
            <p className="contact-info__label">Studio address</p>
            <p className="contact-info__value">{STUDIO_ADDRESS}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a
                href="https://maps.google.com/?q=Plot+24-B,+Makah+City+Center,+Main+PWD+Rd,+Islamabad,+44000,+Pakistan"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline btn--sm"
              >
                Open in maps
              </a>
              <Link href="/visit-islamabad" className="btn btn--ghost btn--sm">
                Visit location
              </Link>
            </div>
          </div>

          <div className="contact-info__group">
            <p className="contact-info__label">Opening hours</p>
            <p className="contact-info__value">
              Monday–Saturday: 10:00 AM–10:00 PM Asia/Karachi (PKT)
              <br />
              Sunday: Closed
            </p>
          </div>

          <div className="contact-info__group">
            <p className="contact-info__label">Direct contact</p>
            <p className="contact-info__value">
              Phone:{" "}
              <a href={`tel:${PHONE_DISPLAY.replace(/\s+/g, "")}`} className="underline">
                {PHONE_DISPLAY}
              </a>
              <br />
              Email:{" "}
              <a href={`mailto:${EMAIL_ADDRESS}`} className="underline">
                {EMAIL_ADDRESS}
              </a>
            </p>
          </div>
        </aside>
      </section>

      {/* Meet Our Team */}
      <section className="team-section container" aria-labelledby="team-heading">
        <p className="section-eyebrow">Leadership</p>
        <h2 id="team-heading">Meet Our Team</h2>
        <div className="team-section__grid">
          {TEAM.map((member) => (
            <article key={member.name} className="team-card">
              <div className="team-card__photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={member.photo} alt={member.name} loading="lazy" />
              </div>
              <div>
                <h3>{member.name}</h3>
                <p className="team-card__role">{member.role}</p>
              </div>
              <p className="team-card__bio">{member.bio}</p>
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost btn--sm w-fit"
              >
                LinkedIn
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Connect With Us */}
      <section className="container pb-10" aria-labelledby="connect-heading">
        <div className="product-panel">
          <p className="section-eyebrow">Social channels</p>
          <h2 id="connect-heading">Connect with us</h2>
          <p className="muted mb-4">
            Follow Prints Empire for production reels, print-on-demand updates, and fresh drops.
          </p>
          <div className="social-links">
            <a
              href="https://www.facebook.com/printsempire786/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-links__item"
            >
              Facebook
            </a>
            <a
              href="https://www.instagram.com/printsempire786/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-links__item"
            >
              Instagram
            </a>
            <a
              href="https://www.tiktok.com/@printsempire786"
              target="_blank"
              rel="noopener noreferrer"
              className="social-links__item"
            >
              TikTok
            </a>
            <a
              href="https://www.youtube.com/@printsempire786"
              target="_blank"
              rel="noopener noreferrer"
              className="social-links__item"
            >
              YouTube
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

