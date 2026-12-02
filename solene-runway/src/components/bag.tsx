"use client";

/**
 * The bag, shared by every section on the page: what is in it, and the
 * notice that confirms an add. In the Shopify version this whole file is
 * replaced by Shopify's own cart (POST /cart/add.js, then GET /cart.js).
 */
import { createContext, useCallback, useContext, useEffect, useState } from "react";

export type BagLine = { id: number; title: string; size: string; qty: number };
type Bag = { count: number; add: (lines: Omit<BagLine, "qty">[], say: string) => void };

const Ctx = createContext<Bag>({ count: 0, add: () => {} });
export const useBag = () => useContext(Ctx);

export function BagProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<BagLine[]>([]);
  const [toast, setToast] = useState<{ text: string; key: number } | null>(null);
  const count = lines.reduce((n, l) => n + l.qty, 0);

  const add = useCallback<Bag["add"]>((items, say) => {
    setLines((b) => {
      const next = b.map((l) => ({ ...l }));
      for (const it of items) {
        const hit = next.find((l) => l.id === it.id);
        if (hit) hit.qty += 1;
        else next.push({ ...it, qty: 1 });
      }
      return next;
    });
    setToast({ text: say, key: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <Ctx.Provider value={{ count, add }}>
      {children}
      <div className="rw-toast" role="status" aria-live="polite">
        {toast ? <p key={toast.key}><span>{toast.text}</span><a href="#">View bag ({count})</a></p> : null}
      </div>
    </Ctx.Provider>
  );
}

