"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CATALOG,
  CATALOG_CATEGORIES,
  buildWhatsAppUrl,
  type CatalogItem,
} from "@/data/printsempire";

function slugifyId(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function ProductsAndServicesPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    const q = params.get("q");
    if (cat && (CATALOG_CATEGORIES as readonly string[]).includes(cat)) {
      setCategory(cat);
    }
    if (q) {
      setQuery(q);
    }
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CATALOG.filter((item) => {
      const matchesCategory = category === "All" || item.category === category;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  const groupedCategories = useMemo(() => {
    const groups = new Map<string, CatalogItem[]>();
    for (const cat of CATALOG_CATEGORIES) {
      if (cat === "All") continue;
      const items = filtered.filter((item) => item.category === cat);
      if (items.length > 0) {
        groups.set(cat, items);
      }
    }
    return Array.from(groups.entries());
  }, [filtered]);

  return (
    <div className="container product-directory-page">
      <header className="page-header page-header--text">
        <h1>All Products &amp; Services</h1>
        <p className="lead">
          Explore our products and printing services. Choose an option to view
          details and available real product photos.
        </p>
      </header>

      <div className="product-directory">
        <form
          className="directory-controls"
          role="search"
          onSubmit={(e) => e.preventDefault()}
        >
          <label htmlFor="directory-search">Search products and services</label>
          <input
            id="directory-search"
            type="search"
            placeholder="Name or description"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <fieldset>
            <legend>Category</legend>
            <div className="directory-filters">
              {CATALOG_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={category === cat}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </fieldset>
        </form>

        <p className="directory-count" aria-live="polite" aria-atomic="true">
          {filtered.length} {filtered.length === 1 ? "result" : "results"}
        </p>

        <div className="directory-groups">
          {groupedCategories.map(([cat, items]) => {
            const headingId = `cat-${slugifyId(cat)}`;
            return (
              <section key={cat} aria-labelledby={headingId}>
                <h2 id={headingId}>{cat}</h2>
                <ul className="directory-grid list-plain">
                  {items.map((item) => (
                    <li key={item.id}>
                      <article className="directory-card">
                        <Link
                          className="directory-card__media"
                          href={item.href}
                        >
                          <figure className="cover-frame cover-frame--card">
                            <img
                              src={item.thumb || item.image}
                              width={512}
                              height={640}
                              alt={item.name}
                              decoding="async"
                              style={{
                                objectFit: "contain",
                                objectPosition: "50% 50%",
                              }}
                            />
                          </figure>
                          <h3>{item.name}</h3>
                        </Link>
                        <p>{item.shortDesc}</p>
                        <Link
                          className="btn btn--secondary"
                          href={item.href}
                        >
                          {item.kind === "service"
                            ? "View Service"
                            : "View Product"}
                        </Link>
                      </article>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>

      <section
        className="directory-assist"
        aria-labelledby="directory-assist-heading"
      >
        <h2 id="directory-assist-heading">
          Not sure which product or printing service you need?
        </h2>
        <div className="hero-actions">
          <Link
            className="btn btn--primary"
            href="/enquire?product=All+Products+%26+Services&qty=not-sure&qtyMode=unknown&type=product-enquiry"
          >
            Get a Quote
          </Link>
          <a
            className="btn btn--secondary"
            href={buildWhatsAppUrl({
              type: "product-enquiry",
              about: "All Products & Services",
            })}
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
