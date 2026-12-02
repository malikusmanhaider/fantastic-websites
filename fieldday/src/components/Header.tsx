"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/components/Store";

const LINKS = [["Home", "#"], ["Shop", "#shop"], ["Lookbook", "#lookbook"], ["Drops", "#gallery"], ["Reviews", "#reviews"]];

/** The header: links on wide screens, a full-screen menu on phones; a frosted backing once the page moves. */
export function Header() {
  const { count, setBagOpen } = useStore();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setSolid(scrollY > 40);
    on(); addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    lenis?.stop(); document.documentElement.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => { lenis?.start(); document.documentElement.style.overflow = ""; removeEventListener("keydown", esc); };
  }, [open]);

  return (
    <header className={`top${solid ? " solid" : ""}`}>
      <a className="brand" href="#">FIELD DAY<i>.</i></a>
      <nav aria-label="Main">
        {LINKS.map(([t, h], i) => <a key={t} href={h} aria-current={i === 0 ? "page" : undefined}>{t}</a>)}
      </nav>
      <div className="icons">
        <a href="#" aria-label="Account">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="10" r="3.2" /><path d="M6.5 18.2c1.4-2 3.3-3 5.5-3s4.1 1 5.5 3" /></svg>
        </a>
        <button type="button" className="bag" aria-label={`Bag, ${count} items`} onClick={() => setBagOpen(true)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></svg>
          <b>{count}</b>
        </button>
        <button type="button" className="menu-btn" aria-label={open ? "Close menu" : "Menu"} aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}><i /><i /></button>
      </div>
      <nav id="menu" className={`menu${open ? " open" : ""}`} aria-label="Menu" aria-hidden={!open}>
        {LINKS.map(([t, h]) => <a key={t} href={h} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>{t}</a>)}
        <p>New pieces every Friday · Small runs</p>
      </nav>
    </header>
  );
}

