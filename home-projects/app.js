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

// ⌘K / Ctrl+K from anywhere on the page does the same
const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
if (!isMac) document.getElementById('new-project').title = 'New project (Ctrl+K)';
// listen in the capture phase so other key handlers can't swallow it first
window.addEventListener('keydown', e => {
  if ((isMac ? e.metaKey : e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    callPrompt();
  }
}, true);

// Dim + recede the hero as the projects sheet covers it
const hero = document.querySelector('.hero');
const sheet = document.getElementById('projects');
const recentLink = document.getElementById('recent-projects');
const bar = sheet.querySelector('.proj-bar');
let ticking = false;
const grid = sheet.querySelector('.proj-grid');
// The sheet's height (viewport − 16px, in CSS) makes the page's own max scroll the parking spot.
const parkAt = () => Math.max(1, main.scrollHeight - main.clientHeight);
function updateDim() {
  ticking = false;
  const range = parkAt();
  const p = Math.min(1, Math.max(0, main.scrollTop / range));
  hero.style.setProperty('--p', p.toFixed(3));
  const parked = main.scrollTop >= range - 1;
  recentLink.classList.toggle('active', parked);   // highlighted only while the projects panel is in view
  if (!parked && grid.scrollTop) grid.scrollTop = 0; // sheet left its spot: show cards from the top
  sheet.classList.toggle('parked', parked);           // cards become scrollable only once parked
  bar.classList.toggle('stuck', parked);
}
main.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(updateDim); } }, { passive: true });
updateDim();

// Recent projects: slide the sheet all the way up (opposite of New project)
document.getElementById('recent-projects').addEventListener('click', e => {
  e.preventDefault();
  main.scrollTo({ top: parkAt(), behavior: reduceMotion.matches ? 'auto' : 'smooth' });
});
