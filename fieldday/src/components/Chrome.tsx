"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/** The opening counter (0 → 100, then the curtain lifts) and the cursor that says "View" over the pieces. */
export function Loader() {
  const root = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const o = { v: 0 };
    const tl = gsap.timeline();
    tl.to(o, { v: 100, duration: 1.2, ease: "power2.inOut", onUpdate: () => setN(Math.round(o.v)) })
      .to(root.current, { clipPath: "inset(0 0 100% 0)", duration: 0.8, ease: "expo.inOut" }, "+=0.05")
      .set(root.current, { display: "none" });
    return () => { tl.kill(); };
  }, []);
  return (
    <div className="loader" ref={root} aria-hidden="true">
      <p className="l-brand">FIELD DAY<i>.</i></p>
      <p className="l-count">{String(n).padStart(3, "0")}</p>
    </div>
  );
}

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches) return;
    const x = gsap.quickTo(dot.current, "x", { duration: 0.35, ease: "power3" }), y = gsap.quickTo(dot.current, "y", { duration: 0.35, ease: "power3" });
    const move = (e: PointerEvent) => {
      x(e.clientX); y(e.clientY);
      const t = (e.target as HTMLElement).closest?.("[data-cursor]") as HTMLElement | null;
      setLabel(t ? t.dataset.cursor ?? "" : "");
    };
    addEventListener("pointermove", move);
    dot.current?.classList.add("on");
    return () => removeEventListener("pointermove", move);
  }, []);
  return <div className={`cursor${label ? " big" : ""}`} ref={dot} aria-hidden="true"><span>{label}</span></div>;
}

