/**
 * The lookbook's content. Shaped like a Shopify store on purpose, so the
 * template ports to a Shopify section without rethinking the data:
 *   a Look      → one block of the section
 *   a Piece     → one product (title, price, compareAt, variants)
 *   a Variant   → one size of that product
 * Prices are in cents.
 */
export type Variant = { id: number; title: string; available: boolean };
export type PieceColor = { name: string; hex: string };
export type Piece = {
  handle: string;
  title: string;
  price: number;
  compareAt?: number;
  image: string;
  /** optional transparent garment-only PNG/WebP overlay matching the model photo so only this garment tints */
  layer?: string;
  /** optional placement box when `layer` is cropped to the garment rather than full model canvas */
  layerBox?: { left: string; top: string; width: string; height: string };
  /** optional preset colour swatches for this piece */
  colors?: PieceColor[];
  /** one line about the piece, what it is made of, and how it fits or measures */
  detail?: string;
  material?: string;
  fit?: string;
  /** where the piece sits on the model's picture, in % from the left and the top */
  spot: [number, number];
  variants: Variant[];
};

export const PALETTE: PieceColor[] = [
  { name: "Sand", hex: "#d8c8b4" },
  { name: "Terracotta", hex: "#c86d51" },
  { name: "Sage", hex: "#7e8f7b" },
  { name: "Slate", hex: "#5f748c" },
  { name: "Ink", hex: "#232120" },
];
export type Look = {
  name: string;
  line: string;
  /** the page takes this colour while the look is in front */
  tone: string;
  model: string;
  alt: string;
  pieces: Piece[];
};

let id = 4000;
const sizes = (list: string[], out: string[] = []): Variant[] =>
  list.map((title) => ({ id: ++id, title, available: !out.includes(title) }));
const CLOTHES = ["XS", "S", "M", "L"];
const SHOES = ["37", "38", "39", "40", "41"];
const ONE = ["One size"];

const img = (p: string) => `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${p}`;

export const COLLECTION = { season: "Resort 2027", title: "Soft tailoring\nfor long days." };

export const REAL_LOOKS: Look[] = [
  {
    name: "Sand",
    line: "A loose linen suit worn with nothing underneath but a tank and the sun.",
    tone: "#e9dfd0",
    model: img("/img/look1-model.webp"),
    alt: "Model in a sand linen blazer and wide trousers",
    pieces: [
      { handle: "linen-blazer", title: "Oversized linen blazer", price: 28000, image: img("/img/look1-a.webp"), spot: [22, 30], variants: sizes(CLOTHES) },
      { handle: "linen-trousers", title: "Wide linen trousers", price: 19000, image: img("/img/look1-b.webp"), spot: [62, 70], variants: sizes(CLOTHES, ["L"]) },
      { handle: "leather-sandals", title: "Tan leather sandals", price: 16000, compareAt: 21000, image: img("/img/look1-c.webp"), spot: [66, 97], variants: sizes(SHOES) },
    ],
  },
  {
    name: "Terracotta",
    line: "One knitted dress in the colour of roof tiles, and a bag big enough for the market.",
    tone: "#e6cdbd",
    model: img("/img/look2-model.webp"),
    alt: "Model in a terracotta knit dress with a raffia tote",
    pieces: [
      { handle: "knit-dress", title: "Ribbed knit midi dress", price: 24000, image: img("/img/look2-a.webp"), spot: [54, 38], variants: sizes(CLOTHES) },
      { handle: "raffia-tote", title: "Woven raffia tote", price: 14500, image: img("/img/look2-b.webp"), spot: [24, 70], variants: sizes(ONE) },
      { handle: "suede-mules", title: "Flat suede mules", price: 13500, image: img("/img/look2-c.webp"), spot: [64, 97], variants: sizes(SHOES, ["37"]) },
    ],
  },
  {
    name: "Ink",
    line: "Evening tailoring with the jacket left at home: a waistcoat, a long trouser, a flat shoe.",
    tone: "#d5d3d0",
    model: img("/img/look3-model.webp"),
    alt: "Model in a black waistcoat and wide trousers",
    pieces: [
      { handle: "tailored-waistcoat", title: "Tailored waistcoat", price: 21000, image: img("/img/look3-a.webp"), spot: [36, 30], variants: sizes(CLOTHES) },
      { handle: "column-trousers", title: "Column trousers", price: 23000, image: img("/img/look3-b.webp"), spot: [66, 68], variants: sizes(CLOTHES) },
      { handle: "leather-loafers", title: "Soft leather loafers", price: 26000, image: img("/img/look3-c.webp"), spot: [66, 96], variants: sizes(SHOES) },
    ],
  },
  {
    name: "Sky",
    line: "A shirt two sizes up, white denim and a small bag worn across the body.",
    tone: "#d3dee6",
    model: img("/img/look4-model.webp"),
    alt: "Model in a pale blue shirt and white jeans",
    pieces: [
      { handle: "poplin-shirt", title: "Oversized poplin shirt", price: 15500, image: img("/img/look4-a.webp"), spot: [72, 25], variants: sizes(CLOTHES) },
      { handle: "white-jeans", title: "Wide white jeans", price: 17500, compareAt: 22000, image: img("/img/look4-b.webp"), spot: [62, 70], variants: sizes(CLOTHES) },
      { handle: "belt-bag", title: "Leather belt bag", price: 19500, image: img("/img/look4-c.webp"), spot: [35, 36], variants: sizes(ONE) },
    ],
  },
  {
    name: "Butter",
    line: "A slip dress the colour of butter, with a soft cardigan thrown over it for the walk home.",
    tone: "#ece2bd",
    model: img("/img/look5-model.webp"),
    alt: "Model in a butter slip dress with a cream cardigan",
    pieces: [
      { handle: "slip-dress", title: "Bias-cut slip dress", price: 22000, image: img("/img/look5-a.webp"), spot: [50, 62], variants: sizes(CLOTHES, ["XS"]) },
      { handle: "cotton-cardigan", title: "Fine cotton cardigan", price: 16500, image: img("/img/look5-b.webp"), spot: [20, 36], variants: sizes(CLOTHES) },
      { handle: "shoulder-bag", title: "Small shoulder bag", price: 29000, image: img("/img/look5-c.webp"), spot: [86, 37], variants: sizes(ONE) },
    ],
  },
];

const animePieces = (prefix: string): Piece[] => [
  { handle: `${prefix}-blazer`, title: "Oversized linen blazer", price: 28000, image: img("/img/anime-a.png"), layer: img("/img/anime-a-layer.png"), spot: [23, 35], variants: sizes(CLOTHES) },
  { handle: `${prefix}-trousers`, title: "Wide linen trousers", price: 19000, image: img("/img/anime-b.png"), layer: img("/img/anime-b-layer.png"), spot: [58, 68], variants: sizes(CLOTHES, ["L"]) },
  { handle: `${prefix}-loafers`, title: "Minimalist leather loafers", price: 16000, compareAt: 21000, image: img("/img/anime-c.png"), layer: img("/img/anime-c-layer.png"), spot: [62, 95], variants: sizes(SHOES) },
];

export const ANIME_LOOKS: Look[] = [
  { name: "Sand", line: "A loose linen suit worn with nothing underneath but a tank and the sun.", tone: "#e9dfd0", model: img("/img/anime-model.png"), alt: "Anime model in Sand tailoring", pieces: animePieces("anime-sand") },
  { name: "Terracotta", line: "One knitted dress in the colour of roof tiles, and a bag big enough for the market.", tone: "#e6cdbd", model: img("/img/anime-model.png"), alt: "Anime model for Terracotta look", pieces: animePieces("anime-terracotta") },
  { name: "Ink", line: "Evening tailoring with the jacket left at home: a waistcoat, a long trouser, a flat shoe.", tone: "#d5d3d0", model: img("/img/anime-model.png"), alt: "Anime model for Ink look", pieces: animePieces("anime-ink") },
  { name: "Sky", line: "A shirt two sizes up, white denim and a small bag worn across the body.", tone: "#d3dee6", model: img("/img/anime-model.png"), alt: "Anime model for Sky look", pieces: animePieces("anime-sky") },
  { name: "Butter", line: "A slip dress the colour of butter, with a soft cardigan thrown over it for the walk home.", tone: "#ece2bd", model: img("/img/anime-model.png"), alt: "Anime model for Butter look", pieces: animePieces("anime-butter") },
];

export const LOOKS = REAL_LOOKS;

/** what each piece's own page would say about it (in Shopify: the product description and two metafields) */
const DETAILS: Record<string, { detail: string; material: string; fit: string }> = {
  "anime-blazer": { detail: "Sharp notched lapels with a relaxed drop and flap pockets.", material: "Brushed cotton-linen blend", fit: "Oversized. Take your usual size." },
  "anime-trousers": { detail: "High-waisted wide-leg silhouette with deep front pleats.", material: "Crisp cotton twill", fit: "True to size, full length." },
  "anime-loafers": { detail: "Low-profile leather loafers with a tonal strap.", material: "Smooth calf leather", fit: "True to size." },
  "linen-blazer": { detail: "Cut a size up on purpose, with a soft shoulder and deep patch pockets.", material: "100% European linen, half lined", fit: "Oversized. Take your usual size." },
  "linen-trousers": { detail: "High on the waist with two pleats, falling wide and straight to the floor.", material: "100% European linen", fit: "True to size, long in the leg." },
  "leather-sandals": { detail: "Two wide straps on a flat leather sole that softens with wear.", material: "Vegetable-tanned leather", fit: "True to size." },
  "knit-dress": { detail: "A close ribbed column to mid-calf, with a high neck and a cut-away shoulder.", material: "Cotton and viscose rib", fit: "Close fit. Size up for an easier line." },
  "raffia-tote": { detail: "Hand-woven, unlined, and big enough for a towel and a book.", material: "Natural raffia", fit: "34 cm wide, 30 cm tall." },
  "suede-mules": { detail: "A closed toe, an open back and no heel to speak of.", material: "Suede with a leather sole", fit: "Runs slightly small." },
  "tailored-waistcoat": { detail: "Made to be worn alone, with a deep V and five covered buttons.", material: "Wool blend, fully lined", fit: "Fitted. True to size." },
  "column-trousers": { detail: "A long clean line from a high waist, pressed with a single crease.", material: "Wool blend", fit: "True to size, long in the leg." },
  "leather-loafers": { detail: "A classic penny loafer on a slightly heavier sole.", material: "Polished calf leather", fit: "True to size." },
  "poplin-shirt": { detail: "A man's shirt in proportion, with a dropped shoulder and a long tail.", material: "100% cotton poplin", fit: "Oversized. Size down for a closer fit." },
  "white-jeans": { detail: "Rigid white denim cut wide through the leg, sitting just above the hip.", material: "100% cotton denim", fit: "True to size." },
  "belt-bag": { detail: "Worn at the waist or across the body, with one brass turn-lock.", material: "Smooth calf leather", fit: "19 cm wide. Strap adjusts 80 to 115 cm." },
  "slip-dress": { detail: "Cut on the bias so it moves, with a cowl neck and fine straps.", material: "Washed satin", fit: "Skims the body. True to size." },
  "cotton-cardigan": { detail: "A fine knit with a deep V and shell buttons, good open or closed.", material: "100% organic cotton", fit: "Relaxed. True to size." },
  "shoulder-bag": { detail: "A small curved bag that sits under the arm on a fixed strap.", material: "Smooth calf leather", fit: "24 cm wide, 14 cm tall." },
};
for (const l of LOOKS) for (const p of l.pieces) Object.assign(p, DETAILS[p.handle]);

/** every piece in the collection, by handle */
export const PIECES: Record<string, Piece> = Object.fromEntries(LOOKS.flatMap((l) => l.pieces).map((p) => [p.handle, p]));

export const money = (cents: number) =>
  "$" + (cents / 100).toLocaleString("en-US", { minimumFractionDigits: cents % 100 ? 2 : 0 });

