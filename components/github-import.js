// Import from GitHub modal: step 1 connect (or paste a public link) → step 2 pick a repository.
// Opened by the New project menu's "Import from GitHub" (so also the quick button under the prompt and Getting started).
//   GitHubImport.open('connect' | 'repos') · ?ghs=connect | repos | importing | error opens it on load (for canvas frames;
//   'importing' holds on the install step, 'error' shows a failed install). acme-studio/launch-page always fails, to demo it.
(() => {
  const q = new URLSearchParams(location.search);
  const GH = '<svg class="gh-mark" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5a9.5 9.5 0 0 0-3 18.52c.48.09.65-.2.65-.46v-1.6c-2.64.57-3.2-1.27-3.2-1.27-.43-1.1-1.06-1.39-1.06-1.39-.86-.59.07-.58.07-.58.95.07 1.45.98 1.45.98.85 1.45 2.22 1.03 2.76.79.09-.61.33-1.03.6-1.27-2.11-.24-4.33-1.05-4.33-4.69 0-1.04.37-1.89.98-2.55-.1-.24-.42-1.21.09-2.52 0 0 .8-.26 2.61.97a9.1 9.1 0 0 1 4.76 0c1.81-1.23 2.61-.97 2.61-.97.51 1.31.19 2.28.09 2.52.61.66.98 1.51.98 2.55 0 3.65-2.23 4.45-4.35 4.68.34.3.65.88.65 1.78v2.64c0 .26.17.56.66.46A9.5 9.5 0 0 0 12 2.5z"/></svg>';
  // ponytail: sample data; the real list comes from the GitHub App installation (repos the user granted), newest push first
  const ACCOUNT = 'your-account';
  const REPOS = [
    ['your-account', 'originkit-site', 'Static HTML', '16h ago', 1], ['your-account', 'component-library', 'Vite', '2d ago', 1], ['acme-studio', 'marketing-site', 'Next.js', '3d ago', 1],
    ['your-account', 'portfolio', 'Astro', '4d ago', 0], ['acme-studio', 'docs', 'Next.js', '1w ago', 0], ['your-account', 'motion-sections', 'Next.js', '3w ago', 1],
    ['acme-studio', 'launch-page', 'Vite', '1mo ago', 0],
  ].map(([owner, name, fw, ago, priv]) => ({ owner, name, fw, ago, priv }));
  const isLink = v => /^(https:\/\/)?github\.com\/[\w.-]+\/[\w.-]+\/?$/.test(v.trim());
  const slug = v => v.trim().replace(/^(https:\/\/)?github\.com\//, '').replace(/\/$/, '');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const icons = () => window.lucide?.createIcons();
  const full = r => `<span class="gh-name"><span><span class="own">${esc(r.owner)}/</span>${esc(r.name)}</span>${r.priv ? '<i data-lucide="lock" class="gh-lock" aria-label="Private"></i>' : ''}</span>`;
  const row = (r, meta) => `<div class="gh-row"><div>${full(r)}<div class="gh-meta">${meta}</div></div><button class="gh-btn" data-import="${esc(r.owner + '/' + r.name)}">Import</button></div>`;
  const closeX = '<button class="gh-x" data-gh="close" aria-label="Close"><i data-lucide="x"></i></button>';

  let connected = /^(repos|importing|error)$/.test(q.get('ghs')) || sessionStorage.getItem('ok-gh') === '1';   // ponytail: stand-in for a real OAuth / GitHub App install
  let step, filter = '', lastFocus, job = null;   // job: { name, at, timer } while importing
  const scrim = Object.assign(document.createElement('div'), { className: 'gh-scrim', hidden: true });
  const box = Object.assign(document.createElement('div'), { className: 'gh', hidden: true });
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Import from GitHub'); box.dataset.surface = 'overlay';
  document.body.append(scrim, box);

  const connectView = () => `<div class="gh-connect">${closeX}
      <div class="gh-logo">${GH}</div><h2>Import from GitHub</h2>
      <p>Connect your account to pick a repository. OriginKit only sees the repos you choose.</p>
      <button class="gh-btn big" data-gh="connect">${GH}Connect GitHub</button>
      <div class="gh-or">or paste a public repository link</div>
      <form><label class="gh-field"><i data-lucide="link"></i><input name="url" placeholder="https://github.com/owner/repo" aria-label="GitHub repository link" /></label>
        <button class="gh-btn" disabled>Import</button></form></div>`;
  const reposView = () => {
    const list = REPOS.filter(r => `${r.owner}/${r.name}`.toLowerCase().includes(filter.toLowerCase())), l = isLink(filter) && slug(filter);
    return `<div class="gh-head"><div><h2>${GH}Import from GitHub</h2><p>Pick a repository or paste a link. Any web framework works.</p></div>${closeX}</div>
      <div class="gh-body"><label class="gh-field"><i data-lucide="search"></i><input data-gh="q" placeholder="Search repositories, or paste a link" aria-label="Search repositories" value="${esc(filter)}" /></label>
      <div class="gh-list">${l ? row({ owner: l.split('/')[0], name: l.split('/')[1] }, 'From link') : ''}
        ${list.map(r => row(r, `${esc(r.fw)} · ${esc(r.ago)}`)).join('') || (l ? '' : '<div class="gh-empty">No repositories match.</div>')}</div></div>
      <div class="gh-foot"><span>Signed in as <b>${ACCOUNT}</b> · <a href="#" data-gh="manage">Missing a repo?<i data-lucide="arrow-up-right"></i></a></span><button class="gh-btn ghost" data-gh="close">Cancel</button></div>`;
  };

  const STAGES = ['Cloning repository', 'Installing dependencies', 'Starting preview'];
  const FAILED = ['Couldn’t clone the repository', 'Couldn’t install dependencies', 'Preview didn’t start'];
  // ponytail: canned failure for the demo repo; the real log tail comes from the import job
  const FAILS = { 'acme-studio/launch-page': { at: 1, log: ['npm ERR! code ERESOLVE', 'npm ERR! Could not resolve dependency:', 'npm ERR! peer react@"^18" from @acme/ui@2.4.1', 'npm ERR! Found: react@19.1.0'], why: 'A package needs React 18, but the project uses React 19.' } };
  const errorView = () => { const { name, at, fail } = job;
    return `<div class="gh-connect gh-prog gh-fail"><div class="gh-logo"><i data-lucide="triangle-alert"></i></div><h2>Import failed</h2><p class="gh-repo">${esc(name)}</p>
      <ol class="gh-stages">${STAGES.map((t, i) => `<li class="${i < at ? 'done' : i === at ? 'bad' : ''}"><span class="gh-st" aria-hidden="true">${i < at ? '<i data-lucide="check"></i>' : i === at ? '<i data-lucide="x"></i>' : ''}</span>${i === at ? FAILED[i] : t}</li>`).join('')}</ol>
      <p class="gh-why">${esc(fail.why)}</p>
      <pre class="gh-log" aria-label="Error log">${fail.log.map(esc).join('\n')}</pre>
      <div class="gh-pact"><button class="gh-btn" data-gh="fix"><i data-lucide="sparkles"></i>Ask the agent to fix</button>
        <div class="gh-two"><button class="gh-btn ghost" data-gh="retry"><i data-lucide="rotate-ccw"></i>Retry</button><button class="gh-btn ghost" data-gh="stop">Cancel</button></div></div></div>`; };
  const importingView = () => { const { name, at } = job, pct = Math.round(Math.min(at + .5, STAGES.length) / STAGES.length * 100);
    return `<div class="gh-connect gh-prog"><div class="gh-logo">${GH}</div><h2>Importing</h2><p class="gh-repo">${esc(name)}</p>
      <div class="gh-pbar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}" aria-label="Import progress"><span style="width:${pct}%"></span></div>
      <ol class="gh-stages">${STAGES.map((t, i) => `<li class="${i < at ? 'done' : i === at ? 'now' : ''}"><span class="gh-st" aria-hidden="true">${i < at ? '<i data-lucide="check"></i>' : i === at ? '<i data-lucide="loader-circle"></i>' : ''}</span>${t}</li>`).join('')}</ol>
      <div class="gh-pact"><button class="gh-btn" data-gh="bg">Continue in background</button><button class="gh-btn ghost" data-gh="stop">Cancel import</button></div>
      <p class="gh-tip">The project tab is already open. It stops spinning when it’s ready.</p></div>`; };

  function render(keepFocus) {
    const pos = keepFocus && document.activeElement?.selectionStart;
    box.innerHTML = step === 'error' ? errorView() : step === 'importing' ? importingView() : step === 'repos' ? reposView() : connectView(); icons();
    const inp = box.querySelector('[data-gh="q"]'); if (inp && keepFocus) { inp.focus(); inp.setSelectionRange(pos, pos); }
  }
  function open(at) {
    lastFocus = document.activeElement; step = at || (connected ? 'repos' : 'connect'); filter = '';
    scrim.hidden = box.hidden = false; render(); box.querySelector('[data-gh="q"], [data-gh="connect"]')?.focus();
  }
  function close() { clearTimeout(job?.timer); job = null; scrim.hidden = box.hidden = true; lastFocus?.focus?.(); }
  // ponytail: no import API yet; timed stages. The project tab appears (busy) as soon as Import is pressed.
  // Card open at the end → go to the project. Sent to the background → the tab stops spinning and waits for a click.
  function importRepo(name, hold) {
    const short = name.split('/').pop(), u = new URLSearchParams({ t: short }); if (q.get('theme')) u.set('theme', q.get('theme'));
    const href = '/draft/new/?' + u, tab = window.TabBar?.add(short, href, !hold);
    if (tab) window.TabBar.busy(tab, 864e5);
    job = { name, href, tab, at: 0, back: step }; step = 'importing'; render(); box.querySelector('[data-gh="bg"]')?.focus();
    if (hold) { job.at = 1; if (hold === 'error') fail(FAILS['acme-studio/launch-page']); else render(); return; }
    const tick = () => {
      if (!job) return;
      if (job.tab && !job.tab.isConnected) { job = null; return close(); }   // its tab was closed with × → import cancelled
      job.at++;
      const f = FAILS[name]; if (f && job.at === f.at) return fail(f, true);
      if (!box.hidden) render();
      if (job.at < STAGES.length) return job.timer = setTimeout(tick, 1100);
      const done = job; job = null;
      if (!box.hidden) setTimeout(() => location.assign(done.href), 500);
      else if (done.tab) window.TabBar.busy(done.tab, 0);   // ready: spinner off, click the tab to open it
    };
    job.timer = setTimeout(tick, 1100);
  }
  // failed: tab stops spinning, the card comes back (even from the background) on the error
  function fail(f, reopen) { job.fail = f; job.at = f.at; step = 'error'; if (job.tab) window.TabBar.busy(job.tab, 0);
    if (reopen && box.hidden) { lastFocus = document.activeElement; scrim.hidden = box.hidden = false; }
    render(); box.querySelector('[data-gh="fix"]')?.focus(); }
  function stop() { clearTimeout(job?.timer); if (job?.tab) window.TabBar.close(job.tab); step = job?.back || 'repos'; job = null; render(); }   // back to where Import was pressed
  function background() { scrim.hidden = box.hidden = true; lastFocus?.focus?.(); }   // keeps the job running; the tab shows progress

  scrim.addEventListener('click', () => step === 'importing' ? background() : close());
  box.addEventListener('click', e => {
    const t = e.target.closest('[data-gh], [data-import]'); if (!t) return;
    const a = t.dataset.gh;
    if (a === 'close') return step === 'importing' ? background() : close();
    if (a === 'stop') return stop();
    if (a === 'bg') return background();
    if (a === 'retry') { const { name, tab, back } = job; if (tab) window.TabBar.close(tab); step = back; return importRepo(name); }   // ponytail: the demo repo fails again
    if (a === 'fix') { const href = job.href, u = new URL(href, location.href); u.searchParams.set('ask', `Importing ${job.name} failed while installing dependencies:\n${job.fail.log.join('\n')}\nPlease fix it.`); return location.assign(u.pathname + u.search); }
    if (a === 'connect') { connected = true; sessionStorage.setItem('ok-gh', '1'); step = 'repos'; render(); return box.querySelector('[data-gh="q"]')?.focus(); }
    if (a === 'manage') return e.preventDefault();   // ponytail: opens the GitHub App settings page
    if (t.dataset.import) importRepo(t.dataset.import);
  });
  box.addEventListener('input', e => {
    if (e.target.dataset.gh === 'q') { filter = e.target.value; render(true); }
    if (e.target.name === 'url') e.target.form.querySelector('button').disabled = !isLink(e.target.value);
  });
  box.addEventListener('submit', e => { e.preventDefault(); const v = e.target.url?.value || ''; if (isLink(v)) importRepo(slug(v)); });
  box.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); step === 'importing' ? background() : close(); } });

  window.GitHubImport = { open };
  const ghs = q.get('ghs');
  if (ghs === 'importing') { open('repos'); importRepo('your-account/originkit-site', true); }
  else if (ghs === 'error') { open('repos'); importRepo('acme-studio/launch-page', 'error'); }
  else if (ghs) open(ghs === 'repos' ? 'repos' : 'connect');
})();
