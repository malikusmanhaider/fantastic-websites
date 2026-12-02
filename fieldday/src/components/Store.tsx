"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { byId } from "@/data/products";
import { ProductView } from "@/components/ProductView";
import { Bag } from "@/components/Bag";

/**
 * Everything the sections share: smooth scrolling, the bag (lines, the drawer) and the product view.
 * add() flies a copy of the picture into the bag icon. Connect checkout() in Bag.tsx to your shop.
 */
export type Line = { product: string; colour: string; size: string; qty: number };
type Opened = { product: string; colour: string; from: DOMRect | null } | null;
type Store = {
  lines: Line[]; count: number;
  add: (product: string, colour: string, size: string, from: HTMLElement | null) => void;
  setQty: (i: number, qty: number) => void;
  bagOpen: boolean; setBagOpen: (v: boolean) => void;
  openProduct: (product: string, colour: string, from: HTMLElement | null) => void;
};
const Ctx = createContext<Store | null>(null);
export const useStore = () => useContext(Ctx)!;

function flyToBag(from: HTMLElement, done: () => void) {
  const bag = document.querySelector(".bag");
  if (!bag || matchMedia("(prefers-reduced-motion: reduce)").matches) { done(); return; }
  const a = from.getBoundingClientRect(), b = bag.getBoundingClientRect();
  const fly = from.cloneNode(true) as HTMLElement;
  Object.assign(fly.style, { position: "fixed", left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px`, margin: "0", zIndex: "300", borderRadius: "20px", overflow: "hidden", pointerEvents: "none", transform: "none", opacity: "1" });
  document.body.appendChild(fly);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  gsap.timeline({ onComplete: () => { fly.remove(); done(); } })
    .to(fly, { x: dx, duration: 0.85, ease: "power1.inOut" }, 0)
    .to(fly, { y: dy, duration: 0.85, ease: "back.in(1.4)" }, 0)
    .to(fly, { scale: 0.06, rotation: 18, borderRadius: "50%", duration: 0.85, ease: "power2.in" }, 0);
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<Line[]>([{ product: "tee", colour: "bone", size: "M", qty: 1 }, { product: "hoodie", colour: "cobalt", size: "L", qty: 1 }]);
  const [bagOpen, setBagOpen] = useState(false);
  const [opened, setOpened] = useState<Opened>(null);
  const [note, setNote] = useState("");

  // smooth scrolling for the whole page, kept in step with ScrollTrigger
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.085 });
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  }, []);
  // no page scrolling under the product view or the bag
  useEffect(() => {
    const l = (window as unknown as { __lenis?: Lenis }).__lenis;
    if (opened || bagOpen) l?.stop(); else l?.start();
    document.documentElement.classList.toggle("locked", !!opened || bagOpen);
  }, [opened, bagOpen]);

  const add = useCallback((product: string, colour: string, size: string, from: HTMLElement | null) => {
    const done = () => {
      setLines((ls) => {
        const i = ls.findIndex((l) => l.product === product && l.colour === colour && l.size === size);
        if (i < 0) return [...ls, { product, colour, size, qty: 1 }];
        return ls.map((l, k) => (k === i ? { ...l, qty: l.qty + 1 } : l));
      });
      const bag = document.querySelector(".bag");
      if (bag) gsap.fromTo(bag, { scale: 1.35 }, { scale: 1, duration: 0.6, ease: "elastic.out(1, 0.4)" });
      setNote(`${byId(product).name}, ${size} is in your bag`); setTimeout(() => setNote(""), 2400);
    };
    if (from) flyToBag(from, done); else done();
  }, []);
  const setQty = useCallback((i: number, qty: number) => setLines((ls) => (qty <= 0 ? ls.filter((_, k) => k !== i) : ls.map((l, k) => (k === i ? { ...l, qty } : l)))), []);
  const openProduct = useCallback((product: string, colour: string, from: HTMLElement | null) => setOpened({ product, colour, from: from?.getBoundingClientRect() ?? null }), []);

  const count = lines.reduce((n, l) => n + l.qty, 0);
  return (
    <Ctx.Provider value={{ lines, count, add, setQty, bagOpen, setBagOpen, openProduct }}>
      {children}
      {opened ? <ProductView start={opened} onClose={() => setOpened(null)} /> : null}
      <Bag />
      <p className={`note${note ? " on" : ""}`} role="status" aria-live="polite">{note}</p>
    </Ctx.Provider>
  );
}

