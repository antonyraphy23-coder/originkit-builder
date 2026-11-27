// Prompt "+" menu: upload files, import from GitHub / Figma, and pick skills or plugins for THIS message.
// Picks become chips in the prompt. On/off toggles live on the full Plugins & skills page (sidebar link).
// Needs /components/extensions.js loaded first (window.Extensions = lists, logos, manage()).
(() => {
  const prompt = document.querySelector('.prompt');
  const plus = prompt?.querySelector('.bar [aria-label="Attach"]'); if (!plus) return;
  const X = window.Extensions || { plugins: [], skills: [], mark: it => it.name[0], manage() {} };
  const GH = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5a9.5 9.5 0 0 0-3 18.52c.48.09.65-.2.65-.46v-1.6c-2.64.57-3.2-1.27-3.2-1.27-.43-1.1-1.06-1.39-1.06-1.39-.86-.59.07-.58.07-.58.95.07 1.45.98 1.45.98.85 1.45 2.22 1.03 2.76.79.09-.61.33-1.03.6-1.27-2.11-.24-4.33-1.05-4.33-4.69 0-1.04.37-1.89.98-2.55-.1-.24-.42-1.21.09-2.52 0 0 .8-.26 2.61.97a9.1 9.1 0 0 1 4.76 0c1.81-1.23 2.61-.97 2.61-.97.51 1.31.19 2.28.09 2.52.61.66.98 1.51.98 2.55 0 3.65-2.23 4.45-4.35 4.68.34.3.65.88.65 1.78v2.64c0 .26.17.56.66.46A9.5 9.5 0 0 0 12 2.5z"/></svg>';
const FIGMA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15.852 8.981h-4.588V0h4.588c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.491-4.49 4.491zM12.735 7.51h3.117c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-3.117V7.51zm0 1.471H8.148c-2.476 0-4.49-2.014-4.49-4.49S5.672 0 8.148 0h4.588v8.981zm-4.587-7.51c-1.665 0-3.019 1.355-3.019 3.019s1.354 3.02 3.019 3.02h3.117V1.471H8.148zm4.587 15.019H8.148c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h4.588v8.98zM8.148 8.981c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h3.117V8.981H8.148zM8.172 24c-2.489 0-4.515-2.014-4.515-4.49s2.014-4.49 4.49-4.49h4.588v4.441c0 2.503-2.047 4.539-4.563 4.539zm-.024-7.51a3.023 3.023 0 0 0-3.019 3.019c0 1.665 1.365 3.019 3.044 3.019 1.705 0 3.093-1.376 3.093-3.068v-2.97H8.148zm7.704 0h-.098c-2.476 0-4.49-2.014-4.49-4.49s2.014-4.49 4.49-4.49h.098c2.476 0 4.49 2.014 4.49 4.49s-2.014 4.49-4.49 4.49zm-.097-7.509c-1.665 0-3.019 1.355-3.019 3.019s1.355 3.019 3.019 3.019h.098c1.665 0 3.019-1.355 3.019-3.019s-1.355-3.019-3.019-3.019h-.098z"/></svg>';
  const ico = n => `<i data-lucide="${n}"></i>`;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  plus.title = 'Add files, skills and plugins';
  plus.setAttribute('aria-haspopup', 'menu'); plus.setAttribute('aria-expanded', 'false');

  const menu = Object.assign(document.createElement('div'), { className: 'am', hidden: true });
  menu.setAttribute('role', 'menu'); menu.setAttribute('aria-label', 'Add to message'); menu.tabIndex = -1;
  menu.innerHTML = `
    <div class="am-group">Attach</div>
    <button class="am-item" role="menuitem" data-am="upload">${ico('upload')}Upload files or images</button>
    <button class="am-item" role="menuitem" data-am="github">${GH}Import from GitHub</button>
    <button class="am-item" role="menuitem" data-am="figma">${FIGMA}Import from Figma</button>
    <form class="am-url" hidden><input aria-label="Link" autocomplete="off" spellcheck="false" />
      <div class="am-row"><button type="button" class="am-btn" data-am-cancel>Cancel</button><button type="submit" class="am-btn primary" disabled>Attach</button></div></form>
    <div class="am-sep" role="separator"></div>
    <div class="am-group">Use in this message</div>
    <button class="am-item" role="menuitem" data-sub="skills" aria-haspopup="menu" aria-expanded="false">${ico('shapes')}Skills${ico('chevron-right').replace('<i ', '<i class="am-chev" ')}</button>
    <button class="am-item" role="menuitem" data-sub="plugins" aria-haspopup="menu" aria-expanded="false">${ico('plug')}Plugins${ico('chevron-right').replace('<i ', '<i class="am-chev" ')}</button>
    <input type="file" multiple hidden aria-hidden="true" tabindex="-1" />`;
  const sub = Object.assign(document.createElement('div'), { className: 'am-sub', hidden: true });
  sub.setAttribute('role', 'menu');
  const chips = Object.assign(document.createElement('div'), { className: 'am-chips' });
  chips.setAttribute('aria-label', 'Attached to this message');
  prompt.querySelector('.bar').before(chips);
  prompt.append(menu, sub);

  // ---- what's attached to this message ----
  const attached = [];   // { kind: 'file'|'github'|'figma'|'skill'|'plugin', label }
  const icon = { file: ico('file'), github: GH, figma: FIGMA, skill: ico('shapes'), plugin: ico('plug') };
  function drawChips() {
    chips.innerHTML = attached.map((a, i) => `<span class="am-chip">${icon[a.kind]}${esc(a.label)}<button data-rm="${i}" aria-label="Remove ${esc(a.label)}">${ico('x')}</button></span>`).join('');
    if (window.lucide) lucide.createIcons();
  }
  const add = (kind, label) => { if (!attached.some(a => a.kind === kind && a.label === label)) { attached.push({ kind, label }); drawChips(); } };
  chips.addEventListener('click', e => { const b = e.target.closest('[data-rm]'); if (b) { attached.splice(+b.dataset.rm, 1); drawChips(); } });

  // ---- open / close ----
  const form = menu.querySelector('.am-url'), url = form.querySelector('input'), go = form.querySelector('[type=submit]');
  const file = menu.querySelector('input[type=file]');
  let urlKind = '', subKind = '', q = '';
  function open(v) {
    menu.hidden = !v; plus.setAttribute('aria-expanded', v);
    if (!v) { sub.hidden = true; form.hidden = true; setSub(''); }
    else { if (window.lucide) lucide.createIcons(); menu.focus({ preventScroll: true }); }
  }
  plus.addEventListener('click', e => { e.stopPropagation(); open(menu.hidden); });
  document.addEventListener('click', e => { if (!menu.hidden && !menu.contains(e.target) && !sub.contains(e.target)) open(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { open(false); plus.focus(); } });

  // ---- main items ----
  menu.addEventListener('click', e => {
    const t = e.target.closest('[data-am],[data-sub],[data-am-cancel]'); if (!t) return;
    if (t.hasAttribute('data-am-cancel')) { form.hidden = true; return; }
    if (t.dataset.sub) { setSub(subKind === t.dataset.sub ? '' : t.dataset.sub); return; }
    setSub('');
    if (t.dataset.am === 'upload') { file.click(); return; }
    urlKind = t.dataset.am; form.hidden = false; url.value = ''; go.disabled = true;
    url.placeholder = urlKind === 'github' ? 'https://github.com/owner/repo' : 'https://www.figma.com/design/…';
    url.focus();
  });
  menu.addEventListener('mouseover', e => { const t = e.target.closest('[data-sub]'); if (t && subKind !== t.dataset.sub) setSub(t.dataset.sub); });
  file.addEventListener('change', () => { [...file.files].forEach(f => add('file', f.name)); file.value = ''; open(false); });
  const okUrl = v => urlKind === 'github' ? /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?$/.test(v.trim()) : /^https:\/\/(www\.)?figma\.com\/(design|file|proto)\/\w+/.test(v.trim());
  url.addEventListener('input', () => { go.disabled = !okUrl(url.value); });
  form.addEventListener('submit', e => {
    e.preventDefault(); if (!okUrl(url.value)) return;
    const v = url.value.trim();
    add(urlKind, urlKind === 'github' ? v.replace('https://github.com/', '').replace(/\/$/, '') : 'Figma design');
    open(false);
  });   // ponytail: attaches the link only; fetching the repo / Figma file comes with the agent connection

  // ---- Skills › / Plugins › ----
  function setSub(kind) {
    subKind = kind; q = '';
    menu.querySelectorAll('[data-sub]').forEach(b => b.setAttribute('aria-expanded', b.dataset.sub === kind));
    sub.hidden = !kind; if (!kind) return;
    sub.setAttribute('aria-label', kind === 'skills' ? 'Skills' : 'Plugins');
    sub.innerHTML = `<div class="am-head"><label class="am-search">${ico('search')}<input placeholder="Search ${kind}" aria-label="Search ${kind}" /></label></div>
      <div class="am-list"></div>
      <button class="am-foot" data-manage><span>Manage ${kind}</span><small>${kind === 'skills' ? 'Turn on, write or install skills' : 'Connect and turn on plugins'}</small>${ico('arrow-up-right')}</button>`;
    sub.querySelector('input').addEventListener('input', e => { q = e.target.value.toLowerCase(); drawList(); });
    drawList();
  }
  function drawList() {
    const list = sub.querySelector('.am-list'), skills = subKind === 'skills';
    const src = (skills ? X.skills : X.plugins).filter(it => !q || (it.name + it.desc).toLowerCase().includes(q));
    const has = it => attached.some(a => a.kind === (skills ? 'skill' : 'plugin') && a.label === it.name);
    const opt = it => {
      const tile = skills ? ico('shapes') : X.mark(it);
      const right = !skills && !it.on ? '<span class="am-connect">Connect</span>' : '';
      return `<button class="am-opt${has(it) ? ' added' : ''}${it.on ? '' : ' off'}" role="menuitem" data-pick="${esc(it.name)}"><span class="am-tile">${tile}</span>
        <span class="am-txt"><div class="am-name">${esc(it.name)}</div><div class="am-desc">${esc(it.desc)}</div></span>${right}</button>`;
    };
    if (!X.skills.length && skills) { list.innerHTML = `<div class="am-empty">No skills yet · <button data-manage>Browse or write one</button></div>`; return; }
    if (!src.length) { list.innerHTML = `<div class="am-empty">No ${subKind} match “${esc(q)}”</div>`; return; }
    const on = src.filter(it => it.on), off = src.filter(it => !it.on);
    const L = skills ? ['Active', 'Off'] : ['Connected', 'Not connected'];
    list.innerHTML = (on.length ? `<div class="am-label">${L[0]}</div>${on.map(opt).join('')}` : '') + (off.length ? `<div class="am-label">${L[1]}</div>${off.map(opt).join('')}` : '');
    if (window.lucide) lucide.createIcons();
  }
  sub.addEventListener('click', e => {
    e.stopPropagation();
    if (e.target.closest('[data-manage]')) { const k = subKind; open(false); X.manage(k); return; }
    const b = e.target.closest('[data-pick]'); if (!b) return;
    const skills = subKind === 'skills', it = (skills ? X.skills : X.plugins).find(x => x.name === b.dataset.pick);
    if (!skills && !it.on) { open(false); X.manage('plugins', it.cat || 'all'); return; }   // not connected: set it up first
    add(skills ? 'skill' : 'plugin', it.name); open(false); prompt.querySelector('textarea')?.focus();
  });
})();
