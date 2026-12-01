export const pieces = [
  { id: 'nike-switchback', type: 'Footwear', brand: 'Nike ACG', name: 'Switchback Trail', color: 'Mushroom / burnt orange', material: 'Mesh and rubber', size: 'EU 42', price: 135, newDrop: true, story: 'An off-road runner with breathable mesh, orange rubber overlays and a rigid heel. The lacing wraps closely around the foot.' },
  { id: 'bottega-groundwork', type: 'Footwear', brand: 'Bottega Veneta', name: 'Groundwork Boots', color: 'Black / leaf olive', material: 'Leather and rubber', size: 'EU 41', price: 285, story: 'Black Chelsea uppers sit above an olive tread. The pebbled leather and thick rubber are most visible from the side.' },
  { id: 'stussy-pit-crew', type: 'Tops', brand: 'Stüssy', name: 'Pit Crew Tee', color: 'Chalk / wine', material: 'Cotton jersey', size: 'M', price: 52, story: 'Heavy jersey, a contrast neck and a discreet wine-red print. The loose sleeves drop away from the shoulders.' },
  { id: 'supreme-service', type: 'Bottoms', brand: 'Supreme', name: 'Service Cargos', color: 'Dusty plum', material: 'Cotton canvas', size: 'W32', price: 118, story: 'Loose canvas trousers with slanted pockets and a deep, weathered plum wash. The fabric has softened around the knees.' },
  { id: 'stone-island-kiln', type: 'Tops', brand: 'Stone Island', name: 'Kiln Zip Hoodie', color: 'Burnt orange', material: 'Brushed cotton fleece', size: 'L', price: 165, newDrop: true, story: 'A substantial fleece zip-up with a broad hood and cream cuffs. The body is cut wide and gathers at the hem.' },
  { id: 'oakley-tidal', type: 'Eyewear', brand: 'Oakley', name: 'Tidal Wrap', color: 'Electric cobalt', material: 'Moulded polymer', size: 'One size', price: 150, newDrop: true, story: 'An electric-blue shield with swept temples and a violet flash at the lens edge. See the side profile for the shape of the vents.' },
  { id: 'carhartt-night-shift', type: 'Outerwear', brand: 'Carhartt WIP', name: 'Night Shift Jacket', color: 'Midnight / brown', material: 'Canvas and corduroy', size: 'L', price: 160, newDrop: true, story: 'Dark canvas, outsized pockets and a soft corduroy collar. The sleeves leave room to layer it over a sweatshirt.' },
  { id: 'prada-orbit', type: 'Accessories', brand: 'Prada', name: 'Orbit Shoulder Bag', color: 'Steel blue', material: 'Woven nylon', size: 'One size', price: 215, story: 'A small nylon crescent that softens and folds when empty. The silver zip follows the curve of the opening.' },
  { id: 'diesel-drift', type: 'Bottoms', brand: 'Diesel', name: 'Drift Denim', color: 'Mineral blue', material: 'Washed denim', size: 'W30', price: 105, story: 'Roomy mineral-blue carpenter jeans with frayed hems. Pale contrast stitching brings out the back pockets.' },
  { id: 'lv-cinder', type: 'Eyewear', brand: 'Louis Vuitton', name: 'Cinder Shield', color: 'Graphite / smoke', material: 'Polished acetate', size: 'One size', price: 245, newDrop: true, story: 'Broad smoke lenses with glossy black shoulders. A narrow piece of silver hardware runs into the hinge.' },
  { id: 'arcteryx-fieldwork', type: 'Outerwear', brand: 'Arc’teryx', name: 'Fieldwork Shell', color: 'Moss', material: 'Technical shell', size: 'M', price: 195, newDrop: true, story: 'A light moss-green shell with taped zippers and a raised hood. Seams run diagonally across the chest and shoulders.' },
  { id: 'new-balance-nightwalk', type: 'Footwear', brand: 'New Balance', name: 'Nightwalk 908', color: 'Graphite / burgundy', material: 'Suede and mesh', size: 'EU 43', price: 125, story: 'A low suede runner with graphite mesh, burgundy panels and pale foam. The tread has a narrow gum edge.' },
  { id: 'ralph-lauren-touchline', type: 'Tops', brand: 'Polo Ralph Lauren', name: 'Touchline Rugby', color: 'Merlot / ivory', material: 'Cotton jersey', size: 'XL', price: 84, story: 'Merlot stripes, a white collar and dense jersey. The body sits square with a roomy cut through the shoulders.' },
  { id: 'prada-traccia', type: 'Eyewear', brand: 'Prada', name: 'Traccia Cat-Eye', color: 'Oxblood', material: 'Layered acetate', size: 'One size', price: 185, story: 'Translucent wine acetate with a sharp lift at the temples. The polished bevel turns brighter red in direct light.' },
  { id: 'patagonia-splice', type: 'Outerwear', brand: 'Patagonia', name: 'Splice Fleece', color: 'Deep teal / lemon', material: 'Pile fleece', size: 'L', price: 92, story: 'Dense teal fleece with a lemon-bound collar and a small purple zip. The finer bindings give the soft pile definition.' },
  { id: 'loewe-pool', type: 'Eyewear', brand: 'Loewe', name: 'Pool Frames', color: 'Sage / acid olive', material: 'Sculpted acetate', size: 'One size', price: 195, story: 'Rounded green rims catch sunlight like polished glass. The deep forest lenses give the thick acetate a darker centre.' },
];

export const categories = ['Accessories', 'Bottoms', 'Eyewear', 'Footwear', 'Outerwear', 'Tops'];
export const brands = [...new Set(pieces.map((piece) => piece.brand))].sort((first, second) => first.localeCompare(second));
export const conditions = ['As new', 'New', 'Very good'];

const unworn = new Set(['nike-switchback', 'lv-cinder', 'oakley-tidal', 'arcteryx-fieldwork']);
const barelyWorn = new Set(['bottega-groundwork', 'stone-island-kiln', 'prada-orbit', 'prada-traccia', 'loewe-pool']);

export function conditionOf(piece) {
  if (unworn.has(piece.id)) return 'New';
  return barelyWorn.has(piece.id) ? 'As new' : 'Very good';
}

export function viewsFor(piece) {
  const laidFlat = ['Tops', 'Outerwear', 'Bottoms'].includes(piece.type);
  return [
    { id: 'front', label: 'Front' },
    { id: 'angle', label: laidFlat ? 'Back' : 'Angle' },
    { id: 'side', label: piece.type === 'Accessories' ? 'Back' : 'Side' },
    { id: 'detail', label: 'Detail' },
  ];
}

export const photo = (id, view = 'front') => `/media/${id}-${view}.webp`;
export const euros = (amount) => `€${amount}`;
export const editionOf = (piece) => piece.newDrop ? 'New drop' : 'Archive edit';

export function matches(piece, filters) {
  return (!filters.type || piece.type === filters.type)
    && (!filters.brand || piece.brand === filters.brand)
    && (!filters.condition || conditionOf(piece) === filters.condition)
    && (!filters.newDrop || piece.newDrop);
}
