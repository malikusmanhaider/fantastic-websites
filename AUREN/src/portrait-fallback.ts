import type { PortraitState } from './portrait-renderer';

// Fetch a fresh CORS response instead of reusing an earlier plain <img> cache entry.
export async function loadPortrait(src: string, signal?: AbortSignal) {
  const response = await fetch(src, { mode: 'cors', credentials: 'omit', cache: 'reload', signal });
  if (!response.ok) throw new Error(`Portrait request failed (${response.status})`);
  const objectUrl = URL.createObjectURL(await response.blob());
  try {
    const image = new Image();
    image.src = objectUrl;
    await image.decode();
    return image;
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

const smooth = (a: number, b: number, value: number) => {
  const t = Math.max(0, Math.min(1, (value - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

// One-time static composition, matching the WebGL face/neck blend.
export function composeCyberPixels(base: Uint8ClampedArray, suit: Uint8ClampedArray, width: number, height: number) {
  const output = new Uint8ClampedArray(base.length);
  for (let y = 0; y < height; y++) {
    const v = (y + .5) / height, body = smooth(.26, .33, v);
    const cheekY = smooth(.08, .10, v) * (1 - smooth(.295, .33, v));
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4, u = (x + .5) / width;
      const cheek = smooth(.49, .54, u) * (1 - smooth(.64, .68, u)) * cheekY;
      const emission = smooth(.05, .22, (suit[i + 2] - suit[i]) / 255) * smooth(.3, .85, suit[i + 2] / 255);
      const baseAlpha = base[i + 3] / 255, suitAlpha = suit[i + 3] / 255;
      const alpha = baseAlpha * (1 - body) + suitAlpha * body;
      for (let c = 0; c < 3; c++) {
        const light = c === 0 ? .20 : c === 1 ? .65 : 1;
        const face = Math.min(255, base[i + c] + 255 * light * emission * cheek * .85);
        output[i + c] = alpha ? (face * baseAlpha * (1 - body) + suit[i + c] * suitAlpha * body) / alpha : 0;
      }
      output[i + 3] = alpha * 255;
    }
  }
  return output;
}

// Two static portraits plus a small reusable mask, never a frame sequence.
export function createPortraitFallback(canvas: HTMLCanvasElement, portraits: Promise<HTMLImageElement[]>, onReady: (ready: boolean) => void) {
  const view = document.createElement('canvas');
  view.className = canvas.className;
  view.dataset.renderer = '2d';
  canvas.after(view);
  const oldVisibility = canvas.style.visibility;
  canvas.style.visibility = 'hidden';
  const ctx = view.getContext('2d');
  const cyber = document.createElement('canvas');
  const cutout = document.createElement('canvas');
  const cyberCtx = cyber.getContext('2d', { willReadFrequently: true });
  const cutoutCtx = cutout.getContext('2d');
  let human: HTMLImageElement | null = null, disposed = false;
  let state: PortraitState = { x: 0, y: 0, radius: 148, reveal: 0 };
  const draw = () => {
    if (disposed || !human || !ctx || !cutoutCtx) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(2000000 / (rect.width * rect.height)));
    const width = Math.max(1, Math.round(rect.width * ratio)), height = Math.max(1, Math.round(rect.height * ratio));
    if (view.width !== width || view.height !== height) {
      view.width = cutout.width = width; view.height = cutout.height = height;
    }
    ctx.setTransform(width / rect.width, 0, 0, height / rect.height, 0, 0);
    cutoutCtx.setTransform(width / rect.width, 0, 0, height / rect.height, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, rect.width, rect.height);
    ctx.drawImage(human, 0, 0, rect.width, rect.height);
    if (state.reveal <= 0) return;
    const radius = Math.max(1, state.radius), opacity = Math.max(0, Math.min(1, state.reveal));
    const gradient = ctx.createRadialGradient(state.x, state.y, radius * .45, state.x, state.y, radius);
    for (let i = 0; i <= 16; i++) gradient.addColorStop(i / 16, `rgba(0,0,0,${opacity * (1 - smooth(0, 1, i / 16))})`);
    cutoutCtx.globalCompositeOperation = 'source-over';
    cutoutCtx.clearRect(0, 0, rect.width, rect.height);
    cutoutCtx.drawImage(cyber, 0, 0, rect.width, rect.height);
    cutoutCtx.globalCompositeOperation = 'destination-in';
    cutoutCtx.fillStyle = gradient; cutoutCtx.fillRect(0, 0, rect.width, rect.height);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = gradient; ctx.fillRect(0, 0, rect.width, rect.height);
    ctx.globalCompositeOperation = 'lighter';
    ctx.drawImage(cutout, 0, 0, rect.width, rect.height);
    ctx.globalCompositeOperation = 'source-over';
  };
  void portraits.then(([base, suit]) => {
    if (disposed || !ctx || !cyberCtx || !cutoutCtx) return;
    cyber.width = base.naturalWidth; cyber.height = base.naturalHeight;
    cyberCtx.drawImage(base, 0, 0, cyber.width, cyber.height);
    const basePixels = cyberCtx.getImageData(0, 0, cyber.width, cyber.height);
    cyberCtx.clearRect(0, 0, cyber.width, cyber.height);
    cyberCtx.drawImage(suit, 0, 0, cyber.width, cyber.height);
    const suitPixels = cyberCtx.getImageData(0, 0, cyber.width, cyber.height);
    basePixels.data.set(composeCyberPixels(basePixels.data, suitPixels.data, cyber.width, cyber.height));
    cyberCtx.putImageData(basePixels, 0, 0);
    human = base; draw(); onReady(true);
  }).catch(() => { if (!disposed) onReady(false); });
  return {
    update(next: PortraitState) { state = next; draw(); },
    dispose() { disposed = true; view.remove(); canvas.style.visibility = oldVisibility; view.width = cyber.width = cutout.width = 0; },
  };
}

