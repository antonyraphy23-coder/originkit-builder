// Sidebar "Getting started": a slim row with a progress ring that opens into a checklist.
// Markup: <div class="gs" data-gs-done="0" role="region"></div>
//   data-gs-done = steps already done (for demos) · data-gs-open = start expanded
(() => {
  const box = document.querySelector('.gs'); if (!box) return;
  const claude = window.LOGOS?.claude ? `<svg class="mark-claude" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${window.LOGOS.claude}"/></svg>` : '';
  const github = '<svg class="mark-gh" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5a9.5 9.5 0 0 0-3 18.52c.48.09.65-.2.65-.46v-1.6c-2.64.57-3.2-1.27-3.2-1.27-.43-1.1-1.06-1.39-1.06-1.39-.86-.59.07-.58.07-.58.95.07 1.45.98 1.45.98.85 1.45 2.22 1.03 2.76.79.09-.61.33-1.03.6-1.27-2.11-.24-4.33-1.05-4.33-4.69 0-1.04.37-1.89.98-2.55-.1-.24-.42-1.21.09-2.52 0 0 .8-.26 2.61.97a9.1 9.1 0 0 1 4.76 0c1.81-1.23 2.61-.97 2.61-.97.51 1.31.19 2.28.09 2.52.61.66.98 1.51.98 2.55 0 3.65-2.23 4.45-4.35 4.68.34.3.65.88.65 1.78v2.64c0 .26.17.56.66.46A9.5 9.5 0 0 0 12 2.5z"/></svg>';
  const STEPS = [
    { label: 'Connect your agent', mark: claude, run() {} },   // ponytail: no agent connection flow yet, the click just completes the step
    { label: 'Build your first page', run() { const q = new URLSearchParams(location.search); if (!document.querySelector('.card-p')) q.set('new', ''); const s = q.toString().replace(/=(&|$)/g, '$1'); location.assign('/draft/new/' + (s ? '?' + s : '')); } },   // same page as New draft (keeps ?theme=light)
    { label: 'Add a skill', mark: '<i data-lucide="shapes"></i>', run() {
        const plus = document.querySelector('.prompt .bar [aria-label="Attach"]'); if (!plus) return;
        setTimeout(() => { plus.click(); document.querySelector('.am [data-sub="skills"]')?.click(); }, 50); } },
    { label: 'Import from GitHub', mark: github, run() { setTimeout(() => { const quick = document.querySelector('[data-start="github"]');
        if (quick) quick.click(); else { document.querySelector('.split .more')?.click(); document.querySelector('.new-menu [data-act="github"]')?.click(); } }, 50); } },
  ];
  const done = new Set([...Array(Math.min(STEPS.length, +box.dataset.gsDone || 0)).keys()]);
  let open = box.hasAttribute('data-gs-open');
  const R = 7, C = 2 * Math.PI * R;
  const ring = () => `<svg class="gs-ring" viewBox="0 0 18 18" aria-hidden="true"><circle class="track" cx="9" cy="9" r="${R}"/>
      <circle class="done" cx="9" cy="9" r="${R}" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - done.size / STEPS.length)}"/></svg>`;
  function render() {
    const n = done.size, all = n === STEPS.length;
    box.classList.toggle('open', open);
    box.setAttribute('aria-label', `Getting started, ${n} of ${STEPS.length} done`);
    box.innerHTML = !open
      ? `<button class="gs-row" data-gs="toggle" aria-expanded="false">${ring()}<span>${all ? 'You’re all set' : 'Getting started'}</span><span class="gs-count">${n} of ${STEPS.length}</span><span class="gs-go" aria-hidden="true"><i data-lucide="chevron-right"></i></span></button>`
      : `<div class="gs-head"><span>Getting started</span>
           <button class="gs-icon" data-gs="more" aria-label="More options" aria-haspopup="menu" aria-expanded="false"><i data-lucide="ellipsis"></i></button>
           <div class="gs-menu" role="menu" hidden><button role="menuitem" data-gs="hide"><i data-lucide="eye-off"></i>Hide setup</button></div>
           <button class="gs-icon" data-gs="toggle" aria-expanded="true" aria-label="Collapse"><i data-lucide="chevron-down"></i></button></div>
         <div class="gs-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${STEPS.length}" aria-valuenow="${n}"><span style="width:${n / STEPS.length * 100}%"></span></div>
         <ul class="gs-list">${[...STEPS.keys()].sort((a, b) => done.has(a) - done.has(b)).map(i => { const s = STEPS[i]; return `<li><button class="gs-step${done.has(i) ? ' is-done' : ''}" data-step="${i}"${done.has(i) ? ' aria-disabled="true"' : ''}>
             <span class="gs-check" aria-hidden="true">${done.has(i) ? '<svg class="gs-tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 12.5l4.2 4.2L18.5 7.8"/></svg>' : ''}</span><span class="gs-label">${s.label}</span>${s.mark ? `<span class="gs-mark">${s.mark}</span>` : ''}</button></li>`; }).join('')}</ul>`;   // open steps first, finished ones sink to the bottom
    if (window.lucide) lucide.createIcons();
  }
  box.addEventListener('click', e => {
    const t = e.target.closest('[data-gs], [data-step]'); if (!t) return;
    e.stopPropagation();
    if (t.dataset.gs === 'toggle') { open = !open; return render(); }
    if (t.dataset.gs === 'more') { const m = box.querySelector('.gs-menu'); m.hidden = !m.hidden; t.setAttribute('aria-expanded', !m.hidden); return; }
    if (t.dataset.gs === 'hide') { box.hidden = true; return; }   // ponytail: hidden until reload; persist the choice per account later
    const i = +t.dataset.step; if (done.has(i)) return;
    done.add(i); render(); STEPS[i].run();
  });
  // close the ⋯ menu on any outside click or Esc
  document.addEventListener('click', e => { const m = box.querySelector('.gs-menu'); if (m && !m.hidden && !e.target.closest('.gs-menu, [data-gs="more"]')) { m.hidden = true; box.querySelector('[data-gs="more"]').setAttribute('aria-expanded', 'false'); } });
  document.addEventListener('keydown', e => { const m = box.querySelector('.gs-menu'); if (e.key === 'Escape' && m && !m.hidden) { m.hidden = true; box.querySelector('[data-gs="more"]').setAttribute('aria-expanded', 'false'); } });
  render();
})();
