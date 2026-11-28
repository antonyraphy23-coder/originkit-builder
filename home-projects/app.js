// New project: slide the projects sheet away, then jump into the prompt
const prompt = document.getElementById('prompt');
const input = document.getElementById('prompt-input');
const main = document.querySelector('.main');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

function focusPrompt() {
  input.focus({ preventScroll: true });
  prompt.classList.remove('called');
  void prompt.offsetWidth; // restart the glow if clicked again
  prompt.classList.add('called');
}

function callPrompt() {
  grid.scrollTop = 0;
  if (main.scrollTop < 2) return focusPrompt();
  if (reduceMotion.matches) { main.scrollTop = 0; return focusPrompt(); }
  main.scrollTo({ top: 0, behavior: 'smooth' });
  // focus once the sheet has settled (scrollend where supported, timeout as fallback)
  let done = false;
  const finish = () => { if (!done) { done = true; focusPrompt(); } };
  main.addEventListener('scrollend', finish, { once: true });
  setTimeout(finish, 700);
}
document.getElementById('new-project').addEventListener('click', callPrompt);

// ⌘K / Ctrl+K from anywhere on the page opens Search (the project switcher)
const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
const searchRow = document.getElementById('search-projects');
if (!isMac && searchRow) searchRow.querySelector('kbd').textContent = 'Ctrl K';
// Search: slide the projects sheet all the way up, then put the cursor in its "Search projects" box
function goToSearch() {
  const input = document.querySelector('.proj-search input'); if (!input) return window.TabBar?.openProjects();
  const smooth = !reduceMotion.matches && Math.abs(main.scrollTop - parkAt()) > 2;
  main.scrollTo({ top: parkAt(), behavior: smooth ? 'smooth' : 'auto' });
  setTimeout(() => { input.focus({ preventScroll: true }); input.select(); }, smooth ? 450 : 0);
}
searchRow?.addEventListener('click', goToSearch);
// listen in the capture phase so other key handlers can't swallow it first
window.addEventListener('keydown', e => {
  if ((isMac ? e.metaKey : e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    goToSearch();
  }
}, true);

// Dim + recede the hero as the projects sheet covers it
const hero = document.querySelector('.hero');
const sheet = document.getElementById('projects');
const recentLink = document.getElementById('recent-projects');
const bar = sheet.querySelector('.proj-bar');
let ticking = false;
const flow = document.body.dataset.scroll === 'flow';
const grid = sheet.querySelector('.proj-grid');
// The sheet's height (viewport − 16px, in CSS) makes the page's own max scroll the parking spot.
const parkAt = () => Math.max(1, main.scrollHeight - main.clientHeight);
function updateDim() {
  ticking = false;
  const range = parkAt();
  const p = Math.min(1, Math.max(0, main.scrollTop / range));
  hero.style.setProperty('--p', p.toFixed(3));
  if (flow) hero.style.setProperty('--y', main.scrollTop);   // flow option: heading + prompt scroll with the page, fire stays put
  const parked = main.scrollTop >= range - 1;
  recentLink.classList.toggle('active', parked);   // highlighted only while the projects panel is in view
  if (!parked && grid.scrollTop) grid.scrollTop = 0; // sheet left its spot: show cards from the top
  sheet.classList.toggle('parked', parked);           // cards become scrollable only once parked
  bar.classList.toggle('stuck', parked);
}
main.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(updateDim); } }, { passive: true });
updateDim();

// View all (on the Projects label): slide the sheet all the way up (opposite of New project)
document.getElementById('recent-projects').addEventListener('click', e => {
  e.preventDefault();
  main.scrollTo({ top: parkAt(), behavior: reduceMotion.matches ? 'auto' : 'smooth' });
});

// Projects toolbar: sort + grid/list view
(() => {
  const grid = document.querySelector('.proj-grid'); if (!grid) return;
  const cards = [...grid.querySelectorAll('.card-p')];   // original order = last edited
  const title = c => c.querySelector('.card-title').textContent.trim().toLowerCase();
  const status = c => c.querySelector('.status')?.textContent.trim() || '';
  document.querySelector('.proj-sort select')?.addEventListener('change', e => {
    const by = e.target.value, list = [...cards];
    if (by === 'name') list.sort((a, b) => title(a).localeCompare(title(b)));
    if (by === 'status') list.sort((a, b) => status(b).localeCompare(status(a)) || title(a).localeCompare(title(b)));   // Published first
    grid.append(...list);
  });
  document.querySelector('.proj-view')?.addEventListener('click', e => {
    const b = e.target.closest('[data-view]'); if (!b) return;
    b.parentElement.querySelectorAll('[data-view]').forEach(x => x.setAttribute('aria-pressed', x === b));
    grid.classList.toggle('list', b.dataset.view === 'list');
  });
})();

// Sidebar project markers — options to compare (?pi=a colour dots · b mini previews · c status icons)
addEventListener('DOMContentLoaded', () => {
  const pi = new URLSearchParams(location.search).get('pi'); if (!pi) return;
  const find = name => (window.RECENT_PROJECTS || []).find(p => p.name === name) || {};
  const DOTS = ['#F08A4B', '#5CC98A', '#6A9CF2', '#B488F0', '#E97BA8', '#E6C55A'];   // orange, green, blue, purple, pink, amber
  document.querySelectorAll('.side .nav > .tile').forEach((t, i) => {
    const name = t.parentElement.textContent.replace(t.textContent, '').trim(), p = find(name);
    t.textContent = ''; t.className = 'tile pi-' + pi;
    if (pi === 'a') t.style.setProperty('--dot', DOTS[i % DOTS.length]);
    if (pi === 'b') { if (p.thumb) t.style.backgroundImage = `url("${p.thumb}")`; else t.classList.add('none'); }
    if (pi === 'c') { t.innerHTML = `<i data-lucide="${p.status === 'Published' ? 'globe' : 'pencil-line'}"></i>`; if (p.status === 'Published') t.classList.add('live'); }
  });
  if (window.lucide) lucide.createIcons();
});
