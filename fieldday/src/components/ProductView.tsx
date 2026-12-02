"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { PRODUCTS } from "@/data/products";
import { asset } from "@/lib/asset";
import { useStore } from "@/components/Store";
import { Details } from "@/components/Details";
import { Chevron } from "@/components/Chevron";

/**
 * The product view (like Hale's): the photograph flies out of the card you tapped into its own page, which
 * takes the colour of that photo's backdrop. ‹ › (or the arrow keys, or the thumbnails) switch piece: the
 * photo turns away and the next one comes round while the words roll over. Closing flies it back.
 */
type Props = { start: { product: string; colour: string; from: DOMRect | null }; onClose: () => void };

export function ProductView({ start, onClose }: Props) {
  const { add } = useStore();
  const root = useRef<HTMLDivElement>(null), photo = useRef<HTMLDivElement>(null), frame = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(PRODUCTS.findIndex((p) => p.id === start.product));
  const [colour, setColour] = useState(start.colour);
  const [size, setSize] = useState("M");
  const busy = useRef(true);
  const p = PRODUCTS[idx];

  // open: from the card that was tapped to its place on the page
  useLayoutEffect(() => {
    // a context, so a re-run (React's development double-run) starts from a clean slate
    const ctx = gsap.context(() => {
      const el = frame.current!, to = el.getBoundingClientRect(), f = start.from;
      const tl = gsap.timeline({ defaults: { ease: "expo.out" }, onComplete: () => { busy.current = false; } });
      tl.fromTo(root.current, { "--veil": 0 }, { "--veil": 1, duration: 0.6, ease: "power2.out" }, 0);
      if (f) tl.fromTo(el, { x: f.left + f.width / 2 - (to.left + to.width / 2), y: f.top + f.height / 2 - (to.top + to.height / 2), scaleX: f.width / to.width, scaleY: f.height / to.height },
        { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 1.1 }, 0);
      else tl.fromTo(el, { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 1 }, 0);
      tl.fromTo(".pv .details, .pv .thumbs, .pv .nav", { x: 40, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.06, duration: 0.8 }, 0.35);
    }, root);
    return () => ctx.revert();
  }, [start]);

  const close = () => {
    if (busy.current) return; busy.current = true;
    const el = frame.current!, to = el.getBoundingClientRect(), f = start.from;
    const tl = gsap.timeline({ onComplete: onClose });
    tl.to(".pv .details, .pv .thumbs, .pv .nav", { opacity: 0, x: 30, duration: 0.3 }, 0);
    if (f && PRODUCTS[idx].id === start.product) tl.to(el, { x: f.left + f.width / 2 - (to.left + to.width / 2), y: f.top + f.height / 2 - (to.top + to.height / 2), scaleX: f.width / to.width, scaleY: f.height / to.height, duration: 0.8, ease: "expo.inOut" }, 0);
    else tl.to(el, { y: 60, opacity: 0, duration: 0.5, ease: "power2.in" }, 0);
    tl.to(root.current, { "--veil": 0, duration: 0.5 }, 0.3);
  };

  // switch piece: the photo turns away in the direction of travel, the next one comes round
  const go = (next: number) => {
    if (busy.current || next === idx) return; busy.current = true;
    const dir = next > idx ? 1 : -1, el = photo.current!;
    gsap.to(el, { xPercent: -dir * 35, rotationY: -dir * 40, rotation: -dir * 6, opacity: 0, duration: 0.4, ease: "power3.in", onComplete: () => {
      setIdx(next); setColour(PRODUCTS[next].colours[0].id);
      requestAnimationFrame(() => gsap.fromTo(el, { xPercent: dir * 35, rotationY: dir * 40, rotation: dir * 6, opacity: 0 }, { xPercent: 0, rotationY: 0, rotation: 0, opacity: 1, duration: 0.8, ease: "expo.out", onComplete: () => { busy.current = false; } }));
    } });
  };
  const step = (d: number) => go((idx + d + PRODUCTS.length) % PRODUCTS.length);

  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") close(); if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  });

  return (
    <div className="pv" ref={root} role="dialog" aria-modal="true" aria-label={p.name} style={{ "--tint": p.tint } as React.CSSProperties}>
      <div className="pv-veil" onClick={close} />
      <button type="button" className="pv-close" onClick={close} aria-label="Close">×</button>
      <div className="pv-body">
        <div className="pv-frame" ref={frame}>
          <div className="pv-photo" ref={photo}>
            {p.colours.map((c) => <img key={`${p.id}-${c.id}`} className={`tone${c.id === colour ? " on" : ""}`} src={asset(`/img/${c.img}.webp`)} alt={c.id === colour ? `${p.name} in ${c.name}` : ""} />)}
          </div>
        </div>
        <Details product={p} colour={colour} size={size} k={p.id} index={idx} total={PRODUCTS.length}
          onColour={setColour} onSize={setSize} onAdd={() => add(p.id, colour, size, photo.current)} />
      </div>
      <div className="nav">
        <button type="button" onClick={() => step(-1)} aria-label="Previous piece"><Chevron dir="left" /></button>
        <button type="button" onClick={() => step(1)} aria-label="Next piece"><Chevron dir="right" /></button>
      </div>
      <div className="thumbs" role="tablist" aria-label="All pieces">
        {PRODUCTS.map((x, i) => (
          <button key={x.id} type="button" role="tab" aria-selected={i === idx} aria-label={x.name} onClick={() => go(i)} style={{ "--tint": x.tint } as React.CSSProperties}>
            <img src={asset(`/img/${x.colours[0].img}-sm.webp`)} alt="" />
          </button>
        ))}
      </div>
    </div>
  );
}

