// Light / Dark switch for the log-in screens. Switches via ?theme=light (dark is the default) (see /ds/theme.js).
(() => {
  const dark = document.documentElement.dataset.theme === 'dark';
  const sun = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  const moon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
  const el = document.createElement('div');
  el.className = 'theme-switch'; el.setAttribute('role', 'group'); el.setAttribute('aria-label', 'Theme');
  el.innerHTML = `<button type="button" data-val="light" aria-label="Light" aria-pressed="${!dark}">${sun}</button>
    <button type="button" data-val="dark" aria-label="Dark" aria-pressed="${dark}">${moon}</button>`;
  el.addEventListener('click', e => {
    const val = e.target.closest('[data-val]')?.dataset.val; if (!val || (val === 'dark') === dark) return;
    const u = new URL(location.href);
    val === 'dark' ? u.searchParams.delete('theme') : u.searchParams.set('theme', 'light');
    location.assign(u.pathname + u.search + u.hash);   // reload so the fire repaints in the new palette
  });
  document.body.appendChild(el);
})();
