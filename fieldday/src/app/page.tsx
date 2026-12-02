import { StoreProvider } from "@/components/Store";
import { Header } from "@/components/Header";
import { Show } from "@/components/Show";
import { Loader, Cursor } from "@/components/Chrome";

/**
 * FIELD DAY, the home page. Reorder or remove the parts below; the pieces and words are in src/data/products.ts.
 * In order: the opening (photo-filled FIELD DAY → zoom through the word → the arc of cards → the product page with
 * the piece switch), the crewneck wiping through its colours, the lookbook (a day off in six places, with dots to
 * shop what he wears), the drop travelling sideways, every piece with filters, reviews that stack up as you scroll,
 * and the moving band with the countdown to the next drop.
 */
export default function Page() {
  return (
    <StoreProvider>
      <Loader />
      <Cursor />
      <Header />
      <main>
        <Show />
      </main>
    </StoreProvider>
  );
}
