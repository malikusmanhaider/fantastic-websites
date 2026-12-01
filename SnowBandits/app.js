// Noel Avenue: facade split → street fan-out → scroll day→night with camera tilt and rising ledge
(() => {
  // ---- assets: Higgsfield GPT Image 2 plates, resized by build-assets.py (BASE moves to media.prettysites.io/noel-ny/ on release) ----
  const BASE = "assets/img/";
  const ASSETS = { // v3 plates: realistic photos generated in the owner's ChatGPT (1536×1024); band from v2
    day: { ratio: 1.5, sizes: [1280, 1536] },
    night: { sizes: [1280, 1536] },
    facade: { ratio: 1.5, sizes: [1280, 1536] },
    band: { sizes: [1280, 1600, 1920, 2496] },
  };
  const NIGHT_SHIFT = 0; // measured day/night misalignment (fraction of width), see BRIEF.md
  // piece borders A..H in image-width fractions, placed in the gaps between signs (BRIEF.md)
  const CUTS = [0, .24, .33, .374, .405, .687, .76, .86, 1];
  const MIRROR = .09; // extra mirrored image beyond the outer edges (prompt)
  const COLS = 48;

  // ponytail: capped at 2496 px — two 3504 px textures + mipmaps (~90 MB GPU) lost the WebGL context on the owner's machine
  const src = (key, css) => { const s = ASSETS[key].sizes.filter(w => w <= 2496), need = css * Math.min(devicePixelRatio || 1, 2); return `${BASE}${key}-${s.find(w => w >= need) || s[s.length - 1]}.webp`; };

  // ---- curves (30 fps tables) ----
  const S = [0, 0, 1, 2, 3, 6, 10, 15, 22, 30, 40, 51, 64, 79, 95, 112, 129, 148, 166.5, 185, 203.5, 222, 240.5, 259, 277.5, 296, 314.5, 333, 351.5].map(v => v / 664);
  const P = [0, .005, .012, .019, .021, .03, .043, .061, .082, .109, .141, .176, .216, .261, .308, .358, .41, .464, .518, .573, .626, .678, .727, .773, .814, .852, .885, .915, .938, .958, .972, .983, .992, .996, .999, 1];
  const NIGHT = [0, .02, .04, .05, .07, .09, .11, .14, .18, .21, .26, .30, .36, .41, .48, .54, .60, .67, .74, .79, .85, .91, .98, 1];
  const PAN = [0, .25, .5, 1.25, .5, 4.25, 6.5, 9.5, 13.25, 17.5, 22.5, 28.25, 34.25, 40.75, 47.75, 55.25, 62.75, 70.5, 78.5, 86.5, 94.25, 101.5, 108.5, 114.75, 120.75, 125.75, 130.25, 133.75, 136.5, 138.5, 139.5, 139.75].map(v => v / 139.75);
  const BAND = [1.02, .978, .95, .921, .895, .871, .851, .834, .818, .807, .801, .799];
  const look = (t, i) => { i = Math.max(0, Math.min(t.length - 1, i)); const a = Math.floor(i), f = i - a; return a + 1 < t.length ? t[a] + (t[a + 1] - t[a]) * f : t[a]; };
  const INTRO_END = (P.length - 1) / 30; // ≈1.17 s of intro curve, now scrubbed by scroll
  const CREW_RATIO = 3.129; // width/height of assets/img/crew.webp (compose-crew.py); keep the CSS .crew-wrap height in sync
  const HOLD = .4; // prompt: timed intro starts .4 s after everything is ready; scroll then drives night, tilt and ledge
  let t0 = 0, introDone = false;
  const BAND_END = .76; // keep .band-in height (18svh) = 1 − BAND_END − 6svh lip // ledge settles higher than the prompt's .799 so title, CTA, button and address fit
  const LIFT = .1; // small uniform lift on top of the prompt's tilt so the road shows; coverage 1.26 − .1 − .32 = .84 ≥ BAND_END
  const rise = d => LIFT + Math.min(.32, .022 + 1.02 * Math.pow(Math.abs(d), 1.5)); // keep in sync with the vertex shader

  const hero = document.getElementById("hero"), layers = document.getElementById("layers"), band = document.getElementById("band"), title = document.getElementById("title");
  const halfL = document.getElementById("halfL"), halfR = document.getElementById("halfR"), world = hero.querySelector(".world");
  const q = new URLSearchParams(location.search); // ponytail: ?reduced and ?nogl are QA switches for the two fallbacks
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches || q.has("reduced");
  history.scrollRestoration = "manual";
  scrollTo(0, 0);

  let W = 0, H = 0, px = 0, pw = 0, ph = 0, pieces = [], imgs = {}, gl = null, glr = null, mode = "wait";
  let sCur = 0, sVel = 0, last = 0, running = false;
  let ci = 0; // one line per word, letters staggered across both lines
  title.innerHTML = title.textContent.split(" ").map(w => `<span class="ln">${[...w].map(c => `<span class="ch" aria-hidden="true" style="--i:${ci++}">${c}</span>`).join("")}</span>`).join("");

  // ---- geometry ----
  function measure() {
    W = hero.clientWidth; H = hero.clientHeight;
    ph = Math.max(W / ASSETS.day.ratio, 1.26 * H); pw = ASSETS.day.ratio * ph; px = (W - pw) / 2;
    pieces = CUTS.slice(0, -1).map((u0, i) => {
      const u1 = CUTS[i + 1];
      const a = Math.max(0, px + u0 * pw), b = Math.min(W, px + u1 * pw);
      const c = (a + b) / 2 / W, hasCentre = px + u0 * pw <= W / 2 && px + u1 * pw >= W / 2;
      const travel = hasCentre ? 0 : .93 * Math.abs(c - .5) * W;
      return { i, u0: i === 0 ? -MIRROR : u0, u1: i === 7 ? 1 + MIRROR : u1, dir: c < .5 ? 1 : -1, travel, lead: Math.max(0, .25 * (.41 - travel / W)), off: 0 };
    });
    pieces.order = [...pieces].sort((p, q) => p.travel - q.travel); // inner first, outer on top

    // facade halves
    const fr = ASSETS.facade.ratio;
    let fh = H, fw = fr * H; if (W / H > fr) { fw = W; fh = W / fr; }
    const gap = 8.5 / 664 * W;
    for (const [el, left] of [[halfL, W / 2 - gap - fw / 2], [halfR, -fw / 2]]) {
      el.style.width = `${W / 2 - gap}px`;
      Object.assign(el.firstElementChild.style, { width: `${fw}px`, height: `${fh}px`, left: `${left}px`, top: `${(H - fh) / 2}px` });
    }
    // ledge band + title
    band.style.height = `${(1 - BAND_END + .03) * H}px`;
    placeTitle();
    // fallback plates
    for (const im of world.children) Object.assign(im.style, { left: `${px}px`, width: `${pw}px`, height: `${ph}px` });
    if (mode === "gl") sizeGL(); else if (mode === "dom") buildDom();
    sizeSnow();
  }

  // ---- title: as big and as low as possible without covering any sign at the end of the scroll (owner) ----
  // sign boxes on the day plate as [u0, u1, v0, v1] fractions, measured 2026-11-26 (BRIEF.md)
  const SIGNS = [[.070, .135, .044, .425], [.044, .213, .425, .586], [.287, .314, .327, .525], [.349, .368, .435, .58], [.38, .397, .492, .60],
    [.653, .677, .30, .523], [.697, .719, .409, .569], [.896, .967, .041, .483]];
  function placeTitle() {
    title.style.fontSize = "100px";
    const kW = Math.max(...[...title.children].map(l => l.getBoundingClientRect().width)) / 100, kH = 1.9, pad = 14;
    // the title sits between the nav and the top of the crew strip that climbs over the ledge
    const crewTop = BAND_END * H + .014 * H - Math.min(.42 * H, .94 * W / CREW_RATIO);
    const navB = document.querySelector("nav").getBoundingClientRect().bottom, ledge = crewTop + 24, target = (navB + crewTop) / 2;
    const boxes = SIGNS.map(([u0, u1, v0, v1]) => {
      const x0 = px + u0 * pw, x1 = px + u1 * pw, lift = rise(((x0 + x1) / 2 - W / 2) / Math.max(W, H)) * H; // end state: pan = 1
      return [x0 - pad, x1 + pad, v0 * ph - lift - pad, v1 * ph - lift + pad];
    });
    // first try to stay within .08H of the target, then anywhere; largest size that fits wins
    for (const tol of [.08 * H, Infinity]) for (let fs = Math.min(.1 * H, .14 * W); fs >= .05 * H; fs -= 2) {
      const w = kW * fs, h = kH * fs, l = W / 2 - w / 2, r = W / 2 + w / 2;
      let best = null;
      for (let cy = navB + 10 + h / 2; cy <= ledge - 24 - h / 2; cy += 4) {
        const free = Math.abs(cy - target) <= tol && boxes.every(([x0, x1, y0, y1]) => x1 < l || x0 > r || y1 < cy - h / 2 || y0 > cy + h / 2);
        if (free && (best === null || Math.abs(cy - target) < Math.abs(best - target))) best = cy;
      }
      if (best !== null) { title.style.fontSize = `${fs}px`; title.style.top = `${best}px`; return; }
    }
    const fs = .05 * H; title.style.fontSize = `${fs}px`; title.style.top = `${navB + 10 + kH * fs / 2}px`;
  }

  // ---- loading ----
  function load(key, cssW) {
    const im = new Image();
    im.crossOrigin = "anonymous"; im.decoding = "async";
    im.src = src(key, cssW);
    return im.decode().then(() => (imgs[key] = im));
  }
  function start() {
    W = hero.clientWidth; H = hero.clientHeight;
    const streetCss = Math.max(W, H * 1.26 * ASSETS.day.ratio);
    const timer = setTimeout(() => mode === "wait" && plates(), 9000);
    Promise.all([load("day", streetCss), load("night", streetCss), load("facade", Math.max(W, H * ASSETS.facade.ratio)), load("band", W), document.querySelector(".crew").decode().catch(() => {}), document.fonts.ready]) // crew decoded up front: decoding it when night lands stalled ~0.3 s
      .then(() => {
        if (mode !== "wait") return;
        clearTimeout(timer);
        halfL.firstElementChild.src = halfR.firstElementChild.src = imgs.facade.src;
        band.style.backgroundImage = `url("${imgs.band.src}")`;
        mode = initGL() ? "gl" : "dom";
        measure();
        t0 = performance.now();
        if (reduced) { introDone = true; setFacade(1); } // prompt: no intro for reduced motion
        kick();
      })
      .catch(() => mode === "wait" && plates());
  }

  // ---- WebGL2 ----
  function initGL() {
    const c = document.createElement("canvas");
    gl = c.getContext("webgl2", { alpha: false, antialias: true, premultipliedAlpha: false });
    if (!gl || q.has("nogl")) return (gl = null), false;
    layers.appendChild(c);
    const vs = `#version 300 es
      in vec2 aUV; uniform vec2 uRes; uniform vec3 uPlate; uniform float uPan, uOff; out vec2 vUV;
      void main() {
        float xf = uPlate.x + aUV.x * uPlate.y;
        float d = (xf - uRes.x * .5) / max(uRes.x, uRes.y); // ponytail: max() tames the tilt on portrait phones; desktop = prompt's /W
        float r = ${LIFT.toFixed(3)} + min(.32, .022 + 1.02 * pow(abs(d), 1.5)); // prompt's camera-tilt curve + small lift so the road shows
        float x = xf + uOff, y = aUV.y * uPlate.z - uPan * r * uRes.y;
        gl_Position = vec4(x / uRes.x * 2. - 1., 1. - y / uRes.y * 2., 0., 1.);
        vUV = aUV;
      }`;
    const fs = `#version 300 es
      precision highp float; in vec2 vUV; uniform sampler2D uDay, uNightTex; uniform float uNight, uShift, uTime; out vec4 o;
      void main() {
        float u = vUV.x; u = u < 0. ? -u : (u > 1. ? 2. - u : u);
        vec4 a = texture(uDay, vec2(u, vUV.y));
        vec3 b = texture(uNightTex, vec2(u + uShift * clamp((.87 - u) / .37, 0., 1.), vUV.y)).rgb;
        // twinkling garland bulbs: bright, warm-white (low saturation) pixels pulse on their own phase per small cell; neon stays steady
        float lum = dot(b, vec3(.299, .587, .114)), sat = max(b.r, max(b.g, b.b)) - min(b.r, min(b.g, b.b));
        float bulb = smoothstep(.62, .9, lum) * (1. - smoothstep(.28, .5, sat));
        float h = fract(sin(dot(floor(vec2(u, vUV.y) * vec2(520., 346.)), vec2(12.9898, 78.233))) * 43758.5453);
        float tw = .5 + .5 * sin(uTime * (1.2 + 2.6 * h) + h * 6.2832);
        b *= 1. + bulb * (tw * 1.1 - .45);
        o = vec4(mix(a.rgb, b, uNight), 1.);
      }`;
    const prog = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
      const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { c.remove(); gl = null; return false; }
      gl.attachShader(prog, s);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { c.remove(); gl = null; return false; }
    gl.useProgram(prog);
    const U = n => gl.getUniformLocation(prog, n);
    glr = { c, U: { res: U("uRes"), plate: U("uPlate"), pan: U("uPan"), off: U("uOff"), night: U("uNight"), shift: U("uShift"), time: U("uTime") }, aUV: gl.getAttribLocation(prog, "aUV"), bufs: [] };
    [["day", 0, "uDay"], ["night", 1, "uNightTex"]].forEach(([k, unit, name]) => {
      const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, imgs[k]);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.uniform1i(U(name), unit);
    });
    gl.uniform1f(glr.U.shift, NIGHT_SHIFT);
    c.addEventListener("webglcontextlost", e => { e.preventDefault(); c.remove(); gl = null; mode = "dom"; measure(); kick(); });
    return true;
  }
  function sizeGL() {
    const dpr = Math.min(devicePixelRatio || 1, 2), c = glr.c;
    c.width = Math.round(W * dpr); c.height = Math.round(H * dpr); c.style.width = `${W}px`; c.style.height = `${H}px`;
    gl.viewport(0, 0, c.width, c.height);
    glr.bufs.forEach(b => gl.deleteBuffer(b));
    glr.bufs = pieces.map(p => {
      const v = [];
      for (let k = 0; k <= COLS; k++) { const u = p.u0 + (p.u1 - p.u0) * k / COLS; v.push(u, 0, u, 1); }
      const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW);
      return b;
    });
  }
  function drawGL(night, pan) {
    gl.uniform2f(glr.U.res, W, H); gl.uniform3f(glr.U.plate, px, pw, ph);
    gl.uniform1f(glr.U.pan, pan); gl.uniform1f(glr.U.night, night); gl.uniform1f(glr.U.time, reduced ? 0 : performance.now() / 1000);
    gl.clearColor(.92, .88, .84, 1); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.enableVertexAttribArray(glr.aUV);
    for (const p of pieces.order) {
      gl.bindBuffer(gl.ARRAY_BUFFER, glr.bufs[p.i]);
      gl.vertexAttribPointer(glr.aUV, 2, gl.FLOAT, false, 0, 0);
      gl.uniform1f(glr.U.off, p.off);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, (COLS + 1) * 2);
    }
  }

  // ---- no-WebGL2 fallback: one div per piece with a day and a night canvas ----
  function sliceTo(cv, im, u0, u1, w, h) {
    const x = cv.getContext("2d"), iw = im.naturalWidth, ih = im.naturalHeight, span = u1 - u0, at = u => (u - u0) / span * w;
    const a = Math.max(u0, 0), b = Math.min(u1, 1);
    if (a < b) x.drawImage(im, a * iw, 0, (b - a) * iw, ih, at(a), 0, (b - a) / span * w, h);
    if (u0 < 0) { x.save(); x.translate(at(0), 0); x.scale(-1, 1); x.drawImage(im, 0, 0, -u0 * iw, ih, 0, 0, -u0 / span * w, h); x.restore(); }
    if (u1 > 1) { const l = (u1 - 1) / span * w; x.save(); x.translate(at(1), 0); x.scale(-1, 1); x.drawImage(im, (2 - u1) * iw, 0, (u1 - 1) * iw, ih, -l, 0, l, h); x.restore(); }
  }
  function buildDom() {
    layers.replaceChildren();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    for (const p of pieces.order) {
      const w = (p.u1 - p.u0) * pw, el = document.createElement("div");
      el.className = "piece";
      Object.assign(el.style, { left: `${px + p.u0 * pw}px`, width: `${w}px`, height: `${ph}px` });
      p.rise = rise((px + (p.u0 + p.u1) / 2 * pw - W / 2) / Math.max(W, H));
      [imgs.day, imgs.night].forEach(im => {
        const cv = document.createElement("canvas"); cv.width = Math.ceil(w * dpr); cv.height = Math.ceil(ph * dpr);
        sliceTo(cv, im, p.u0, p.u1, cv.width, cv.height); el.appendChild(cv);
      });
      p.el = el; p.nightCv = el.lastChild; layers.appendChild(el);
    }
  }
  function drawDom(night, pan) {
    for (const p of pieces) { p.el.style.transform = `translate3d(${p.off}px, ${-pan * p.rise * H}px, 0)`; p.nightCv.style.opacity = night; }
  }

  // ---- last-resort plates (images late or failed) ----
  function plates() {
    mode = "plates";
    const d = document.getElementById("plateDay"), n = document.getElementById("plateNight");
    d.src = src("day", 800); n.src = src("night", 800);
    world.classList.add("on"); introDone = true; setFacade(1); measure(); kick();
  }
  // s = how far each facade block has moved (fraction of W); scroll-driven, so it also closes again on the way up
  function setFacade(s) {
    const gone = s * W > W / 2 + 2;
    halfL.style.display = halfR.style.display = gone ? "none" : "";
    layers.style.clipPath = gone ? "" : `inset(0 ${Math.max(0, W / 2 - (8.5 / 664 + s - 8 / 664) * W)}px)`;
    if (!gone) { halfL.style.transform = `translate3d(${-s * W}px,0,0)`; halfR.style.transform = `translate3d(${s * W}px,0,0)`; }
  }

  // ---- loop ----
  function frame(now) {
    const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
    let settled = true;
    // load intro (prompt 6.1): time-driven, once
    if (!introDone && mode !== "plates") {
      const T = (now - t0) / 1000 - HOLD;
      setFacade(T < 0 ? 0 : look(S, T * 30));
      for (const p of pieces) p.off = p.dir * (1 - look(P, (T + p.lead) * 30)) * p.travel;
      if (T >= INTRO_END) { introDone = true; setFacade(1); for (const p of pieces) p.off = 0; }
    }
    // scroll (prompt 6.2): day → night, camera tilt, ledge; target held at 0 until the intro lands
    const max = document.documentElement.scrollHeight - innerHeight;
    const sp = introDone && max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    if (reduced) { sCur = sp; sVel = 0; }
    else {
      const w = 9, a = w * w * (sp - sCur) - 2 * w * sVel;
      sVel += a * dt; sCur += sVel * dt;
      if (Math.abs(sp - sCur) < 1e-4 && Math.abs(sVel) < 1e-4) { sCur = sp; sVel = 0; } else settled = false;
    }
    const k = 113 + sCur * 35, night = look(NIGHT, k - 113), pan = look(PAN, k - 116);
    band.style.transform = `translate3d(0,${(BAND_END + (look(BAND, k - 137) - .799) * (1.02 - BAND_END) / (1.02 - .799)) * H}px,0)`;
    hero.classList.toggle("in", k >= 146 || (k >= 143 && hero.classList.contains("in")));
    if (mode === "gl") drawGL(night, pan);
    else if (mode === "dom") drawDom(night, pan);
    else if (mode === "plates") { const n = document.getElementById("plateNight"); n.style.opacity = night; world.style.transform = `translate3d(0,${-.2 * pan * H}px,0)`; }
    if (!reduced) { snow(dt, night); settled = false; } // snow and twinkling bulbs keep the loop alive (rAF pauses in hidden tabs)
    if (settled) { running = false; last = 0; } else requestAnimationFrame(frame);
  }

  // ---- falling snow: light in the sunny day, heavier as night falls; off for reduced motion ----
  const snowCv = document.getElementById("snow"), sx = snowCv.getContext("2d"), flakes = [];
  function sizeSnow() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    snowCv.width = Math.round(W * dpr); snowCv.height = Math.round(H * dpr); sx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(420, W * H / 3200));
    while (flakes.length < n) {
      const z = Math.random() ** 2; // most flakes far and small, a few big and close
      flakes.push({ x: Math.random() * W, y: Math.random() * H, r: .7 + z * 3.4, v: 28 + z * 110, sw: 8 + z * 26, ph: Math.random() * 6.28, a: .45 + z * .5 });
    }
    flakes.length = n;
  }
  function snow(dt, night) {
    sx.clearRect(0, 0, W, H);
    const t = performance.now() / 1000, count = Math.round(flakes.length * (.35 + .65 * night));
    sx.fillStyle = "#fff";
    for (let i = 0; i < count; i++) {
      const f = flakes[i];
      f.y += f.v * dt; f.x += 12 * dt;
      if (f.y > H + 6) { f.y = -6; f.x = Math.random() * W; }
      if (f.x > W + 6) f.x = -6;
      sx.globalAlpha = f.a;
      sx.beginPath(); sx.arc(f.x + Math.sin(t * .8 + f.ph) * f.sw * .3, f.y, f.r, 0, 6.2832); sx.fill();
    }
    sx.globalAlpha = 1;
  }
  function kick() { if (!running && mode !== "wait") { running = true; requestAnimationFrame(frame); } }

  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { if (mode !== "wait") { measure(); kick(); } }, 120); });
  addEventListener("scroll", kick, { passive: true });
  start();
})();

