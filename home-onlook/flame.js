// Fire simulation: heat is injected along the bottom, carried upward by buoyancy
// through a turbulent wind field, and cooled by a scrolling noise map so the
// flames lick, split and shed flickering tips. Heat maps to the OriginKit flame palette.
const CELL = 4;        // CSS px per simulation cell
const DITHER = 0.15;   // faint ordered-dither texture over the smooth colours
const RISE = 0.95;     // base upward speed (cells per step)
const COOL = 0.014;    // how fast flames die out; lower = taller flames
const PALETTE = ['#F7F0E6', '#FFB52E', '#FF7A0A', '#E8330A', '#6A0A02']
  .map(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)));
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + 0.5) / 16);

// Burners along the bottom edge: x position (0..1), strength, width
const BURNERS = [
  [0.10, 1.0, 0.10], [0.25, 0.75, 0.08], [0.50, 0.35, 0.12],
  [0.72, 1.0, 0.07], [0.86, 0.8, 0.09], [0.99, 1.0, 0.07],
];

const canvas = document.querySelector('canvas.flames');
const ctx = canvas.getContext('2d');
let W, H, heat, next, img, burn;

// Cheap smooth value noise
const hash = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); };
function noise(x, y) {
  const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j;
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function resize() {
  W = Math.ceil(canvas.clientWidth / CELL);
  H = Math.ceil(canvas.clientHeight / CELL);
  canvas.width = W; canvas.height = H;
  heat = new Float32Array(W * H); next = new Float32Array(W * H);
  img = ctx.createImageData(W, H);
  burn = new Float32Array(W);
  for (let x = 0; x < W; x++) {
    const u = x / W;
    for (const [bx, k, w] of BURNERS) burn[x] += k * Math.exp(-(((u - bx) / w) ** 2));
  }
  for (let i = 0; i < 160; i++) step(i / 30); // warm up so the page never starts cold
}

function sample(x, y) { // bilinear read with edge clamp
  x = Math.max(0, Math.min(W - 1.001, x)); y = Math.max(0, Math.min(H - 1.001, y));
  const i = x | 0, j = y | 0, fx = x - i, fy = y - j, o = j * W + i;
  const top = heat[o] + (heat[o + 1] - heat[o]) * fx;
  const bot = heat[o + W] + (heat[o + W + 1] - heat[o + W]) * fx;
  return top + (bot - top) * fy;
}

function step(t) {
  // feed the burners with flickering fuel
  for (let y = H - 3; y < H; y++)
    for (let x = 0; x < W; x++)
      heat[y * W + x] = Math.min(1, burn[x] * (0.6 + 0.6 * noise(x * 0.12, t * 2.5)));

  for (let y = 0; y < H - 3; y++) {
    for (let x = 0; x < W; x++) {
      const o = y * W + x, h = heat[o];
      // turbulent wind + slow sway; hot air rises faster (buoyancy)
      const vx = (noise(x * 0.06, y * 0.05 - t * 0.9) - 0.5) * 1.3 + 0.3 * Math.sin(t * 0.45 + y * 0.025);
      const vy = RISE + h * 1.1;
      // advect, then diffuse a little so edges stay soft
      let v = sample(x - vx, y + vy) * 0.6
        + (sample(x - vx - 1, y + vy) + sample(x - vx + 1, y + vy)
          + sample(x - vx, y + vy - 1) + sample(x - vx, y + vy + 1)) * 0.1;
      // uneven cooling, scrolling upward, breaks flames into tongues and embers
      const c = noise(x * 0.07, y * 0.07 + t * 1.4);
      v -= COOL * (0.25 + 1.6 * c * c);
      next[o] = v > 0 ? v : 0;
    }
  }
  for (let o = (H - 3) * W; o < W * H; o++) next[o] = heat[o];
  [heat, next] = [next, heat];
}

function draw() {
  const d = img.data;
  for (let y = 0, o = 0, p = 0; y < H; y++) {
    for (let x = 0; x < W; x++, o++, p += 4) {
      const pos = Math.pow(Math.min(heat[o], 1), 1.5) * 4; // ember only at the hottest core
      const lo = Math.min(Math.floor(pos), 3), fr = pos - lo;
      const a = PALETTE[lo], b = PALETTE[lo + 1];
      const dot = fr > BAYER[(y & 3) * 4 + (x & 3)] ? b : a;
      for (let ch = 0; ch < 3; ch++) {
        const smooth = a[ch] + (b[ch] - a[ch]) * fr;
        d[p + ch] = smooth + (dot[ch] - smooth) * DITHER;
      }
      d[p + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
}

resize();
addEventListener('resize', () => { resize(); draw(); });
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  draw();
} else {
  let last = 0;
  const loop = t => {
    if (t - last > 33) { step(t / 1000); draw(); last = t; }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
