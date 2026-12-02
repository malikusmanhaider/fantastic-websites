import { BagProvider } from "../components/bag";
import { Runway } from "../components/runway";

export default function Page() {
  return (
    <BagProvider>
      <main>
        <Runway />
      </main>
    </BagProvider>
  );
}
