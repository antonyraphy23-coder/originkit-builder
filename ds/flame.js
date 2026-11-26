// Animated flames, ordered-dithered (Bayer 4x4) between a 5-colour flame palette.
const CELL = 3; // CSS px per dither pixel (finer than the bold version)
const DITHER = 0.22; // 0 = smooth gradient, 1 = full dither
const LIFT = 0.06;    // how far the flames rise (share of page height)
const STRETCH = 1.2;  // how tall the flames are
// Theme-aware fire: light = cream base, dark = black base (logo-warm reds → yellow)
const DARK = document.documentElement.dataset.theme === 'dark';
const HEAT = DARK ? 0.9 : 0.62, CURVE = DARK ? 1.05 : 1.25;
const PALETTE = (DARK ? ['#0A0A0A', '#8A1A04', '#E8440C', '#FF8E1A', '#FFCF55']
                      : ['#F7F0E6', '#FFB52E', '#FF7A0A', '#E8330A', '#6A0A02'])
  .map(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)));
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + 0.5) / 16);

// Flame bodies in page-relative units: x, y, radius x, radius y, strength
const FLAMES = [
  [0.11, 1.02, 0.30, 0.46, 1.0],
  [0.26, 0.96, 0.26, 0.30, 0.7],
  [0.50, 1.06, 0.45, 0.22, 0.4],
  [0.73, 1.04, 0.17, 0.56, 1.0],
  [0.86, 1.00, 0.28, 0.36, 0.7],
  [0.98, 0.88, 0.15, 0.66, 1.0],
];

const FIRE = 1;        // strength of the fire turbulence; 0 = original smooth motion

// Cheap smooth value noise, used for rising turbulence and flicker
const hash = (i, j) => { // integer hash, much cheaper than sin
  let h = Math.imul(i | 0, 374761393) + Math.imul(j | 0, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
function noise(x, y) {
  const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j;
  const u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

const canvas = document.querySelector('canvas.flames');
const ctx = canvas.getContext('2d');
let img, W, H;

function resize() {
  W = Math.ceil(canvas.clientWidth / CELL);
  H = Math.ceil(canvas.clientHeight / CELL);
  canvas.width = W; canvas.height = H;
  img = ctx.createImageData(W, H);
}

function draw(t) {
  const s = t / 1000, d = img.data;
  const fl = flare(t);
  const live = FLAMES.map(([x, y, rx, ry, k], i) => [
    x + 0.015 * Math.sin(s * 0.4 + i * 2.3),
    y - LIFT + 0.03 * Math.sin(s * 0.6 + i),
    rx,
    ry * STRETCH * (1 + 0.1 * Math.sin(s * 0.9 + i * 1.7)) * (1 + FLARE * fl),
    k * (1 + FIRE * 0.12 * (noise(i * 7.3, s * 2.2) - 0.5)) * (1 + FLARE * 0.5 * fl), // fuel flicker + flare
  ]);
  for (let py = 0, p = 0; py < H; py++) {
    const v0 = py / H;
    for (let px = 0; px < W; px++, p += 4) {
      const u = px / W;
      // licking tongues: push the field upward in waves, stronger near the bottom
      const v = v0 + 0.035 * v0 * Math.sin(u * 16 + s * 1.8) + 0.02 * Math.sin(u * 7 - s * 1.1);
      // rising turbulence: noise that scrolls upward bends the edges into licking tongues
      const tu = u + FIRE * 0.018 * (noise(u * 9, v0 * 6 + s * 1.6) - 0.5);
      const tv = v + FIRE * 0.05 * v0 * (noise(u * 14 + 40, v0 * 9 + s * 2.4) - 0.5);
      let f = 0;
      for (const [x, y, rx, ry, k] of live) {
        const dx = (tu - x) / rx, dy = (tv - y) / ry;
        f += k * Math.exp(-3.2 * (dx * dx + dy * dy));
      }
      // uneven cooling near the tips: faint mottling where the flame thins out
      if (f > 0.02 && f < 0.9) f *= 1 - FIRE * 0.18 * (1 - f / 0.9) * noise(u * 18, v0 * 14 + s * 3);
      const pos = Math.min(Math.pow(f * HEAT, CURVE), 1) * 4; // 0..4 across the palette
      const lo = Math.min(Math.floor(pos), 3), fr = pos - lo;
      const a = PALETTE[lo], b = PALETTE[lo + 1];
      const dot = fr > BAYER[(py & 3) * 4 + (px & 3)] ? b : a;
      // smooth blend between palette stops, with a little of the dithered dot mixed in
      for (let ch = 0; ch < 3; ch++) {
        const smooth = a[ch] + (b[ch] - a[ch]) * fr;
        d[p + ch] = smooth + (dot[ch] - smooth) * DITHER;
      }
      d[p + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
}

// Flare: a quick surge when a prompt is sent, easing back over ~1.6s
const FLARE_MS = 1600;
const FLARE = 0.22;     // how far the flames surge on send
let flareAt = -1e9;
function flare(t) {
  const k = (t - flareAt) / FLARE_MS;
  if (k < 0 || k > 1) return 0;
  return k < 0.15 ? k / 0.15 : Math.pow(1 - (k - 0.15) / 0.85, 2); // fast rise, soft fall
}
const ignite = () => { flareAt = performance.now(); };
document.querySelector('.btn.send')?.addEventListener('click', ignite);
document.querySelector('.prompt textarea')?.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) ignite();
});

resize();
addEventListener('resize', resize);
if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  draw(0);
} else {
  let last = 0;
  const loop = t => {
    if (t - last > 33) { draw(t); last = t; } // ~30fps is plenty for slow flames
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
