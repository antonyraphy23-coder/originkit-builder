// Sidebar "Getting started": progress ring + one button for the next step.
// Markup: <div class="gs" data-gs-done="0"></div>  (data-gs-done = steps already done, for demos)
(() => {
  const box = document.querySelector('.gs'); if (!box) return;
  const claude = window.LOGOS?.claude ? `<svg class="mark-claude" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${window.LOGOS.claude}"/></svg>` : '<i data-lucide="plug"></i>';
  const STEPS = [
    { label: 'Connect your agent', icon: claude, run() {} },   // ponytail: no agent connection flow yet, the click just completes the step
    { label: 'Build your first page', icon: '<i data-lucide="square-pen"></i>', run() { document.getElementById('new-project')?.click(); } },
    { label: 'Add a skill', icon: '<i data-lucide="shapes"></i>', run() {
        const plus = document.querySelector('.prompt .bar [aria-label="Attach"]'); if (!plus) return;
        setTimeout(() => { plus.click(); document.querySelector('.am [data-sub="skills"]')?.click(); }, 50); } },
  ];
  let done = Math.min(STEPS.length, +box.dataset.gsDone || 0);
  const R = 7, C = 2 * Math.PI * R;
  function render() {
    const left = C * (1 - done / STEPS.length), next = STEPS[done];
    box.innerHTML = `<div class="gs-head">Getting started<span class="gs-count">${done}/${STEPS.length}</span>
        <svg class="gs-ring" viewBox="0 0 18 18" aria-hidden="true"><circle class="track" cx="9" cy="9" r="${R}"/><circle class="done" cx="9" cy="9" r="${R}" stroke-dasharray="${C}" stroke-dashoffset="${left}"/></svg></div>
      ${next ? `<button class="gs-next" type="button">${next.icon}${next.label}</button>` : '<div class="gs-done"><i data-lucide="check"></i>You’re all set</div>'}`;
    box.setAttribute('aria-label', `Getting started, ${done} of ${STEPS.length} done`);
    if (window.lucide) lucide.createIcons();
  }
  box.addEventListener('click', e => {
    if (!e.target.closest('.gs-next')) return;
    e.stopPropagation();
    const step = STEPS[done]; done++; render(); step.run();
  });
  render();
})();
