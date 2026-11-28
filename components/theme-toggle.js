// Account gear → Appearance: Light / Dark. Switches via ?theme=light (dark is the default) (see /ds/theme.js).
(() => {
  const gear = document.querySelector('.me-row .icon-btn[aria-label="Settings"]'); if (!gear) return;
  const dark = document.documentElement.dataset.theme === 'dark';
  const menu = document.createElement('div');
  menu.className = 'theme-menu'; menu.id = 'theme-menu'; menu.hidden = true; menu.setAttribute('role', 'menu');
  const item = (val, icon, label) => `<button class="tm-item" role="menuitemradio" aria-checked="${(val === 'dark') === dark}" data-theme-val="${val}">
      <i data-lucide="${icon}"></i>${label}<i class="tm-check" data-lucide="check"></i></button>`;
  menu.innerHTML = `<div class="tm-label">Appearance</div>${item('light', 'sun', 'Light')}${item('dark', 'moon', 'Dark')}`;
  gear.closest('.me-row').appendChild(menu);
  gear.setAttribute('aria-haspopup', 'menu'); gear.setAttribute('aria-controls', 'theme-menu'); gear.setAttribute('aria-expanded', 'false');
  if (window.lucide) lucide.createIcons();

  const open = v => { menu.hidden = !v; gear.setAttribute('aria-expanded', v);
    if (v) menu.querySelector('[aria-checked="true"]').focus(); else gear.focus({ preventScroll: true }); };
  gear.addEventListener('click', e => { e.stopPropagation(); open(menu.hidden); });
  document.addEventListener('click', e => { if (!menu.hidden && !menu.contains(e.target)) open(false); });
  menu.addEventListener('keydown', e => {
    const items = [...menu.querySelectorAll('.tm-item')], i = items.indexOf(document.activeElement);
    if (e.key === 'Escape') open(false);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
  });
  menu.addEventListener('click', e => {
    const val = e.target.closest('[data-theme-val]')?.dataset.themeVal; if (!val) return;
    if ((val === 'dark') === dark) return open(false);
    const u = new URL(location.href);
    val === 'dark' ? u.searchParams.delete('theme') : u.searchParams.set('theme', 'light');
    location.assign(u.pathname + u.search + u.hash);   // reload so the fire repaints in the new palette
  });
})();
