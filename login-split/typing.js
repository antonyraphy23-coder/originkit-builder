// Types example prompts into the demo bar, flaring the fire as each one "sends"
const PROMPTS = [
  'Ask OriginKit to build your saas startup.',
  'A landing page for a sourdough bakery.',
  'A portfolio for a motion designer.',
  'Invoicing for freelancers, warm and calm.',
];
const out = document.getElementById('typed');

if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
  out.textContent = PROMPTS[0];
} else {
  const wait = ms => new Promise(r => setTimeout(r, ms));
  (async () => {
    for (let i = 0; ; i = (i + 1) % PROMPTS.length) {
      const text = PROMPTS[i];
      for (let n = 1; n <= text.length; n++) { out.textContent = text.slice(0, n); await wait(45 + Math.random() * 45); }
      await wait(1400);
      if (typeof ignite === 'function') ignite(); // flare from flame.js
      await wait(900);
      for (let n = text.length; n >= 0; n--) { out.textContent = text.slice(0, n); await wait(18); }
      await wait(400);
    }
  })();
}
