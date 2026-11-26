(() => {
// H — provider rail, quick search across all models, inline effort chip with pop-up slider
const MODELS = [
  { id: 'opus55', name: 'Opus 5.5', prov: 'claude', efforts: ['Low', 'Medium', 'High', 'Extra high', 'Max'], def: 2 },
  { id: 'fable52', name: 'Fable 5.2', prov: 'claude', efforts: ['Low', 'Medium', 'High', 'Max', 'Ultra'], def: 2 },
  { id: 'sonnet55', name: 'Sonnet 5.5', prov: 'claude', efforts: ['Low', 'Medium', 'High'], def: 1 },
  { id: 'haiku55', name: 'Haiku 5.5', prov: 'claude', efforts: [], def: 0 },
  { id: 'fable51', name: 'Fable 5.1', prov: 'claude', efforts: ['Low', 'Medium', 'High'], def: 1 },
  { id: 'haiku45', name: 'Haiku 4.5', prov: 'claude', efforts: [], def: 0 },
  { id: 'gpt6luna', name: 'GPT-6-Luna', prov: 'openai', efforts: ['Low', 'Medium', 'High', 'Max'], def: 1 },
  { id: 'gpt56terra', name: 'GPT-5.6-Terra', prov: 'openai', efforts: ['Low', 'Medium', 'High'], def: 1 },
  { id: 'gpt56luna', name: 'GPT-5.6-Luna', prov: 'openai', efforts: [], def: 0 },
];
const PROV = { claude: 'Anthropic', openai: 'OpenAI' };
const HINT = { Max: 'Max uses more of your limit.', Ultra: 'Ultra uses your limit fastest.' };
const btn = document.getElementById('model-btn'), pop = document.querySelector('.picker.h');
const rail = pop.querySelector('.rail'), hdr = pop.querySelector('.hdr'), list = pop.querySelector('.hlist');
const epop = pop.querySelector('.epop'), range = epop.querySelector('input'), fill = epop.querySelector('.fill'),
  bar = epop.querySelector('.bar'), ev = epop.querySelector('.ev'), lvls = epop.querySelector('.lvls'), ehint = epop.querySelector('.ehint');
const svg = (p, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${LOGOS[p]}"/></svg>`;
let current = MODELS[0], filter = 'claude', searching = false, query = '';
const level = {};                                   // chosen level per model
const lvOf = m => level[m.id] ?? m.efforts[m.def];

function renderRail() {
  rail.innerHTML = [['all', '<i data-lucide="layers"></i>', 'All models'], ['claude', svg('claude'), 'Anthropic'], ['openai', svg('openai'), 'OpenAI']]
    .map(([k, ic, label]) => `<button class="prov ${k}${filter === k && !searching ? ' on' : ''}" role="tab" aria-selected="${filter === k}" title="${label}" aria-label="${label}" data-prov="${k}">${ic}</button>`).join('');
}
function renderHeader() {
  hdr.innerHTML = searching
    ? `<input placeholder="Search models" aria-label="Search models" value="${query}" /><i data-lucide="search" style="width:13px;height:13px;color:var(--text-3)"></i>`
    : `<span>${filter === 'all' ? 'All models' : PROV[filter]}</span><button class="qs">Quick Search<i data-lucide="search"></i></button>`;
  if (searching) { const i = hdr.querySelector('input'); i.focus(); i.setSelectionRange(query.length, query.length);
    i.addEventListener('input', () => { query = i.value; renderList(); }); }
}
function renderList() {
  const q = query.trim().toLowerCase();
  const items = MODELS.filter(m => searching ? (!q || (m.name + ' ' + PROV[m.prov]).toLowerCase().includes(q)) : (filter === 'all' || m.prov === filter));
  list.innerHTML = items.length ? items.map(m => {
    const sel = m === current, chip = sel && m.efforts.length
      ? `<button class="echip" aria-expanded="${!epop.hidden}" aria-label="Effort ${lvOf(m)}">${lvOf(m)}<i data-lucide="chevron-right"></i></button>` : '';
    return `<div class="mrow${sel ? ' sel' : ''}" role="radio" aria-checked="${sel}" tabindex="0" data-id="${m.id}">
      <span class="logo ${m.prov === 'claude' ? 'claude' : 'gpt'}">${svg(m.prov, 'lucide')}</span>${m.name}
      ${searching || filter === 'all' ? `<span class="prov-name">${PROV[m.prov]}</span>` : ''}${chip}<span class="radio"></span></div>`;
  }).join('') : `<div class="empty">No models match “${query}”</div>`;
  lucide.createIcons();
}
function renderAll() { renderRail(); renderHeader(); renderList(); lucide.createIcons(); }

function openEffort() {
  const chip = list.querySelector('.echip'); if (!chip) return;
  const lv = current.efforts, i = lv.indexOf(lvOf(current));
  range.max = lv.length - 1; range.value = i;
  epop.hidden = false; drawEffort();
  const c = chip.getBoundingClientRect(), p = pop.getBoundingClientRect();
  epop.style.top = (c.bottom - p.top + 6) + 'px';
  epop.style.left = Math.max(8, Math.min(c.right - p.left - 130, p.width - 260 - 8)) + 'px';
  chip.setAttribute('aria-expanded', 'true');
}
function drawEffort() {
  const lv = current.efforts, i = +range.value, name = lv[i];
  level[current.id] = name;
  fill.style.width = (lv.length > 1 ? 10 + 90 * i / (lv.length - 1) : 100) + '%';
  if (ev.textContent !== name) { ev.textContent = name; ev.style.animation = 'none'; void ev.offsetWidth; ev.style.animation = ''; }
  const heat = lv.length > 1 ? i / (lv.length - 1) : 1;
  bar.style.setProperty('--heat', heat.toFixed(2));
  sparks.set(heat, name);
  bar.classList.toggle('max', name === 'Max'); bar.classList.toggle('ultra', name === 'Ultra');
  lvls.innerHTML = lv.map((l, k) => `<span class="${k === i ? 'on' : ''}">${l}</span>`).join('');
  if (pop.classList.contains('minimal')) {
    let st = bar.querySelector('.steps'); if (!st) { st = document.createElement('div'); st.className = 'steps'; bar.insertBefore(st, bar.querySelector('input')); }
    st.innerHTML = lv.map((_, k) => `<i class="${k <= i ? 'lit' : ''}"></i>`).join('');
  }
  ehint.textContent = HINT[name] || ''; ehint.classList.toggle('warn', name === 'Ultra');
  const chip = list.querySelector('.echip'); if (chip) chip.firstChild.textContent = name;
}
function choose(m) {
  current = m; epop.hidden = true;
  btn.querySelector('svg').outerHTML = svg(m.prov, 'mark ' + (m.prov === 'claude' ? 'claude' : 'gpt'));
  [...btn.childNodes].find(n => n.nodeType === 3 && n.textContent.trim()).textContent = m.name;
  renderList();
}

pop.addEventListener('click', e => {
  e.stopPropagation();
  if (e.target.closest('.epop')) return;
  const p = e.target.closest('[data-prov]');
  if (p) { filter = p.dataset.prov; searching = false; query = ''; epop.hidden = true; renderAll(); return; }
  if (e.target.closest('.qs')) { searching = true; epop.hidden = true; renderAll(); return; }
  if (e.target.closest('.echip')) { epop.hidden ? openEffort() : (epop.hidden = true, renderList()); return; }
  const row = e.target.closest('.mrow');
  if (row) choose(MODELS.find(m => m.id === row.dataset.id));
  else if (!epop.hidden) { epop.hidden = true; renderList(); }
});
list.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.mrow')) { e.preventDefault(); e.target.click(); } });
range.addEventListener('input', drawEffort);
['pointerdown', 'pointerup', 'pointercancel', 'blur'].forEach(t => range.addEventListener(t, () => bar.classList.toggle('dragging', t === 'pointerdown')));

const open = v => { pop.hidden = !v; btn.setAttribute('aria-expanded', v); if (!v) epop.hidden = true; };
btn.addEventListener('click', e => { e.stopPropagation(); open(pop.hidden); });
document.addEventListener('click', () => { if (!pop.closest('[data-keep-open]')) open(false); });  // stays open in the design-system demo
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!epop.hidden) { epop.hidden = true; renderList(); } else open(false); } });

// Particle engine for the effort bar: specks drift toward the thumb; more and faster as effort rises
const sparks = (() => {
  const cv = bar.querySelector('.sparks'), ctx = cv.getContext('2d'),
    still = matchMedia('(prefers-reduced-motion: reduce)').matches || pop.matches('.simple, .minimal');
  let W = 0, H = 0, dpr = 1, level = 0.5, kind = 'High', fillX = 0, ps = [], raf = 0;
  const PAD = 10;                                     // canvas extends 10px above/below the bar
  function size() { const r = cv.getBoundingClientRect(); dpr = devicePixelRatio || 1; W = r.width; H = r.height;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
  function spawn(escape) {
    const barH = H - PAD * 2, y0 = PAD + 3 + Math.random() * (barH - 6);
    return { x: Math.random() * Math.max(fillX, 1), y: y0, base: y0, r: .7 + Math.random() * 1.2,
      v: .1 + Math.random() * .5, tw: Math.random() * 6.28, esc: escape, vy: escape ? -(.4 + Math.random() * .9) : -(.02 + Math.random() * .05), life: 1 };
  }
  function target() { return Math.round(18 + level * 70 + (kind === 'Max' ? 25 : 0) + (kind === 'Ultra' ? 45 : 0)); }
  function tick(t) {
    if (epop.hidden) return;                          // pause while the pop-up is closed
    const want = target(), fillEl = bar.querySelector('.fill');
    fillX = fillEl.getBoundingClientRect().width;      // follows the springy width transition
    while (ps.length < want) ps.push(spawn(false));
    if (ps.length > want) ps.length = want;
    const escRate = kind === 'Ultra' ? .45 : kind === 'Max' ? .18 : level > .6 ? .05 : 0;  // embers flying out
    if (Math.random() < escRate) { const e = spawn(true); e.x = Math.max(0, fillX - 4 - Math.random() * 40); ps.push(e); }
    ctx.clearRect(0, 0, W, H);
    const speed = .4 + level * 1.4 + (kind === 'Ultra' ? 1 : 0);
    const PAL = [[106,10,2],[232,51,10],[253,56,1],[255,122,10],[255,173,47],[254,208,147],[255,241,214]];
    const colAt = h => { const x = Math.min(.999, Math.max(0, h)) * (PAL.length - 1), k = x | 0, f = x - k, a = PAL[k], b = PAL[k + 1];
      return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f].map(Math.round); };
    for (let k = ps.length - 1; k >= 0; k--) {
      const p = ps[k];
      if (!still) {
        p.x += p.v * speed; p.tw += .15;
        if (p.esc) { p.y += p.vy; p.x += Math.sin(p.tw) * .3; p.vy *= .985; p.life -= .022; }
        else { p.base += p.vy; p.y = p.base + Math.sin(p.tw) * .7; if (p.base < PAD + 2) p.base = H - PAD - 3; }
      }
      if (p.x > fillX - 2 || p.life <= 0) { if (p.esc) { ps.splice(k, 1); continue; } Object.assign(p, spawn(false), { x: Math.random() * 6 }); }
      const nearThumb = Math.max(0, 1 - (fillX - p.x) / 70);          // brighter toward the thumb
      const heat = (p.x / Math.max(fillX, 1)) * (.55 + level * .45) + (p.esc ? .25 : 0);   // hotter toward the thumb
      const col = colAt(heat + nearThumb * .15);
      const a = (.5 + .5 * nearThumb) * (.65 + .35 * Math.sin(p.tw * 1.7)) * p.life;
      if (p.esc || nearThumb > .5) { ctx.shadowColor = `rgba(255,140,30,${.6 * a})`; ctx.shadowBlur = 6; } else ctx.shadowBlur = 0;
      ctx.fillStyle = `rgba(${col[0]},${col[1]},${col[2]},${Math.max(0, a)})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.r + (kind !== 'Low' && kind !== 'Medium' ? nearThumb * .5 : 0), 0, 6.283); ctx.fill();
    }
    if (!still) raf = requestAnimationFrame(tick);
  }
  return {
    set(l, k) { level = l; kind = k; if (pop.matches('.simple, .minimal')) return; if (!W) size(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); },
    resize: size,
  };
})();
addEventListener('resize', () => sparks.resize());

renderAll();
if (!pop.hidden) openEffort();   // demo pages start open; real pages start closed

})();
