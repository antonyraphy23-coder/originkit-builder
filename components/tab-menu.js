// Tab bar: "+" menu (Reopen last project ⇧⌘T · New blank draft ⌘T · Open a project… ⌘O), plus tabs that can be
// closed (×), renamed (double-click the name) and previewed on hover. The home button (house icon) stays fixed.
(() => {
  const plus = document.querySelector('.tabbar .tb-btn[aria-label="New tab"]'); if (!plus) return;
  const bar = plus.closest('.tabbar');
  // Back / Forward: browser history, dimmed when there is nowhere to go (Navigation API; older browsers only dim Back)
  const back = bar.querySelector('[aria-label="Back"]'), fwd = bar.querySelector('[aria-label="Forward"]');
  const nav = () => {
    if (back) back.disabled = window.navigation ? !navigation.canGoBack : history.length < 2;
    if (fwd) fwd.disabled = window.navigation ? !navigation.canGoForward : false;
  };
  back?.addEventListener('click', () => history.back()); fwd?.addEventListener('click', () => history.forward());
  addEventListener('pageshow', nav); nav();
  const mac = /Mac|iPhone|iPad/.test(navigator.platform), mod = mac ? '⌘' : 'Ctrl+', shift = mac ? '⇧' : 'Shift+';
  const newUser = !!window.IS_NEW_USER || (!!document.getElementById('new-project') && !document.querySelector('.card-p') && !document.querySelector('.side .label ~ .nav'));
  const PROJECTS = newUser ? [] : (window.RECENT_PROJECTS || []);
  // New user: the new-user home (no project cards) or any page opened with ?new
  const keep = () => { const q = new URLSearchParams(location.search); if (newUser) q.set('new', ''); const s = q.toString().replace(/=(&|$)/g, '$1'); return s ? '?' + s : ''; };
  // Home for this user: projects home if they have projects, the new-user home otherwise
  const homeHref = () => (PROJECTS.length ? '/home-projects/' : '/') + (location.search.includes('theme=light') ? '?theme=light' : '');
  const homeLink = bar.querySelector('a[data-home]'); if (homeLink) homeLink.href = homeHref();
  const lastName = document.querySelector('.side .label ~ .nav')?.lastChild?.textContent.trim() || PROJECTS[0]?.name || '';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const icons = () => window.lucide && lucide.createIcons();
  const isHome = t => t.hasAttribute('data-home') || !!t.querySelector('.dot');

  // ---- "+" menu ----
  const menu = Object.assign(document.createElement('div'), { className: 'tab-menu', hidden: true });
  menu.setAttribute('role', 'menu'); menu.setAttribute('aria-label', 'New tab'); menu.tabIndex = -1;
  menu.innerHTML = `
    <button class="tmi" role="menuitem" data-tm="reopen"${lastName ? ` title="${esc(lastName)}"` : ' disabled title="No recent project yet"'}><i data-lucide="history"></i>Reopen last project<kbd>${shift}${mod}T</kbd></button>
    <div class="tm-sep" role="separator"></div>
    <button class="tmi" role="menuitem" data-tm="draft"><i data-lucide="square-pen"></i>New blank draft<kbd>${mod}T</kbd></button>
    <button class="tmi" role="menuitem" data-tm="open"><i data-lucide="folder-open"></i>Open a project…<kbd>${mod}O</kbd></button>`;
  bar.appendChild(menu);
  plus.setAttribute('aria-haspopup', 'menu'); plus.setAttribute('aria-expanded', 'false'); plus.title = 'New tab';
  function open(v) {
    menu.hidden = !v; plus.setAttribute('aria-expanded', v);
    if (v) { hideCard(); menu.style.left = plus.offsetLeft + 'px'; icons(); menu.focus({ preventScroll: true }); }
  }

  // ---- tabs: close · rename · preview ----
  function upgrade(tab) {   // give a tab its label + close button
    if (isHome(tab) || tab.querySelector('.tab-label')) return tab;
    const name = tab.textContent.trim();
    tab.innerHTML = `<span class="tab-label">${esc(name)}</span><span class="tab-x" role="button" tabindex="-1" aria-label="Close ${esc(name)}"><i data-lucide="x"></i></span>`;
    tab.title = ''; icons(); return tab;
  }
  function makeTab(name, data = {}) {
    const tab = document.createElement('div');
    tab.className = 'tab'; tab.setAttribute('role', 'tab'); tab.tabIndex = 0; tab.textContent = name;
    Object.entries(data).forEach(([k, v]) => v && (tab.dataset[k] = v));
    return upgrade(tab);
  }
  bar.querySelectorAll('.tab').forEach(upgrade);

  // ---- open tabs persist across pages for this browser session, until closed with × ----
  // Each tab = { name, href, thumb, edited }. A page adds itself (its data-current tab) and shows the rest.
  const KEY = 'ok-open-tabs';
  const demoN = +new URLSearchParams(location.search).get('tabs');   // ?tabs=3: demo open drafts for review, kept in memory only
  let mem = demoN ? [...Array(demoN)].map((_, i) => ({ name: i ? `Untitled draft ${i + 1}` : 'Untitled draft', href: '/draft/new/?t=' + encodeURIComponent(i ? `Untitled draft ${i + 1}` : 'Untitled draft'), thumb: '', edited: 'Edited just now' })) : null;
  const load = () => { if (mem) return mem.slice(); try { return JSON.parse(sessionStorage.getItem(KEY)) || []; } catch { return []; } };
  const save = list => { if (mem) { mem = list; return; } try { sessionStorage.setItem(KEY, JSON.stringify(list)); } catch { /* private mode: tabs just won't persist */ } };
  const urlWith = (path, k, v) => { const q = new URLSearchParams(location.search); q.delete('p'); q.delete('t'); if (newUser) q.set('new', ''); q.set(k, v);
    return path + '?' + q.toString().replace(/=(&|$)/g, '$1'); };
  const labelOf = t => t.querySelector('.tab-label')?.textContent.trim() || t.textContent.trim();
  const nextDraftName = () => { const taken = new Set([...load().map(x => x.name), ...[...bar.querySelectorAll('.tab-label')].map(l => l.textContent)]);
    let n = 1; while (taken.has(n > 1 ? `Untitled draft ${n}` : 'Untitled draft')) n++; return n > 1 ? `Untitled draft ${n}` : 'Untitled draft'; };
  const remember = (tab, name, href) => { tab.dataset.href = href; const list = load(), i = list.findIndex(x => x.href === href || x.name === name);
    const item = { name, href, thumb: tab.dataset.thumb || '', edited: tab.dataset.edited || '' }; i >= 0 ? (list[i] = item) : list.push(item); save(list); };
  const forget = name => save(load().filter(x => x.name !== name));
  {
    const cur = bar.querySelector('.tab[data-current]'), params = new URLSearchParams(location.search);
    if (cur) {
      let t = params.get('t');
      // a fresh blank draft whose name is already open elsewhere gets the next free one ("Untitled draft 2"…)
      if (!t && !window.PROJECT_PARAM && document.querySelector('.preview.blank') && load().some(x => x.name === labelOf(cur) && x.href !== location.pathname + location.search)) {
        t = nextDraftName(); history.replaceState(null, '', urlWith(location.pathname, 't', t) + location.hash); }
      if (t) { cur.querySelector('.tab-label').textContent = t; document.title = `${t} — OriginKit`; }   // a named blank draft
      remember(cur, window.PROJECT_PARAM || t || labelOf(cur), location.pathname + location.search);
    }
    const curHref = cur?.dataset.href;
    load().forEach(item => plus.before(item.href === curHref ? cur : makeTab(item.name, { href: item.href, thumb: item.thumb, edited: item.edited })));
    icons();   // draw the × on the restored tabs
  }
  // Working state: spinner in the close button's place (aria-busy for screen readers)
  const busy = (tab, ms) => { if (!tab) return; tab.classList.add('is-busy'); tab.setAttribute('aria-busy', 'true');
    clearTimeout(tab._busy); tab._busy = setTimeout(() => { tab.classList.remove('is-busy'); tab.removeAttribute('aria-busy'); }, ms); };
  // add(name, href): a new (not current) tab before + that persists like the others, e.g. a GitHub import in progress
  const add = (name, href, keep = true) => { const t = makeTab(name, { href }); plus.before(t); if (keep) remember(t, name, href); else t.dataset.href = href; icons(); return t; };   // keep=false: review-only, not saved
  window.TabBar = { busy, add, close: t => close(t), current: () => bar.querySelector('.tab.active'), openProjects: () => openProjects() };
  const activate = t => { bar.querySelectorAll('.tab').forEach(o => o.classList.toggle('active', o === t)); icons(); };   // icons() draws the × on tabs added since

  function close(tab) {
    hideCard(); forget(labelOf(tab));
    if (tab.hasAttribute('data-current')) { location.assign(homeHref()); return; }   // closing this page → back home
    const wasActive = tab.classList.contains('active'); tab.remove();
    if (wasActive) activate(bar.querySelector('.tab[data-current]') || bar.querySelector('.tab'));
  }

  function rename(tab) {
    const label = tab.querySelector('.tab-label'); if (!label || label.isContentEditable) return;
    hideCard();
    const before = label.textContent;
    label.contentEditable = 'plaintext-only'; label.spellcheck = false; label.focus();
    getSelection().selectAllChildren(label);
    const done = save => {
      label.removeEventListener('keydown', key); label.removeEventListener('blur', blur);
      label.contentEditable = 'false';
      const name = label.textContent.trim().replace(/\s+/g, ' ').slice(0, 60);
      label.textContent = save && name ? name : before;
      tab.querySelector('.tab-x')?.setAttribute('aria-label', `Close ${label.textContent}`);
      if (label.textContent !== before) { const list = load(), item = list.find(x => x.name === before);   // keep the saved tab in step
        if (item) { item.name = label.textContent; if (/[?&]t=/.test(item.href)) item.href = urlWith('/draft/new/', 't', item.name); tab.dataset.href = item.href; save(list); } }
      if (tab.hasAttribute('data-current') && label.textContent !== before) {   // keep the page in step
        const proj = document.querySelector('.topbar .project'); if (proj?.firstChild) proj.firstChild.textContent = label.textContent;
        document.title = `${label.textContent} — OriginKit`;
      }
    };
    const key = e => { if (e.key === 'Enter') { e.preventDefault(); label.blur(); } else if (e.key === 'Escape') { e.preventDefault(); done(false); } e.stopPropagation(); };
    const blur = () => done(true);
    label.addEventListener('keydown', key); label.addEventListener('blur', blur);
  }

  // hover preview card
  const card = Object.assign(document.createElement('div'), { className: 'tab-card', hidden: true });
  card.setAttribute('role', 'tooltip'); bar.appendChild(card);
  let timer;
  function showCard(tab) {
    const name = tab.querySelector('.tab-label')?.textContent || '', thumb = tab.dataset.thumb;
    card.innerHTML = `<div class="tc-thumb${thumb ? '' : ' empty'}"${thumb ? ` style="background-image:${esc(thumb)}"` : ''}>${thumb ? '' : '<span></span><span></span><span></span>'}</div>
      <div class="tc-name">${esc(name)}</div><div class="tc-meta">${esc(tab.dataset.edited || 'Edited just now')}</div>`;
    card.style.left = Math.max(8, tab.offsetLeft) + 'px'; card.hidden = false;
  }
  function hideCard() { clearTimeout(timer); card.hidden = true; }
  bar.addEventListener('mouseover', e => {
    const t = e.target.closest('.tab');
    if (!t || isHome(t) || !menu.hidden || t.querySelector('[contenteditable="true"],[contenteditable="plaintext-only"]')) return;
    clearTimeout(timer); timer = setTimeout(() => showCard(t), card.hidden ? 450 : 0);
  });
  bar.addEventListener('mouseout', e => { if (!e.relatedTarget || !e.relatedTarget.closest?.('.tab')) hideCard(); });

  bar.addEventListener('click', e => {
    const x = e.target.closest('.tab-x'); if (x) { e.preventDefault(); close(x.closest('.tab')); return; }
    const t = e.target.closest('.tab'); if (!t || t.querySelector('[contenteditable="plaintext-only"],[contenteditable="true"]')) return;
    if (!isHome(t)) { e.preventDefault(); if (t.classList.contains('active')) return;
      if (t.dataset.href && !t.hasAttribute('data-current')) { location.assign(t.dataset.href); return; }   // another page's tab
      activate(t); }
  });
  bar.addEventListener('dblclick', e => { const t = e.target.closest('.tab'); if (t && !isHome(t)) { e.preventDefault(); rename(t); } });
  bar.addEventListener('keydown', e => {   // F2 renames, Delete closes the focused tab
    const t = e.target.closest?.('.tab'); if (!t || isHome(t) || e.target.isContentEditable) return;
    if (e.key === 'F2') { e.preventDefault(); rename(t); }
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); close(t); }
  });

  // ---- open a project as a tab ----
  function thumbOf(name) {
    const card = [...document.querySelectorAll('.card-p')].find(c => c.querySelector('.card-title')?.textContent.trim() === name);
    const bg = card ? getComputedStyle(card.querySelector('.thumb')).backgroundImage : '';
    return bg && bg !== 'none' ? bg : '';
  }
  function openProject(p) {
    const existing = [...bar.querySelectorAll('.tab-label')].find(l => l.textContent === p.name);
    if (existing) { activate(existing.closest('.tab')); return; }
    const thumb = p.thumb ? (p.thumb.startsWith('url(') ? p.thumb : `url("${p.thumb}")`) : '';
    const tab = makeTab(p.name, { thumb, edited: `Edited ${p.edited || 'just now'}` });
    plus.before(tab); activate(tab); busy(tab, 1400); remember(tab, p.name, urlWith('/draft/', 'p', p.name));
  }   // ponytail: opens the tab only; loading the project's workspace comes with real projects

  // ---- project switcher (Open a project… on drafts / editor) ----
  let modal, scrim, lastFocus, sel = 0;
  const kbd = k => `<kbd>${k}</kbd>`;
  function openProjects() {
    if (modal) return;
    lastFocus = document.activeElement; sel = 0;
    scrim = Object.assign(document.createElement('div'), { className: 'pm-scrim' });
    modal = Object.assign(document.createElement('div'), { className: 'pm' });
    modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true'); modal.setAttribute('aria-label', PROJECTS.length ? 'Open a project' : 'Start something new');
    const site = window.projectSite || (() => '');
    // Layout: header (search + New draft), filters, 4-column grid of project cards
    const status = p => site(p) ? '<span class="status status-published">Published</span>' : '<span class="status status-draft">Draft</span>';
    const pub = PROJECTS.filter(p => site(p)).length;
    const newDraft = `<button class="pm-new" data-pm-draft><i data-lucide="plus"></i>New draft</button>`;
    // Project card from the design system (/components/project-card.css)
    const card = (p, i) => `<div class="pm-row card-p" role="option" id="pm-opt-${i}" data-pm="${esc(p.name)}" data-pub="${site(p) ? 1 : 0}"${site(p) ? ` title="${esc(site(p))}"` : ''}>
        <div class="thumb${p.thumb ? '' : ' empty'}"${p.thumb ? ` style="background-image:url('${esc(p.thumb)}')"` : ''}></div>
        <button class="pm-ctab" data-pm-tab tabindex="-1" aria-label="Open in new tab" title="Open in new tab"><i data-lucide="arrow-up-right"></i></button>
        <div class="card-foot"><div class="card-title">${esc(p.name)}</div><div class="card-meta"><span>${esc(p.edited)}</span>${status(p)}</div></div></div>`;
    modal.classList.add('pm--a');
    modal.innerHTML = PROJECTS.length
      ? `<div class="pm-search"><i data-lucide="search"></i><input placeholder="Search projects" aria-label="Search projects" role="combobox" aria-expanded="true" aria-controls="pm-list" autocomplete="off" spellcheck="false" />${newDraft}</div>
         <div class="pm-bar"><div class="pm-filters" role="tablist" aria-label="Filter projects">
           <button role="tab" aria-selected="true" data-f="all">All <span>${PROJECTS.length}</span></button>
           <button role="tab" aria-selected="false" data-f="pub">Published <span>${pub}</span></button>
           <button role="tab" aria-selected="false" data-f="draft">Drafts <span>${PROJECTS.length - pub}</span></button></div>
           <span class="pm-sort">Last edited</span></div>
         <div class="pm-list pm-grid cards-open" id="pm-list" role="listbox">${PROJECTS.map(card).join('')}<div class="pm-none" hidden></div></div>
         <div class="pm-foot"><span>${kbd('←')}${kbd('→')}Move</span><span>${kbd('↵')}Open</span><span>${kbd(mod.replace('+', ''))}${kbd('↵')}New tab</span><span>${kbd('Esc')}Close</span></div>`
      : `<button class="pm-close" data-pm-close aria-label="Close"><i data-lucide="x"></i></button>
         <div class="pm-ahead"><h2>Your projects</h2><p>Nothing here yet. Start a blank draft and it shows up here, ready to reopen.</p></div>
         <div class="pm-start"><button class="card-p pm-newcard" data-pm-draft><div class="thumb"><span class="pm-plus"><i data-lucide="plus"></i></span></div>
           <div class="card-foot"><div class="card-title">New blank draft</div><div class="card-meta"><span>Start from scratch</span>${kbd('↵')}</div></div></button></div>`;
    if (!PROJECTS.length) modal.classList.add('pm--empty');
    document.body.append(scrim, modal); icons();
    const input = modal.querySelector('input');
    const rows = () => [...modal.querySelectorAll('.pm-row[data-pm]:not([hidden])')];
    const mark = () => { modal.querySelectorAll('.pm-row.is-sel[data-pm]').forEach(r => r.classList.remove('is-sel')); rows().forEach((r, i) => r.classList.toggle('is-sel', i === sel)); const r = rows()[sel]; if (r) { r.scrollIntoView({ block: 'nearest' }); input?.setAttribute('aria-activedescendant', r.id); } };
    const go = (how, name) => { const p = PROJECTS.find(x => x.name === name); if (!p) return; closeProjects();
      if (how === 'tab') openProject(p); else location.assign('/draft/?p=' + encodeURIComponent(p.name) + (location.search.includes('theme=light') ? '&theme=light' : '')); };
    mark(); (input || modal.querySelector('[data-pm-draft]')).focus();
    scrim.addEventListener('click', closeProjects);
    ['mousemove', 'mouseover'].forEach(t => modal.addEventListener(t, e => { const r = e.target.closest('.pm-row[data-pm]'); if (r) { const i = rows().indexOf(r); if (i !== sel) { sel = i; mark(); } } }));
    modal.addEventListener('click', e => {
      if (e.target.closest('[data-pm-close]')) return closeProjects();
      if (e.target.closest('[data-pm-draft]')) { closeProjects(); return act.draft(); }
      const r = e.target.closest('.pm-row[data-pm]'); if (!r) return;
      go(e.target.closest('[data-pm-tab]') || e.metaKey || e.ctrlKey ? 'tab' : 'here', r.dataset.pm);
    });
    let filter = 'all';
    const apply = () => {
      const q = input.value.trim().toLowerCase(); let shown = 0;
      modal.querySelectorAll('.pm-row[data-pm]').forEach(r => { const hit = (!q || r.dataset.pm.toLowerCase().includes(q)) && (filter === 'all' || (filter === 'pub') === (r.dataset.pub === '1')); r.hidden = !hit; shown += hit; });
      const none = modal.querySelector('.pm-none'); none.hidden = !!shown; none.textContent = q ? `No projects match “${input.value.trim()}”` : 'Nothing here yet';
      sel = 0; mark();
    };
    input?.addEventListener('input', apply);
    modal.querySelector('.pm-filters')?.addEventListener('click', e => { const b = e.target.closest('[data-f]'); if (!b) return;
      filter = b.dataset.f; modal.querySelectorAll('[data-f]').forEach(x => x.setAttribute('aria-selected', x === b)); apply(); input.focus(); });
    modal.addEventListener('keydown', e => {
      if (e.key === 'Escape') { e.preventDefault(); return closeProjects(); }
      if (!input) { if (e.key === 'Enter') { e.preventDefault(); closeProjects(); act.draft(); } return; }
      const n = rows().length; if (!n) return;
      const cols = getComputedStyle(modal.querySelector('.pm-grid')).gridTemplateColumns.split(' ').length;
      const step = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: cols, ArrowUp: -cols }[e.key];
      if (step && !(Math.abs(step) === 1 && input.value)) { e.preventDefault(); sel = Math.min(n - 1, Math.max(0, sel + step)); mark(); }
      if (e.key === 'Enter') { e.preventDefault(); go((mac ? e.metaKey : e.ctrlKey) ? 'tab' : 'here', rows()[sel].dataset.pm); }
    });
  }
  function closeProjects() { modal?.remove(); scrim?.remove(); modal = scrim = null; lastFocus?.focus?.({ preventScroll: true }); }

  // ---- menu actions ----
  const act = {
    reopen() {
      if (!lastName) return;
      const existing = [...bar.querySelectorAll('.tab-label')].find(l => l.textContent === lastName);
      if (existing) { activate(existing.closest('.tab')); return; }
      openProject(PROJECTS.find(p => p.name === lastName) || { name: lastName, thumb: thumbOf(lastName), edited: '2d ago' });
    },   // ponytail: opens the tab only; loading the project's workspace comes with real projects
    draft() {
      const name = nextDraftName();
      if (!document.body.matches('.has-tabs') || !document.querySelector('.preview.blank')) { location.assign(urlWith('/draft/new/', 't', name)); return; }
      const tab = makeTab(name, { edited: 'Edited just now' });
      plus.before(tab); activate(tab); remember(tab, name, urlWith('/draft/new/', 't', name));
      const ta = document.querySelector('.composer textarea'); if (ta) { ta.value = ''; ta.focus(); }
      document.title = `${tab.querySelector('.tab-label').textContent} — OriginKit`;
      const canvas = document.querySelector('.preview.blank'); canvas?.classList.remove('is-new'); void canvas?.offsetWidth; canvas?.classList.add('is-new');
    },
    project() { const b = document.getElementById('new-project'); if (b) b.click(); else openProjects(); },   // home: focus the prompt
    open() { openProjects(); },
  };
  plus.addEventListener('click', e => { e.stopPropagation(); open(menu.hidden); });
  menu.addEventListener('click', e => { const b = e.target.closest('[data-tm]'); if (!b || b.disabled) return; open(false); act[b.dataset.tm](); });
  document.addEventListener('click', e => { if (!menu.hidden && !menu.contains(e.target)) open(false); });
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !menu.hidden) { open(false); plus.focus(); return; }
    if ((mac ? e.metaKey : e.ctrlKey) && e.key.toLowerCase() === 't') { e.preventDefault(); open(false); act[e.shiftKey ? 'reopen' : 'draft'](); }
    if ((mac ? e.metaKey : e.ctrlKey) && e.key.toLowerCase() === 'o') { e.preventDefault(); open(false); openProjects(); }
  }, true);
  if (location.hash === '#projects') setTimeout(openProjects, 200);
  // Arriving from another page's "New project": focus the prompt here
  if (location.hash === '#new' && document.getElementById('new-project')) {
    history.replaceState(null, '', location.pathname + location.search);
    setTimeout(() => document.getElementById('new-project').click(), 300);
  }
  // Sending in the draft chat: the agent is working on this tab
  document.querySelector('.composer textarea')?.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey && e.target.value.trim()) { e.preventDefault(); e.target.value = ''; busy(bar.querySelector('.tab.active'), 4000); }
  });   // ponytail: simulated run; real progress comes from the agent connection
})();
