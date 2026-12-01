import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js';
import { OrbitControls } from 'https://cdn.jsdelivr.net/npm/three@0.169.0/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.169.0/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'https://cdn.jsdelivr.net/npm/three@0.169.0/examples/jsm/loaders/DRACOLoader.js';
import { RoomEnvironment } from 'https://cdn.jsdelivr.net/npm/three@0.169.0/examples/jsm/environments/RoomEnvironment.js';

const $ = id => document.getElementById(id);

/* ---------- copy ----------
   structs: [name, short, long, anchor in model space or null, callout on stage] */
const CELLS = [
  { key: 'plant', file: 'plant-cell', scale: 1.4, rotY: -Math.PI / 4, name: 'Plant cell', tag: 'Autotroph', accent: '#5f9e57', soft: '#e3f0dc',
    lede: 'A walled eukaryotic cell that captures sunlight and turns it into the sugar most life on land depends on.',
    kv: [['Size', '10–100 µm'], ['Category', 'Eukaryotic cell'], ['Found in', 'Leaves, stems, roots and fruit']],
    structs: [
      ['Chloroplast', 'Turns light, water and carbon dioxide into sugar.', 'Stacks of thylakoid membranes hold chlorophyll, which absorbs red and blue light and drives photosynthesis.', [-0.103, 1.482, -0.03], 1],
      ['Large vacuole', 'Stores water and keeps the cell firm.', 'Pressure from this water store pushes against the wall and keeps stems upright and leaves flat.', [0.034, 1.255, 0.401], 1],
      ['Nucleus', 'Holds the DNA and directs the cell.', 'Genes stored here are read out as instructions for every protein the cell makes.', [0.114, 1.139, 0.378], 1],
      ['Cell wall', 'A rigid cellulose frame around the cell.', 'Layers of cellulose fibres give the cell its boxy shape and protect it from bursting.', [1.241, 1.505, -0.842], 0],
      ['Mitochondrion', 'Releases energy from sugar.', 'Plants make sugar in chloroplasts and burn it here to power growth, day and night.', [0.713, 0.773, -0.403], 0],
    ],
    fns: [['Photosynthesis', 'Builds sugar from light, water and carbon dioxide.'], ['Support', 'Turgor pressure and the wall hold the plant upright.'], ['Storage', 'Keeps water, starch, pigments and waste in the vacuole.']],
    know: 'A single leaf can hold millions of chloroplasts, each one a small solar factory.', chips: ['Land plants', 'Algae', 'Mosses', 'Ferns'] },
  { key: 'animal', file: 'animal-cell', scale: 1.4, rotY: -Math.PI / 4, name: 'Animal cell', tag: 'Heterotroph', accent: '#e07a93', soft: '#fbe4ea',
    lede: 'A eukaryotic cell that builds animal tissues and organs, coordinating thousands of processes to stay alive.',
    kv: [['Size', '10–30 µm'], ['Category', 'Eukaryotic cell'], ['Found in', 'Animal tissues and organs']],
    structs: [
      ['Nucleus', 'Holds the genetic material and controls the cell.', 'A double membrane with pores surrounds the DNA; the dense nucleolus inside builds ribosomes.', [-0.096, 0.898, -0.082], 1],
      ['Mitochondrion', 'Produces ATP, the cell’s main source of energy.', 'Folded inner membranes called cristae give it a large surface for the reactions of respiration.', [-0.509, 0.985, -0.037], 1],
      ['Endoplasmic reticulum', 'Builds and transports proteins and lipids.', 'Rough ER is studded with ribosomes and folds proteins; smooth ER makes lipids and stores calcium.', [-0.364, 0.84, -0.364], 0],
      ['Golgi apparatus', 'Modifies, sorts and packages proteins.', 'Flattened sacs tag proteins and send them on in small vesicles to where they are needed.', [0.022, 1.098, -0.589], 0],
      ['Cell membrane', 'Controls what enters and leaves the cell.', 'A thin double layer of lipids with embedded proteins that act as gates, pumps and signal receivers.', [1.439, -0.922, 0.554], 1],
    ],
    fns: [['Metabolism', 'Breaks down food molecules to release energy.'], ['Protein synthesis', 'Reads genes and builds proteins on ribosomes.'], ['Signalling', 'Receives and sends chemical messages through the membrane.'], ['Division', 'Copies its DNA and splits into two cells.']],
    know: 'An adult human body is built from around 37 trillion cells working together.', chips: ['Mammals', 'Birds', 'Fish', 'Insects'] },
  { key: 'wbc', file: 'white-blood-cell', scale: 1.4, rotY: -Math.PI / 4, name: 'White blood cell', tag: 'Immune cell', accent: '#8f84d6', soft: '#ebe8fa',
    lede: 'A mobile immune cell that patrols blood and lymph, hunting down invaders and cleaning up damage.',
    kv: [['Size', '7–20 µm'], ['Category', 'Immune cell'], ['Found in', 'Blood, lymph and bone marrow']],
    structs: [
      ['Lobed nucleus', 'Split into lobes so the cell can squeeze through gaps.', 'The segmented shape lets the cell slip between the cells of a blood vessel wall to reach an infection.', [0.554, 0.7, 0.701], 1],
      ['Granules', 'Sacs of enzymes that destroy captured microbes.', 'When the cell swallows a bacterium, granules fuse with it and release digestive enzymes.', [0.972, 0.764, 0.21], 1],
      ['Cell membrane', 'Reshapes itself to crawl and grab.', 'Ruffles and pseudopods reach out, wrap around invaders and pull the cell along surfaces.', [1.46, 0.578, -0.012], 1],
    ],
    fns: [['Phagocytosis', 'Engulfs and digests bacteria and debris.'], ['Alarm signals', 'Releases cytokines that call in other immune cells.'], ['Memory', 'Some types remember a pathogen for faster defence next time.']],
    know: 'Some white blood cells leave a blood vessel by slipping between the cells of its wall.', chips: ['Neutrophils', 'Lymphocytes', 'Monocytes'] },
  { key: 'neuron', file: 'neuron', scale: 1.8, rotY: -Math.PI / 4, name: 'Neuron', tag: 'Signal transmission', accent: '#d98b3a', soft: '#f8e8d6',
    lede: 'A nerve cell that receives, sums and sends electrical signals, wiring together the brain and body.',
    kv: [['Size', 'Body 4–100 µm'], ['Category', 'Excitable cell'], ['Found in', 'Brain, spinal cord and nerves']],
    structs: [
      ['Cell body', 'Holds the nucleus and supplies the neuron.', 'Proteins made here travel the full length of the axon, sometimes for a metre or more.', [-0.362, 0.138, 0.797], 1],
      ['Dendrites', 'Branches that receive incoming signals.', 'Thousands of synapses on the dendrites feed signals into the cell body.', [-1.054, 0.978, 1.485], 1],
      ['Myelin sheath', 'Insulation that speeds up the signal.', 'Gaps between the myelin segments let the pulse jump ahead, which makes it travel much faster.', [0.232, 0.089, -0.045], 1],
      ['Axon terminals', 'Pass the signal to the next cell.', 'Chemical messengers released here cross the synapse to the next neuron or a muscle.', [1.64, -0.299, -1.295], 0],
    ],
    fns: [['Receiving', 'Dendrites collect signals from other neurons.'], ['Integrating', 'The cell body adds up inputs and decides whether to fire.'], ['Transmitting', 'An electrical pulse races down the axon to the terminals.']],
    know: 'Signals can race along a myelinated axon at more than 100 metres per second.', chips: ['Sensory', 'Motor', 'Interneurons'] },
  { key: 'dna', file: 'dna', scale: 1.2, rotY: 0, name: 'DNA', tag: 'Genetic material', accent: '#4a7fd1', soft: '#e2ebfa',
    lede: 'Two strands wound into a double helix, carrying the instructions every living cell follows.',
    kv: [['Width', 'About 2 nm'], ['Category', 'Nucleic acid'], ['Found in', 'Nucleus, mitochondria, chloroplasts']],
    structs: [
      ['Sugar-phosphate backbone', 'The twisted rails of each strand.', 'Alternating sugars and phosphates form a strong outer rail that protects the bases inside.', [0.278, 1.371, 0.535], 1],
      ['Base pairs', 'A pairs with T, G pairs with C.', 'The order of these pairs spells out genes, three bases at a time.', [0.058, 1.232, -0.085], 1],
      ['Major groove', 'The wide gap where proteins read the code.', 'Proteins that switch genes on and off fit into this groove to read the bases without unzipping the helix.', null, 0],
    ],
    fns: [['Storing information', 'Encodes the instructions for building proteins.'], ['Copying', 'Unzips so each strand can template a new one.'], ['Inheritance', 'Passes the instructions from parent to offspring.']],
    know: 'Stretched out, the DNA in one human cell would be about two metres long.', chips: ['Every living thing', 'Many viruses'] },
];

/* ---------- three setup ---------- */
const gl = $('gl'), stageEl = document.querySelector('.stage');
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.08;
renderer.shadowMap.enabled = true;
gl.appendChild(renderer.domElement);
const scene = new THREE.Scene();
const envTex = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .04).texture;
scene.environment = envTex; scene.environmentIntensity = .85;
const camera = new THREE.PerspectiveCamera(38, 1, 0.05, 200);
const VIEW_DIR = new THREE.Vector3(.62, .42, 1).normalize(); // three-quarter view from front right, slightly above
scene.add(new THREE.HemisphereLight('#ffffff', '#f0dcc6', .6));
const key = new THREE.DirectionalLight('#fff1dc', 1.9); key.position.set(5, 8, 4);
key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.normalBias = .02;
Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 30 });
scene.add(key);
const fill = new THREE.DirectionalLight('#ffe6ea', .55); fill.position.set(-6, 3, -5); scene.add(fill);
const ground = new THREE.Mesh(new THREE.CircleGeometry(6, 48), new THREE.ShadowMaterial({ opacity: .1 }));
ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; controls.dampingFactor = .08; controls.enableZoom = false; // own wheel handler below releases the page at the zoom limits
controls.minPolarAngle = Math.PI * .08; controls.maxPolarAngle = Math.PI * .82;
renderer.domElement.style.touchAction = 'pan-y'; // vertical swipes scroll the page, horizontal swipes rotate

/* ---------- loading ---------- */
// Models: reference site's GLBs, kept local for preview only (rights unconfirmed, see BRIEF.md)
const gltf = new GLTFLoader().setDRACOLoader(new DRACOLoader().setDecoderPath('https://media.prettysites.io/cell-studio/draco/'));
const models = {}, pending = {};
async function fetchModel(c, onProgress) {
  const res = await fetch(`https://media.prettysites.io/cell-studio/models/${c.file}.glb`);
  if (!res.ok) throw new Error(`${c.file}: ${res.status}`);
  const total = +res.headers.get('content-length') || 0, reader = res.body.getReader(), chunks = [];
  let got = 0;
  for (;;) { const { done, value } = await reader.read(); if (done) break; chunks.push(value); got += value.length; onProgress(total ? got / total : 0); }
  const root = (await gltf.parseAsync(await new Blob(chunks).arrayBuffer(), '')).scene;
  root.traverse(o => { if (o.isMesh) o.castShadow = true; });
  const size = new THREE.Box3().setFromObject(root).getSize(new THREE.Vector3());
  root.scale.setScalar(2.3 * c.scale / Math.max(size.x, size.y, size.z));
  root.position.sub(new THREE.Box3().setFromObject(root).getCenter(new THREE.Vector3()));
  root.rotation.y = c.rotY;
  const holder = new THREE.Group(); holder.add(root);
  const box = new THREE.Box3().setFromObject(holder);
  holder.userData.radius = box.getBoundingSphere(new THREE.Sphere()).radius; holder.userData.minY = box.min.y;
  return holder;
}
function load(c) {
  if (models[c.key]) return Promise.resolve(models[c.key]);
  return pending[c.key] ||= fetchModel(c, p => progress(c, p)).then(h => { models[c.key] = h; snaps(c, h); return h; })
    .catch(e => { console.warn(e); delete pending[c.key]; throw e; });
}

/* ---------- snapshots: list thumbnails and structure close-ups ---------- */
const tr = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
tr.toneMapping = THREE.ACESFilmicToneMapping; tr.toneMappingExposure = 1.08;
const ts = new THREE.Scene(), tc = new THREE.PerspectiveCamera(30, 1, .01, 100);
ts.environment = new THREE.PMREMGenerator(tr).fromScene(new RoomEnvironment(), .04).texture; ts.environmentIntensity = .9;
ts.add(new THREE.HemisphereLight('#ffffff', '#f0dcc6', .8)); const tk = key.clone(); tk.castShadow = false; ts.add(tk);
const shots = {}; // key -> { card, [structName]: dataURL }
function shoot(h, w, ht, pos, look) {
  tr.setSize(w, ht); tc.aspect = w / ht; tc.updateProjectionMatrix(); tc.position.copy(pos); tc.lookAt(look);
  tr.render(ts, tc); return tr.domElement.toDataURL('image/webp', .9);
}
function snaps(c, h) {
  const parent = h.parent, rot = h.rotation.y; h.rotation.y = 0; ts.add(h); h.updateMatrixWorld();
  const r = h.userData.radius, s = shots[c.key] = {};
  s.card = shoot(h, 144, 168, VIEW_DIR.clone().multiplyScalar(r * 2.5), new THREE.Vector3());
  for (const [name, , , a] of c.structs) if (a) {
    const p = new THREE.Vector3(...a), out = p.clone().normalize().add(VIEW_DIR).normalize();
    s[name] = shoot(h, 152, 140, p.clone().addScaledVector(out, r * .55), p);
  }
  ts.remove(h); h.rotation.y = rot; if (parent) parent.add(h);
  const img = document.querySelector(`.card[data-k="${c.key}"] img`); if (img) img.src = s.card;
  if (want === c) renderStructs(c);
}

/* ---------- UI: list and panel ---------- */
const chev = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';
$('list').innerHTML = CELLS.map(c => `<button class="card glass" data-k="${c.key}" aria-pressed="false" style="--accent:${c.accent}"><img alt="" width="72" height="84"><span><b>${c.name}</b><small>${c.tag}</small></span>${chev}</button>`).join('');
let current = null, want = null, spin = true, flat = false;

function progress(c, p) { if (c === want) { const pct = Math.round(p * 100); $('barFill').style.width = pct + '%'; $('pct').textContent = pct + '%'; } }
function renderStructs(c) {
  $('p-structures').innerHTML = c.structs.map(([n, s, l, a], i) => `<div class="st" data-i="${i}"><button aria-expanded="false">${shots[c.key]?.[n] ? `<img src="${shots[c.key][n]}" alt="">` : '<span class="ph"></span>'}<span><b>${n}</b><span>${s}</span></span><i class="pm" aria-hidden="true">+</i></button><div class="more">${l}${a ? ' <a role="button" tabindex="0" data-show>Show on model</a>' : ''}</div></div>`).join('');
  $('p-structures').querySelectorAll('.st').forEach(el => {
    const b = el.querySelector('button');
    b.onclick = () => { const open = !el.classList.contains('open'); el.classList.toggle('open', open); b.setAttribute('aria-expanded', open); el.querySelector('.pm').textContent = open ? '−' : '+'; };
    const show = el.querySelector('[data-show]'); if (show) show.onclick = show.onkeydown = e => { if (e.type === 'keydown' && e.key !== 'Enter') return; focusOn(c.structs[el.dataset.i][3]); };
  });
}
function tab(name) {
  ['structures', 'functions', 'details'].forEach(t => { $('t-' + t).setAttribute('aria-selected', t === name); $('p-' + t).hidden = t !== name; });
}
['structures', 'functions', 'details'].forEach(t => $('t-' + t).onclick = () => tab(t));
document.querySelectorAll('nav a[data-tab]').forEach(a => a.onclick = () => tab(a.dataset.tab));

async function select(k) {
  const c = CELLS.find(x => x.key === k), i = CELLS.indexOf(c); want = c;
  const root = document.documentElement.style; root.setProperty('--accent', c.accent); root.setProperty('--accent-soft', c.soft);
  document.querySelectorAll('.card').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
  $('kName').textContent = c.name; $('kNum').textContent = `0${i + 1} / 0${CELLS.length}`; $('title').textContent = c.name; $('lede').textContent = c.lede;
  $('kv').innerHTML = c.kv.map(([a, b], j) => `<div class="${j === 2 ? 'wide' : ''}"><dt>${a}</dt><dd>${b}</dd></div>`).join('');
  renderStructs(c);
  $('p-functions').innerHTML = c.fns.map(([a, b]) => `<div class="fn"><b>${a}</b><span>${b}</span></div>`).join('');
  $('p-details').innerHTML = `<p class="know">${c.know}</p><div class="chips">${c.chips.map(x => `<span>${x}</span>`).join('')}</div><p class="note">Models are teaching illustrations, not to scale.</p>`;
  buildCallouts(c);
  if (!models[k]) { $('loadName').textContent = c.name; $('barFill').style.width = '0%'; $('pct').textContent = '0%'; $('loading').hidden = false; }
  let h; try { h = await load(c); } catch { $('loadName').textContent = `${c.name}: could not load`; return; }
  if (want !== c) return; // another cell was picked meanwhile
  $('loading').hidden = true;
  if (current) scene.remove(current);
  current = h; h.rotation.y = 0; scene.add(h); ground.position.y = h.userData.minY - .02; resetView();
}
document.querySelectorAll('.card').forEach(b => b.onclick = () => select(b.dataset.k));

/* ---------- callouts on the stage ---------- */
let calls = [];
function buildCallouts(c) {
  $('calls').innerHTML = ''; calls = [];
  c.structs.filter(s => s[4] && s[3]).forEach(([n, , , a]) => {
    const lead = Object.assign(document.createElement('span'), { className: 'lead off' });
    const dot = Object.assign(document.createElement('span'), { className: 'dot off' });
    const lab = Object.assign(document.createElement('button'), { className: 'call off', innerHTML: `<i></i>${n}` });
    lab.onclick = () => { tab('structures'); const el = [...document.querySelectorAll('.st')].find(e => e.querySelector('b').textContent === n); if (el && !el.classList.contains('open')) el.querySelector('button').click(); el?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
    $('calls').append(lead, dot, lab); calls.push({ a: new THREE.Vector3(...a), lead, dot, lab });
  });
}
const tmp = new THREE.Vector3(), ctr = new THREE.Vector3(), camDir = new THREE.Vector3();
function placeCallouts() {
  if (!current) return;
  const w = gl.clientWidth, h = gl.clientHeight, ox = gl.offsetLeft, oy = gl.offsetTop, sw = stageEl.clientWidth;
  ctr.set(0, 0, 0).project(camera); const cx = (ctr.x + 1) / 2 * w + ox, cy = (1 - ctr.y) / 2 * h + oy;
  camDir.copy(camera.position).normalize();
  const placed = []; // label boxes so far, to nudge overlapping labels apart
  calls.forEach(k => {
    tmp.copy(k.a).applyMatrix4(current.matrixWorld);
    const facing = tmp.clone().normalize().dot(camDir) > -.05;
    tmp.project(camera);
    const x = (tmp.x + 1) / 2 * w + ox, y = (1 - tmp.y) / 2 * h + oy;
    let dx = x - cx, dy = y - cy; const len = Math.hypot(dx, dy) || 1; dx /= len; dy /= len;
    // push the label outward from the model's centre so it sits just past the silhouette
    const rPx = current.userData.radius / (camera.position.distanceTo(controls.target) * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) * h * .5;
    const reach = Math.max(36, rPx * .92 - len + (w < 600 ? 18 : 40));
    const lw = k.lab.offsetWidth;
    let lx = x + dx * reach, ly = Math.min(Math.max(y + dy * reach * .8, 24), stageEl.clientHeight - 100);
    lx = Math.min(Math.max(lx, dx < 0 ? lw + 8 : 8), sw - (dx < 0 ? 8 : lw + 8));
    const left = dx < 0 ? lx - lw : lx, lh = k.lab.offsetHeight + 6;
    for (const p of placed) if (left < p.r && left + lw > p.l && Math.abs(ly - p.y) < lh) ly = p.y + (ly >= p.y ? lh : -lh);
    placed.push({ l: left, r: left + lw, y: ly });
    k.lab.style.transform = `translate(${left}px,${ly - 10}px)`;
    const ex = dx < 0 ? lx + 4 : lx - 4, ey = ly;
    const L = Math.hypot(x - ex, y - ey), ang = Math.atan2(y - ey, x - ex);
    k.lead.style.width = L + 'px'; k.lead.style.transform = `translate(${ex}px,${ey}px) rotate(${ang}rad)`;
    k.dot.style.transform = `translate(${x}px,${y}px)`;
    [k.lab, k.lead, k.dot].forEach(e => e.classList.toggle('off', !facing || !$('loading').hidden));
  });
}

/* ---------- view controls ---------- */
function homeDist() { const r = current?.userData.radius || 2; return r / Math.sin(THREE.MathUtils.degToRad(camera.fov / 2)) * (want?.key === 'dna' ? 1.08 : .84) * Math.max(1, .95 / camera.aspect); } // the tall helix needs more room
let dMin = 2, dMax = 20;
function resetView() {
  const d = homeDist(); dMin = d * .45; dMax = d * 1.8;
  controls.target.set(0, 0, 0); camera.position.copy(flat ? new THREE.Vector3(0, 0, 1) : VIEW_DIR).multiplyScalar(d); controls.update(); syncSlider();
}
function setDist(d) { d = THREE.MathUtils.clamp(d, dMin, dMax); const v = camera.position.clone().sub(controls.target).setLength(d); camera.position.copy(controls.target).add(v); syncSlider(); }
const sliderToDist = v => dMax * Math.pow(dMin / dMax, v / 100);
function syncSlider() { const d = camera.position.distanceTo(controls.target); $('zr').value = Math.round(Math.log(d / dMax) / Math.log(dMin / dMax) * 100); }
$('zr').oninput = e => setDist(sliderToDist(+e.target.value));
$('zin').onclick = () => setDist(camera.position.distanceTo(controls.target) * .85);
$('zout').onclick = () => setDist(camera.position.distanceTo(controls.target) * 1.18);
$('recenter').onclick = () => { if (current) current.rotation.y = 0; resetView(); };
function setMode(f) {
  flat = f; $('m3').setAttribute('aria-pressed', !f); $('m2').setAttribute('aria-pressed', f);
  // 2D: a narrow lens from far away flattens perspective into an illustration-like front view
  camera.fov = f ? 12 : 38; camera.updateProjectionMatrix(); controls.enableRotate = !f;
  if (current) current.rotation.y = 0; resetView();
}
$('m3').onclick = () => setMode(false); $('m2').onclick = () => setMode(true);
$('fs').onclick = () => document.fullscreenElement ? document.exitFullscreen() : stageEl.requestFullscreen?.();
function focusOn(a) {
  if (!current || !a) return;
  setMode(false); spin = false;
  const p = new THREE.Vector3(...a).applyMatrix4(current.matrixWorld), out = p.clone().normalize().add(VIEW_DIR).normalize();
  controls.target.copy(p).multiplyScalar(.6); camera.position.copy(p).addScaledVector(out, homeDist() * .55); controls.update(); syncSlider();
  stageEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
renderer.domElement.addEventListener('pointerdown', () => { spin = false; });
// wheel zooms the model, but once zoom hits its limit the wheel scrolls the page again, so it never traps
renderer.domElement.addEventListener('wheel', e => {
  if (!current || e.ctrlKey) return;
  const d = camera.position.distanceTo(controls.target), next = THREE.MathUtils.clamp(d * Math.exp(e.deltaY * .0012), dMin, dMax);
  if (Math.abs(next - d) < 1e-3) return;
  e.preventDefault(); setDist(next);
}, { passive: false });

/* ---------- search ---------- */
const INDEX = CELLS.flatMap(c => [...c.structs.map(s => ({ c, kind: 'structures', n: s[0], d: s[1] })), ...c.fns.map(f => ({ c, kind: 'functions', n: f[0], d: f[1] }))]);
$('q').oninput = e => {
  const q = e.target.value.trim().toLowerCase(), box = $('results');
  const hits = q ? INDEX.filter(x => (x.n + ' ' + x.d).toLowerCase().includes(q)).slice(0, 8) : [];
  box.innerHTML = hits.length ? hits.map((x, i) => `<button role="option" data-i="${i}">${x.n}<small>${x.c.name} · ${x.kind === 'structures' ? 'Structure' : 'Function'}</small></button>`).join('') : q ? '<button disabled>No matches</button>' : '';
  box.classList.toggle('on', !!q);
  box.querySelectorAll('[data-i]').forEach(b => b.onclick = async () => {
    const x = hits[b.dataset.i]; box.classList.remove('on'); e.target.value = '';
    await select(x.c.key); tab(x.kind);
    if (x.kind === 'structures') { const el = [...document.querySelectorAll('.st')].find(s => s.querySelector('b').textContent === x.n); el?.querySelector('button').click(); el?.scrollIntoView({ block: 'nearest' }); }
  });
};
$('q').onkeydown = e => { if (e.key === 'Escape') { e.target.value = ''; $('results').classList.remove('on'); } };
document.addEventListener('pointerdown', e => { if (!e.target.closest('.search')) $('results').classList.remove('on'); });

/* ---------- loop ---------- */
if (matchMedia('(prefers-reduced-motion: reduce)').matches) spin = false;
function size() { const w = gl.clientWidth, h = gl.clientHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); if (current) resetView(); }
new ResizeObserver(size).observe(gl); size();
let visible = true, last = performance.now();
new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(gl);
renderer.setAnimationLoop(now => {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (!visible || !current) return;
  if (spin && !flat) current.rotation.y += dt * .16;
  controls.update(); renderer.render(scene, camera); placeCallouts();
});

// debug aid for placing anchors: open with ?pick and click the model to log a model-space point
if (location.search.includes('pick')) window.__cs = { THREE, models, CELLS, load };
if (location.search.includes('pick')) renderer.domElement.addEventListener('click', e => {
  const r = renderer.domElement.getBoundingClientRect(), ray = new THREE.Raycaster();
  ray.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1), camera);
  const hit = current && ray.intersectObject(current, true)[0];
  if (hit) { const p = current.worldToLocal(hit.point.clone()); window.__picks = [...(window.__picks || []), p.toArray().map(v => +v.toFixed(3))]; console.log('pick', window.__picks.at(-1)); }
});

select('animal').finally(async () => { for (const c of CELLS) await load(c).catch(() => {}); });

