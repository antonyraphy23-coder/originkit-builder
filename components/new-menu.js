// "New" dropdown on the split button: Start with a prompt · Upload a folder · Import from GitHub · Join with an invite code
(() => {
  const split = document.querySelector('.split'); if (!split) return;
  const more = split.querySelector('.more');
  const GH = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5a9.5 9.5 0 0 0-3 18.52c.48.09.65-.2.65-.46v-1.6c-2.64.57-3.2-1.27-3.2-1.27-.43-1.1-1.06-1.39-1.06-1.39-.86-.59.07-.58.07-.58.95.07 1.45.98 1.45.98.85 1.45 2.22 1.03 2.76.79.09-.61.33-1.03.6-1.27-2.11-.24-4.33-1.05-4.33-4.69 0-1.04.37-1.89.98-2.55-.1-.24-.42-1.21.09-2.52 0 0 .8-.26 2.61.97a9.1 9.1 0 0 1 4.76 0c1.81-1.23 2.61-.97 2.61-.97.51 1.31.19 2.28.09 2.52.61.66.98 1.51.98 2.55 0 3.65-2.23 4.45-4.35 4.68.34.3.65.88.65 1.78v2.64c0 .26.17.56.66.46A9.5 9.5 0 0 0 12 2.5z"/></svg>';
  const menu = document.createElement('div');
  menu.className = 'new-menu'; menu.hidden = true; menu.id = 'new-menu'; menu.setAttribute('role', 'menu');
  menu.innerHTML = `
    <button class="nm-item" role="menuitem" data-act="chat"><i data-lucide="message-circle"></i>Start with a prompt</button>
    <div class="nm-sep" role="separator"></div>
    <div class="nm-label">Bring your existing code</div>
    <button class="nm-item" role="menuitem" data-act="folder"><i data-lucide="folder-up"></i>Upload a folder</button>
    <button class="nm-item" role="menuitem" data-act="github">${GH}Import from GitHub</button>
    <form class="nm-repo" hidden>
      <input type="url" placeholder="https://github.com/owner/repo" aria-label="GitHub repository URL" required />
      <div class="nm-row"><button type="button" class="nm-btn ghost">Cancel</button><button type="submit" class="nm-btn primary" disabled>Import</button></div>
    </form>
    <div class="nm-sep" role="separator"></div>
    <button class="nm-item" role="menuitem" data-act="code"><i data-lucide="key-round"></i>Join with an invite code</button>
    <form class="nm-repo nm-code" hidden>
      <input placeholder="Invite code" aria-label="Invite code" autocomplete="off" spellcheck="false" required />
      <div class="nm-row"><button type="button" class="nm-btn ghost">Cancel</button><button type="submit" class="nm-btn primary" disabled>Join</button></div>
    </form>
    <div class="nm-status" role="status" hidden></div>
    <input type="file" webkitdirectory hidden aria-hidden="true" tabindex="-1" />`;
  split.appendChild(menu);
  more.setAttribute('aria-haspopup', 'menu'); more.setAttribute('aria-controls', 'new-menu'); more.setAttribute('aria-expanded', 'false');
  if (window.lucide) lucide.createIcons();

  const items = () => [...menu.querySelectorAll('.nm-item')];
  const repo = menu.querySelector('.nm-repo:not(.nm-code)'), code = menu.querySelector('.nm-code'), codeIn = code.querySelector('input'), join = code.querySelector('[type=submit]'), url = repo.querySelector('input'), go = repo.querySelector('[type=submit]');
  const status = menu.querySelector('.nm-status'), picker = menu.querySelector('input[type=file]');
  const say = t => { status.textContent = t; status.hidden = false; };
  function open(v) {
    menu.hidden = !v; more.setAttribute('aria-expanded', v);
    if (v) { repo.hidden = code.hidden = true; status.hidden = true; items()[0].focus(); } else more.focus({ preventScroll: true });
  }
  more.addEventListener('click', e => { e.stopPropagation(); open(menu.hidden); });
  document.addEventListener('click', e => { if (!menu.hidden && !split.contains(e.target)) open(false); });
  menu.addEventListener('keydown', e => {
    const list = items(), i = list.indexOf(document.activeElement);
    if (e.key === 'Escape') { e.preventDefault(); open(false); }
    else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && i > -1) { e.preventDefault(); list[(i + (e.key === 'ArrowDown' ? 1 : list.length - 1)) % list.length].focus(); }
  });
  menu.addEventListener('click', e => {
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act === 'chat') { open(false); document.getElementById('new-project')?.click(); }
    if (act === 'folder') picker.click();
    if (act === 'github') { repo.hidden = false; code.hidden = true; status.hidden = true; url.focus(); }
    if (act === 'code') { code.hidden = false; repo.hidden = true; status.hidden = true; codeIn.focus(); }
  });
  picker.addEventListener('change', () => {
    const f = picker.files[0]; if (!f) return;
    say(`Uploading “${f.webkitRelativePath.split('/')[0]}” · ${picker.files.length} files`);   // ponytail: no upload yet, wire to import API later
  });
  const valid = v => /^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?$/.test(v.trim());
  url.addEventListener('input', () => { go.disabled = !valid(url.value); url.setAttribute('aria-invalid', url.value && !valid(url.value)); });
  repo.querySelector('.ghost').addEventListener('click', () => { repo.hidden = true; items()[2].focus(); });
  repo.addEventListener('submit', e => { e.preventDefault(); if (!valid(url.value)) return;
    say(`Importing ${url.value.trim().replace('https://github.com/', '')}…`); repo.hidden = true; });   // ponytail: placeholder until import exists
  // Join with a code — ponytail: format check only, no join API yet
  const okCode = v => /^[A-Za-z0-9-]{6,}$/.test(v.trim());
  codeIn.addEventListener('input', () => { join.disabled = !okCode(codeIn.value); });
  code.querySelector('.ghost').addEventListener('click', () => { code.hidden = true; menu.querySelector('[data-act="code"]').focus(); });
  code.addEventListener('submit', e => { e.preventDefault(); if (!okCode(codeIn.value)) return; say(`Joining ${codeIn.value.trim().toUpperCase()}…`); code.hidden = true; });
  // Quick-start buttons (e.g. under the home prompt): <button data-start="github|folder|code">
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-start]'); if (!b) return;
    e.stopPropagation(); open(true); menu.querySelector(`[data-act="${b.dataset.start}"]`)?.click();
  });
})();
