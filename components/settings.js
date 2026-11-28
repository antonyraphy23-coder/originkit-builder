// Settings window (Account · Usage · Appearance) + agent usage everywhere it helps:
//   · Settings › Usage — per connected agent: session + weekly limits, resets, usage by model
//   · Model picker footer — the provider you're looking at, at a glance
//   · Prompt chip — only when a session is ≥ 80% used (?usage=85 forces it for review)
// Opens from any [aria-label="Settings"] button (account row gear on the homes, rail gear in the draft).
(() => {
  // ponytail: sample numbers; real ones come from the connected agent's account (Claude / OpenAI usage APIs)
  const forced = +new URLSearchParams(location.search).get('usage');
  const AGENTS = window.AGENT_USAGE = [
    { id: 'claude', name: 'Claude', plan: 'Max', manage: 'https://claude.ai/settings/usage',
      session: { used: forced || 45, resets: '9:00 PM' }, week: { used: 20, resets: 'Thursday 7:30 AM' },
      models: [['Opus 5.5', 62], ['Sonnet 5.5', 28], ['Haiku 5.5', 10]] },
    { id: 'openai', name: 'ChatGPT', plan: 'Plus', manage: 'https://chatgpt.com/#settings',
      session: { used: 12, resets: '6:40 PM' }, week: { used: 34, resets: 'Monday 9:00 AM' },
      models: [['GPT-6-Luna', 71], ['GPT-5.6-Terra', 29]] },
  ];
  const WARN = 80;
  const mark = id => window.LOGOS?.[id] ? `<svg class="su-mark ${id}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="${window.LOGOS[id]}"/></svg>` : '';
  const bar = pct => `<span class="su-bar${pct >= WARN ? ' warn' : ''}" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><span style="width:${pct}%"></span></span>`;
  const dark = document.documentElement.dataset.theme === 'dark';
  const icons = () => window.lucide?.createIcons();

  // ---------- Settings window ----------
  const SECTIONS = [['account', 'user', 'Account'], ['usage', 'gauge', 'Usage'], ['appearance', 'palette', 'Appearance']];
  const body = {
    account: () => `<h2>Account</h2>
      <div class="su-row"><img class="su-av" src="/assets/avatar.png" alt="" /><div><b>My account</b><span>Signed in</span></div><a class="su-btn" href="/login/">Log out</a></div>
      <h3>Connected agents</h3>
      ${AGENTS.map(a => `<div class="su-row">${mark(a.id)}<div><b>${a.name}</b><span>${a.plan} plan · connected</span></div><button class="su-btn" type="button">Disconnect</button></div>`).join('')}`,   // ponytail: disconnect is visual only
    usage: () => `<h2>Usage</h2><p class="su-sub">Limits come from each agent's own plan. OriginKit just shows them here.</p>
      ${AGENTS.map(a => `<section class="su-card">
        <header>${mark(a.id)}<b>${a.name}</b><span class="su-plan">${a.plan}</span><a class="su-link" href="${a.manage}" target="_blank" rel="noopener">Manage plan<i data-lucide="arrow-up-right"></i></a></header>
        <p class="su-status">${a.session.used >= WARN ? `Close to your session limit. It resets at ${a.session.resets}.` : 'On track. You should reach the next reset with room to spare.'}</p>
        <div class="su-line"><div><b>Current session</b><span>Resets at ${a.session.resets}</span></div>${bar(a.session.used)}<em>${a.session.used}% used</em></div>
        <div class="su-line"><div><b>This week</b><span>Resets ${a.week.resets}</span></div>${bar(a.week.used)}<em>${a.week.used}% used</em></div>
        <h3>This week by model</h3>
        ${a.models.map(([m, p]) => `<div class="su-line small"><div><b>${m}</b></div>${bar(p)}<em>${p}%</em></div>`).join('')}
      </section>`).join('')}`,
    appearance: () => `<h2>Appearance</h2>
      <div class="su-theme" role="radiogroup" aria-label="Theme">
        <button role="radio" aria-checked="${!dark}" data-theme-val="light"><i data-lucide="sun"></i>Light</button>
        <button role="radio" aria-checked="${dark}" data-theme-val="dark"><i data-lucide="moon"></i>Dark</button></div>`,
  };
  let modal, scrim, section = 'usage', lastFocus;
  function open(which = section) {
    section = which; lastFocus = document.activeElement;
    if (!modal) {
      scrim = Object.assign(document.createElement('div'), { className: 'su-scrim' });
      modal = Object.assign(document.createElement('div'), { className: 'su' });
      modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true'); modal.setAttribute('aria-label', 'Settings');
      document.body.append(scrim, modal);
      scrim.addEventListener('click', close);
      modal.addEventListener('click', e => {
        if (e.target.closest('[data-su-close]')) return close();
        const nav = e.target.closest('[data-su]'); if (nav) { section = nav.dataset.su; return render(); }
        const t = e.target.closest('[data-theme-val]'); if (t && (t.dataset.themeVal === 'dark') !== dark) {
          const u = new URL(location.href); t.dataset.themeVal === 'dark' ? u.searchParams.delete('theme') : u.searchParams.set('theme', 'light'); location.assign(u.pathname + u.search + u.hash); }
      });
      modal.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
    }
    scrim.hidden = modal.hidden = false; render(); modal.querySelector('.su-nav [aria-current]')?.focus();
  }
  function render() {
    modal.innerHTML = `<header class="su-head"><b>Settings</b><button class="su-x" data-su-close aria-label="Close"><i data-lucide="x"></i></button></header>
      <div class="su-split"><nav class="su-nav">${SECTIONS.map(([k, ic, t]) => `<button data-su="${k}"${k === section ? ' aria-current="page"' : ''}><i data-lucide="${ic}"></i>${t}</button>`).join('')}</nav>
      <div class="su-body">${body[section]()}</div></div>`;
    icons();
  }
  function close() { scrim.hidden = modal.hidden = true; lastFocus?.focus?.(); }
  document.addEventListener('click', e => { const g = e.target.closest('[aria-label="Settings"]'); if (g && !g.closest('.su')) { e.preventDefault(); e.stopPropagation(); open(); } }, true);
  window.Settings = { open };

  // ---------- Help & feedback menu (the ? next to the account gear) ----------
  const helpBtn = document.querySelector('[data-help]');
  if (helpBtn) {
    const menu = document.createElement('div'); menu.className = 'su-help'; menu.hidden = true; menu.setAttribute('role', 'menu');
    // ponytail: placeholder links until docs / changelog / support exist
    menu.innerHTML = `<a role="menuitem" href="#"><i data-lucide="book-open-text"></i>Documentation</a><a role="menuitem" href="#"><i data-lucide="sparkles"></i>What’s new</a>
      <a role="menuitem" href="#"><i data-lucide="keyboard"></i>Keyboard shortcuts</a><hr /><a role="menuitem" href="#"><i data-lucide="bug"></i>Report a bug</a><a role="menuitem" href="#"><i data-lucide="message-circle"></i>Contact support</a>`;
    helpBtn.closest('.me-row')?.appendChild(menu); icons();
    helpBtn.setAttribute('aria-haspopup', 'menu'); helpBtn.setAttribute('aria-expanded', 'false');
    const show = v => { menu.hidden = !v; helpBtn.setAttribute('aria-expanded', v); if (v) menu.querySelector('a')?.focus(); };
    helpBtn.addEventListener('click', e => { e.stopPropagation(); show(menu.hidden); });
    document.addEventListener('click', e => { if (!menu.hidden && !menu.contains(e.target)) show(false); });
    menu.addEventListener('keydown', e => { if (e.key === 'Escape') { show(false); helpBtn.focus(); } });
  }

  // ---------- Model picker footer ----------
  const pop = document.querySelector('.picker.h');
  if (pop) {
    const foot = document.createElement('div'); foot.className = 'su-pfoot';
    pop.querySelector('.main-col')?.appendChild(foot);
    const paint = () => {
      const prov = pop.querySelector('.rail .prov.on')?.dataset.prov || (document.querySelector('#model-btn .mark.gpt') ? 'openai' : 'claude');
      const a = AGENTS.find(x => x.id === prov) || AGENTS[0];
      foot.innerHTML = `<span><b>${a.name}</b> · ${a.session.used}% of session · resets ${a.session.resets}</span>${bar(a.session.used)}<button type="button" class="su-plink" data-usage>Usage</button>`;
    };
    paint();
    pop.addEventListener('click', e => { if (e.target.closest('[data-usage]')) { e.stopPropagation(); return open('usage'); } setTimeout(paint); });
  }

  // ---------- Near-limit chip above the prompt ----------
  const hot = AGENTS.find(a => a.session.used >= WARN), anchor = document.querySelector('.prompt-tray') || document.querySelector('.main > .prompt');
  if (hot && anchor) {
    const chip = document.createElement('div'); chip.className = 'su-chip'; chip.setAttribute('role', 'status');
    chip.innerHTML = `<i data-lucide="gauge"></i><span><b>${hot.name} session ${hot.session.used}% used</b> · resets ${hot.session.resets}</span>
      <button type="button" data-chip="details">Details</button><button type="button" class="su-chipx" data-chip="x" aria-label="Dismiss"><i data-lucide="x"></i></button>`;
    anchor.before(chip); icons();
    chip.addEventListener('click', e => { const a = e.target.closest('[data-chip]')?.dataset.chip; if (a === 'details') open('usage'); if (a === 'x') chip.remove(); });
  }
})();
