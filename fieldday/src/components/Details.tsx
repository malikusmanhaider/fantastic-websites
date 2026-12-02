"use client";

import type { Product } from "@/data/products";
import { BRAND } from "@/data/products";

/**
 * A piece's details: name, price, rating, words, sizes, colours and Add to bag. Shared by the end of the opening
 * and the product view. `k` changes with the piece, so the words roll in again each time it switches.
 */
type Props = {
  product: Product; colour: string; size: string; k: string;
  onColour: (id: string) => void; onSize: (s: string) => void; onAdd: () => void;
  index?: number; total?: number;
};

export function Details({ product: p, colour, size, k, onColour, onSize, onAdd, index, total }: Props) {
  const c = p.colours.find((x) => x.id === colour) ?? p.colours[0];
  const roll = (s: string, from = 0) => s.split(" ").map((w, i) => <span className="w" key={i}><span style={{ "--i": from + i } as React.CSSProperties}>{w}</span></span>);
  return (
    <div className="details" key={k}>
      <p className="crumb">{index !== undefined ? <><b>{String(index + 1).padStart(2, "0")}</b> / {String(total).padStart(2, "0")} · </> : null}{p.type} · New this week</p>
      <h2 className="roll">{roll(p.name)}</h2>
      <p className="cost roll"><span className="w"><span style={{ "--i": 2 } as React.CSSProperties}>{BRAND.currency}{p.price}.00</span></span><small> ★ {p.rating} · {p.reviews} reviews</small></p>
      <p className="blurb">{p.text}</p>
      <p className="pick">Size</p>
      <div className="sizes" role="radiogroup" aria-label="Size">
        {p.sizes.map((s) => <button key={s} type="button" role="radio" aria-checked={s === size} onClick={() => onSize(s)}>{s}</button>)}
      </div>
      <p className="pick">Colour · <span>{c.name}</span></p>
      <div className="swatches" role="radiogroup" aria-label="Colour">
        {p.colours.map((x) => <button key={x.id} type="button" role="radio" aria-checked={x.id === c.id} aria-label={x.name} onClick={() => onColour(x.id)} style={{ "--sw": x.swatch } as React.CSSProperties} />)}
      </div>
      <button type="button" className="btn add" onClick={onAdd}>
        Add to bag · {BRAND.currency}{p.price}
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8Z" /><path d="M9 8V6.5a3 3 0 0 1 6 0V8" /></svg>
      </button>
    </div>
  );
}

