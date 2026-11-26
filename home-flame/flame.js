// Animated flames, ordered-dithered (Bayer 4x4) between a 5-colour flame palette.
const CELL = 3; // CSS px per dither pixel
const PALETTE = ['#F7F0E6', '#FFB52E', '#FF7A0A', '#E8330A', '#6A0A02']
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
  const live = FLAMES.map(([x, y, rx, ry, k], i) => [
    x + 0.015 * Math.sin(s * 0.4 + i * 2.3),
    y + 0.03 * Math.sin(s * 0.6 + i),
    rx,
    ry * (1 + 0.1 * Math.sin(s * 0.9 + i * 1.7)),
    k,
  ]);
  for (let py = 0, p = 0; py < H; py++) {
    const v0 = py / H;
    for (let px = 0; px < W; px++, p += 4) {
      const u = px / W;
      // licking tongues: push the field upward in waves, stronger near the bottom
      const v = v0 + 0.035 * v0 * Math.sin(u * 16 + s * 1.8) + 0.02 * Math.sin(u * 7 - s * 1.1);
      let f = 0;
      for (const [x, y, rx, ry, k] of live) {
        const dx = (u - x) / rx, dy = (v - y) / ry;
        f += k * Math.exp(-3.2 * (dx * dx + dy * dy));
      }
      const pos = Math.min(Math.pow(f * 0.62, 1.25), 1) * 4; // 0..4 across the palette
      const lo = Math.floor(pos);
      const idx = Math.min(lo + (pos - lo > BAYER[(py & 3) * 4 + (px & 3)] ? 1 : 0), 4);
      const c = PALETTE[idx];
      d[p] = c[0]; d[p + 1] = c[1]; d[p + 2] = c[2]; d[p + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
}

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
