import React from "react";
import Link from "next/link";
import {
  buildWhatsAppUrl,
  EMAIL_ADDRESS,
  PHONE_DISPLAY,
  STUDIO_ADDRESS,
} from "@/data/printsempire";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          {/* Col 1: Brand & Contact */}
          <div className="site-footer__brand">
            <Link href="/" className="site-footer__logo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/pe-icon.jpg" alt="Prints Empire" />
              <span className="site-footer__logo-text">
                <span style={{ color: "var(--color-brand-orange, #ff7a24)" }}>PRINTS</span>{" "}
                <span style={{ color: "#ffffff" }}>EMPIRE</span>
              </span>
            </Link>
            <p className="site-footer__blurb">
              Custom apparel printing for brands, teams and businesses in Pakistan. Request a written quotation — preferences on this site are not stock or delivery promises.
            </p>
            <div className="site-footer__contact-list">
              <a
                href={`tel:${PHONE_DISPLAY.replace(/\s+/g, "")}`}
                className="site-footer__contact-item"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>{PHONE_DISPLAY}</span>
              </a>
              <a
                href={buildWhatsAppUrl({
                  customText: "Hello Prints Empire — I would like to enquire.",
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__contact-item"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.1.55 4.15 1.6 5.96L0 24l6.24-1.64a11.9 11.9 0 0 0 5.82 1.49h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.25-6.2-3.51-8.41ZM12.07 21.84h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.22-3.7.97.99-3.6-.24-.37a9.9 9.9 0 0 1-1.52-5.28c0-5.48 4.46-9.94 9.95-9.94 2.66 0 5.15 1.03 7.03 2.91a9.88 9.88 0 0 1 2.91 7.03c0 5.48-4.46 9.94-9.95 9.94Zm5.45-7.45c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.87 1.22 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
                </svg>
                <span>WhatsApp</span>
              </a>
              <a href={`mailto:${EMAIL_ADDRESS}`} className="site-footer__contact-item">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>{EMAIL_ADDRESS}</span>
              </a>
            </div>
            <div className="site-footer__social">
              <p className="site-footer__label">Follow Prints Empire</p>
              <div className="social-links social-links--dark">
                <a
                  href="https://www.facebook.com/printsempire786/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="social-links__item"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/printsempire786/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="social-links__item"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="https://www.tiktok.com/@printsempire786"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                  className="social-links__item"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                  </svg>
                </a>
                <a
                  href="https://www.youtube.com/@printsempire786"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="social-links__item"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Products & Services */}
          <div className="site-footer__col">
            <p className="site-footer__label">Products &amp; Services</p>
            <ul className="site-footer__links site-footer__links--catalog">
              <li>
                <Link href="/products-and-services">All Products &amp; Services</Link>
              </li>
              <li>
                <Link href="/services/custom-t-shirt-printing">Custom t-shirt printing</Link>
              </li>
              <li>
                <Link href="/apparel/round-neck-t-shirts">Round neck t-shirts</Link>
              </li>
              <li>
                <Link href="/services/dtf-printing">DTF printing</Link>
              </li>
              <li>
                <Link href="/services/sublimation-printing">Sublimation printing</Link>
              </li>
              <li>
                <Link href="/brands/clothing-brand-printing">Clothing brands</Link>
              </li>
              <li>
                <Link href="/reseller">Reseller</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Company */}
          <div className="site-footer__col site-footer__col--company">
            <p className="site-footer__label">Company</p>
            <ul className="site-footer__links">
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/how-to-order">How to order</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
              <li>
                <Link href="/tools/artwork-preflight-checklist">Artwork help</Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Visit & Hours */}
          <div className="site-footer__col">
            <p className="site-footer__label">Visit &amp; Hours</p>
            <div className="site-footer__visit">
              <div className="site-footer__visit-row">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <div>
                  <div>{STUDIO_ADDRESS}</div>
                  <Link href="/visit-islamabad">Visit location</Link>
                </div>
              </div>
              <div className="site-footer__visit-row">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect width="18" height="18" x="3" y="4" rx="2" />
                  <line x1="16" x2="16" y1="2" y2="6" />
                  <line x1="8" x2="8" y1="2" y2="6" />
                  <line x1="3" x2="21" y1="10" y2="10" />
                </svg>
                <div>
                  Monday–Saturday: 10:00 AM–10:00 PM Asia/Karachi; Sunday: Closed
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© 2026 Prints Empire</span>
          <div className="site-footer__policies">
            <Link href="/policies/privacy">Privacy Policy</Link>
            <Link href="/policies/terms">Terms &amp; Conditions</Link>
            <Link href="/policies/returns-and-reprints">Returns &amp; Reprints</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
