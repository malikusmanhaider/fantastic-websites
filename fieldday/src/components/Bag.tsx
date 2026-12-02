"use client";

import { byId, BRAND } from "@/data/products";
import { asset } from "@/lib/asset";
import { useStore } from "@/components/Store";

/** The bag drawer: lines with quantities, a free-shipping meter and checkout. Connect checkout to your shop. */
export function Bag() {
  const { lines, setQty, bagOpen, setBagOpen } = useStore();
  const total = lines.reduce((n, l) => n + l.qty * byId(l.product).price, 0);
  const left = Math.max(0, BRAND.freeShipping - total);
  const checkout = () => alert("Connect checkout in src/components/Bag.tsx to your shop (Shopify, Stripe, Snipcart…).");
  return (
    <div className={`bagbox${bagOpen ? " open" : ""}`} aria-hidden={!bagOpen}>
      <div className="bag-veil" onClick={() => setBagOpen(false)} />
      <aside className="drawer" role="dialog" aria-label="Your bag">
        <header><h2>Your bag <span>({lines.reduce((n, l) => n + l.qty, 0)})</span></h2><button type="button" onClick={() => setBagOpen(false)} aria-label="Close">×</button></header>
        <div className="ship">
          <p>{left > 0 ? <>You&apos;re <b>{BRAND.currency}{left}</b> away from free shipping</> : <b>Free shipping unlocked</b>}</p>
          <span><i style={{ width: `${Math.min(100, (total / BRAND.freeShipping) * 100)}%` }} /></span>
        </div>
        <ul>
          {lines.map((l, i) => {
            const p = byId(l.product), c = p.colours.find((x) => x.id === l.colour)!;
            return (
              <li key={`${l.product}-${l.colour}-${l.size}`}>
                <img src={asset(`/img/${c.img}-sm.webp`)} alt="" style={{ background: p.tint }} />
                <div>
                  <p className="ln">{p.name}</p>
                  <p className="lsub">{c.name} · {l.size}</p>
                  <div className="qty"><button type="button" onClick={() => setQty(i, l.qty - 1)} aria-label="One less">−</button><span>{l.qty}</span><button type="button" onClick={() => setQty(i, l.qty + 1)} aria-label="One more">+</button></div>
                </div>
                <b>{BRAND.currency}{p.price * l.qty}</b>
              </li>
            );
          })}
          {lines.length === 0 ? <li className="empty">Your bag is empty.</li> : null}
        </ul>
        <footer>
          <p><span>Subtotal</span><b>{BRAND.currency}{total}</b></p>
          <button type="button" className="btn" onClick={checkout} disabled={!lines.length}>Checkout</button>
        </footer>
      </aside>
    </div>
  );
}

