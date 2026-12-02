/**
 * FIELD DAY's catalogue. Change the pieces, prices and words here; every section follows.
 * A piece's colours each have their own photograph in public/img (a -sm.webp copy is used on small cards).
 * tint: the colour of the backdrop in its photograph, which the page takes when that piece is shown.
 */
export type Colour = { id: string; name: string; swatch: string; img: string };
export type Product = {
  id: string; name: string; type: string; price: number; rating: number; reviews: number;
  tint: string; text: string; sizes: string[]; colours: Colour[];
};

const SIZES = ["S", "M", "L", "XL", "2XL"];

export const PRODUCTS: Product[] = [
  { id: "crewneck", name: "Heavy Crewneck", type: "Crewnecks", price: 88, rating: 4.9, reviews: 214, tint: "#e8642a", sizes: SIZES,
    text: "A 480 gsm loopback crewneck in brushed cotton, cut wide and dropped at the shoulder, with a tonal stitched logo. Garment-dyed, so it's soft from the first wear.",
    colours: [{ id: "chalk", name: "Chalk", swatch: "#f3f1ec", img: "crew-white" }, { id: "tomato", name: "Tomato", swatch: "#c9302c", img: "crew-red" }, { id: "sky", name: "Sky", swatch: "#8fc1e8", img: "crew-blue" }] },
  { id: "hoodie", name: "Everyday Hoodie", type: "Hoodies", price: 96, rating: 4.8, reviews: 187, tint: "#f2a17e", sizes: SIZES,
    text: "Our heaviest fleece hoodie: a deep double-layer hood, kangaroo pocket and ribbed cuffs that stay put. Boxy through the body, made to be lived in.",
    colours: [{ id: "cobalt", name: "Cobalt", swatch: "#1d3fae", img: "hoodie-cobalt" }, { id: "sky", name: "Sky", swatch: "#7db7ea", img: "hoodie-sky" }] },
  { id: "tee", name: "Washed Tee", type: "Tees", price: 48, rating: 4.6, reviews: 132, tint: "#efa82a", sizes: SIZES,
    text: "A heavyweight boxy tee in washed bone cotton, with a thick rib collar and a slightly cropped length. Looks better the more you wear it.",
    colours: [{ id: "bone", name: "Bone", swatch: "#ece2cf", img: "tee-mustard" }] },
  { id: "fleece", name: "Fleece Set", type: "Hoodies", price: 140, rating: 4.7, reviews: 96, tint: "#7cb9e2", sizes: SIZES,
    text: "A cloud-soft sherpa hoodie and matching trousers in cream. Wear them together on the coldest days, or apart with everything else.",
    colours: [{ id: "cream", name: "Cream", swatch: "#efe9dc", img: "fleece-sky" }] },
  { id: "back-hoodie", name: "Back Logo Hoodie", type: "Hoodies", price: 98, rating: 4.5, reviews: 158, tint: "#f19a68", sizes: SIZES,
    text: "The everyday hoodie in ink black, with a large tonal logo printed across the back. Drawcords with metal tips, a hood that holds its shape.",
    colours: [{ id: "ink", name: "Ink", swatch: "#1b1b1d", img: "hoodie-black" }] },
  { id: "varsity", name: "Varsity Jacket", type: "Jackets", price: 180, rating: 4.8, reviews: 73, tint: "#bb93d8", sizes: SIZES,
    text: "A wool-blend body with cream leather-look sleeves, striped rib trims and snap buttons. Quilted lining, two welt pockets, made to last for years.",
    colours: [{ id: "sand", name: "Sand", swatch: "#c2a47c", img: "varsity-lilac" }] },
  { id: "cord-hoodie", name: "Cord Hoodie", type: "Hoodies", price: 104, rating: 4.7, reviews: 64, tint: "#ef8a4a", sizes: SIZES,
    text: "An oversized hoodie with extra-long flat drawcords to wear out, a cap-friendly hood and a dropped back hem.",
    colours: [{ id: "ink", name: "Ink", swatch: "#1b1b1d", img: "hoodie-black-2" }] },
];

export const byId = (id: string) => PRODUCTS.find((p) => p.id === id)!;

/**
 * The opening's cards: each is a photograph of a piece. The first six are the fan; all eight make the row.
 * tall: a taller card in the row. bg: the colour of the studio backdrop in the photo (the opening's split takes it),
 * ink: whether dark or light type reads best on that colour.
 */
export const CARDS = [
  { img: "tee-mustard", product: "tee", tall: false, bg: "#ea970f", ink: "dark" },
  { img: "hoodie-cobalt", product: "hoodie", tall: true, bg: "#f2926c", ink: "dark" },
  { img: "crew-white", product: "crewneck", tall: false, bg: "#b5390e", ink: "light" },
  { img: "fleece-sky", product: "fleece", tall: true, bg: "#6fb2d6", ink: "dark" },
  { img: "hoodie-black", product: "back-hoodie", tall: false, bg: "#ef7a45", ink: "dark" },
  { img: "varsity-lilac", product: "varsity", tall: true, bg: "#c697c0", ink: "dark" },
  { img: "hoodie-sky", product: "hoodie", tall: false, bg: "#f9936a", ink: "dark" },
  { img: "hoodie-black-2", product: "cord-hoodie", tall: true, bg: "#f26a2d", ink: "light" },
];
/** the card on top of the stack, which opens into the product page */
export const HERO_CARD = "hoodie-cobalt"; // not the crewneck: that one has its own section (Try it on)

/** the shop grid: every piece in every colour */
export const SHOP = PRODUCTS.flatMap((p) => p.colours.map((c) => ({ key: `${p.id}-${c.id}`, product: p.id, colour: c.id, name: p.name, colourName: c.name, price: p.price, type: p.type, img: c.img, tint: p.tint })));
export const TYPES = ["All", "Hoodies", "Crewnecks", "Tees", "Jackets"];

export const REVIEWS = [
  { name: "Maya R.", where: "London", product: "crewneck", img: "crew-white", stars: 5, text: "The weight of this crewneck is unreal. Washed it ten times and it still looks new, just softer." },
  { name: "Theo K.", where: "Berlin", product: "hoodie", img: "hoodie-cobalt", stars: 5, text: "Finally a hoodie that keeps its hood up. I bought the cobalt, then came back for the sky." },
  { name: "Jun P.", where: "Seoul", product: "varsity", img: "varsity-lilac", stars: 5, text: "Got stopped three times the first day I wore the varsity. The sleeves are perfect." },
  { name: "Sam O.", where: "Lagos", product: "fleece", img: "fleece-sky", stars: 4, text: "Like wearing a cloud. Size down if you want it less roomy." },
];

export const BRAND = { name: "FIELD DAY", currency: "$", freeShipping: 150, title: "FIELD DAY — clothes for days off", description: "Heavyweight streetwear made in small weekly drops." };

/**
 * The lookbook: "A day off", six places, in order. shape: tall / portrait / wide (how the photo is framed).
 * spot: where the dot sits on the garment (percent of the photo) and which piece (and colour) it opens.
 */
export const LOOKBOOK = [
  { img: "lb-laundromat", time: "09:00", place: "Laundry day", shape: "portrait", spot: { x: 33, y: 33, product: "crewneck", colour: "chalk" } },
  { img: "lb-rooftop", time: "11:30", place: "Up on the roof", shape: "tall", spot: { x: 34, y: 34, product: "hoodie", colour: "cobalt" } },
  { img: "lb-court", time: "14:00", place: "Pick-up game", shape: "wide", spot: { x: 47.5, y: 42, product: "back-hoodie", colour: "ink" } },
  { img: "lb-skate", time: "16:30", place: "The bowl", shape: "portrait", spot: { x: 46, y: 30, product: "fleece", colour: "cream" } },
  { img: "lb-store", time: "18:00", place: "Snack run", shape: "portrait", spot: { x: 33, y: 33, product: "varsity", colour: "sand" } },
  { img: "lb-pier", time: "20:15", place: "Last light", shape: "wide", spot: { x: 50, y: 28, product: "tee", colour: "bone" } },
];

