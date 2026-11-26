// G — grouped list, hover detail card, per-model effort slider (levels differ by model)
const MODELS = [
  { id: 'fable52', name: 'Fable 5.2', group: 'Anthropic', logo: 'claude', isNew: true,
    desc: 'For demanding reasoning and long-horizon agentic work.', iq: 5, speed: 2, ctx: '1M',
    efforts: ['Low', 'Medium', 'High', 'Max', 'Ultra'], def: 2 },
  { id: 'opus55', name: 'Opus 5.5', group: 'Anthropic', logo: 'claude',
    desc: 'Frontier intelligence for complex builds and agents.', iq: 5, speed: 3, ctx: '1M',
    efforts: ['Low', 'Medium', 'High', 'Extra high', 'Max'], def: 2 },
  { id: 'sonnet55', name: 'Sonnet 5.5', group: 'Anthropic', logo: 'claude',
    desc: 'Balanced speed and intelligence for everyday work.', iq: 4, speed: 4, ctx: '1M',
    efforts: ['Low', 'Medium', 'High'], def: 1 },
  { id: 'haiku55', name: 'Haiku 5.5', group: 'Anthropic', logo: 'claude',
    desc: 'The fastest model for quick answers and small tweaks.', iq: 3, speed: 5, ctx: '500K',
    efforts: ['Default'], def: 0 },
  { id: 'gpt6luna', name: 'GPT-6-Luna', group: 'OpenAI · your ChatGPT plan', logo: 'openai', isNew: true,
    desc: 'Newest OpenAI model for complex work.', iq: 5, speed: 3, ctx: '1M',
    efforts: ['Low', 'Medium', 'High', 'Max'], def: 1 },
  { id: 'gpt56terra', name: 'GPT-5.6-Terra', group: 'OpenAI · your ChatGPT plan', logo: 'openai',
    desc: 'Balanced speed and quality.', iq: 4, speed: 4, ctx: '400K', efforts: ['Low', 'Medium', 'High'], def: 1 },
  { id: 'gpt56luna', name: 'GPT-5.6-Luna', group: 'OpenAI · your ChatGPT plan', logo: 'openai',
    desc: 'Quick edits and small tweaks.', iq: 3, speed: 5, ctx: '400K', efforts: ['Default'], def: 0 },
];
const HINTS = { Low: 'Quickest replies, lighter reasoning.', Medium: 'A good balance for most changes.',
  High: 'Thinks longer for complex pages.', 'Extra high': 'Deeper reasoning for hard problems.',
  Max: 'Uses more of your limit.', Ultra: 'Ultra uses your limit fastest.' };

const btn = document.getElementById('model-btn'), pop = document.querySelector('.picker.g');
const list = pop.querySelector('.list'), search = pop.querySelector('.search input'), detail = pop.querySelector('.detail');
const effort = pop.querySelector('.effort'), range = effort.querySelector('input'), fill = effort.querySelector('.fill'),
  thumb = effort.querySelector('.thumb'), ticks = effort.querySelector('.ticks'), evalue = effort.querySelector('.evalue'),
  htext = effort.querySelector('.htext');
const svg = (logo, cls) => `<svg class="${cls}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${LOGOS[logo]}"/></svg>`;
let current = MODELS[1], userLevel = 'High';

function renderList(q = '') {
  q = q.trim().toLowerCase();
  const hits = MODELS.filter(m => !q || (m.name + ' ' + m.group).toLowerCase().includes(q));
  if (!hits.length) { list.innerHTML = '<div class="empty">No models match “' + q + '”</div>'; return; }
  const groups = [...new Set(hits.map(m => m.group))];
  list.innerHTML = groups.map(g => `<div class="gtitle">${g}</div>` + hits.filter(m => m.group === g).map(m =>
    `<button class="item${m === current ? ' sel' : ''}" role="option" aria-selected="${m === current}" data-id="${m.id}">
       <span class="logo ${m.logo === 'claude' ? 'claude' : 'gpt'}">${svg(m.logo, 'lucide')}</span>${m.name}
       ${m.isNew ? '<span class="new">New</span>' : ''}<i class="check" data-lucide="check"></i></button>`).join('')).join('');
  lucide.createIcons();
}
function renderDetail(m) {
  const dots = n => '<span class="dots">' + [1,2,3,4,5].map(i => `<i class="${i <= n ? 'on' : ''}"></i>`).join('') + '</span>';
  detail.innerHTML = `<div class="dh"><span class="logo ${m.logo === 'claude' ? 'claude' : 'gpt'}">${svg(m.logo, 'lucide')}</span>${m.name}</div>
    <p>${m.desc}</p>
    <div class="meter">Intelligence${dots(m.iq)}</div><div class="meter">Speed${dots(m.speed)}</div>
    <div class="ctx"><i data-lucide="file-text"></i>${m.ctx} context window</div>`;
  lucide.createIcons();
}
function renderEffort() {
  const lv = current.efforts;
  effort.hidden = lv.length < 2;            // models with one level hide the slider
  if (effort.hidden) return;
  const i = lv.includes(userLevel) ? lv.indexOf(userLevel) : current.def;
  range.max = lv.length - 1; range.value = i;
  ticks.innerHTML = lv.map((_, k) => `<i class="${k <= i ? 'under' : ''}"></i>`).join('');
  const pct = lv.length > 1 ? i / (lv.length - 1) : 0;
  const pos = `calc(8px + (100% - 16px) * ${pct})`;
  fill.style.width = `calc(${pos} + 8px)`; thumb.style.left = pos;
  evalue.textContent = lv[i]; htext.textContent = HINTS[lv[i]] || '';
  effort.classList.toggle('max', lv[i] === 'Max'); effort.classList.toggle('ultra', lv[i] === 'Ultra');
}
function choose(m) {
  current = m;
  btn.querySelector('svg').outerHTML = svg(m.logo, 'mark ' + (m.logo === 'claude' ? 'claude' : 'gpt'));
  [...btn.childNodes].find(n => n.nodeType === 3 && n.textContent.trim()).textContent = m.name;
  renderList(search?.value || ''); renderDetail(m); renderEffort();
}

list.addEventListener('click', e => { const it = e.target.closest('.item'); if (it) choose(MODELS.find(m => m.id === it.dataset.id)); });
list.addEventListener('mouseover', e => { const it = e.target.closest('.item'); if (it) { renderDetail(MODELS.find(m => m.id === it.dataset.id)); alignDetail(it); } });
function alignDetail(it) { if (!pop.classList.contains('i')) return; const top = it.getBoundingClientRect().top - pop.getBoundingClientRect().top - 12; detail.style.top = Math.max(8, top) + 'px'; }
list.addEventListener('mouseleave', () => { renderDetail(current); const s = list.querySelector('.item.sel'); if (s) alignDetail(s); });
search?.addEventListener('input', () => renderList(search.value));
range.addEventListener('input', () => { userLevel = current.efforts[range.value]; renderEffort(); });

const open = v => { pop.hidden = !v; btn.setAttribute('aria-expanded', v); if (v) search?.focus({ preventScroll: true }); };
btn.addEventListener('click', e => { e.stopPropagation(); open(pop.hidden); });
document.addEventListener('click', e => { if (!pop.contains(e.target)) open(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') open(false); });

renderList(); renderDetail(current); renderEffort();
requestAnimationFrame(() => { const s = list.querySelector('.item.sel'); if (s) alignDetail(s); });
