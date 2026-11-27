// Design system docs shell: sidebar nav, theme switch, click-to-copy, file lists, live previews.
// Every page under /design-system/ loads this; add a page by adding it to NAV.
(() => {
  const NAV = [
    ['', [['Overview', '/design-system/']]],
    ['Foundations', [['Colors', 'colors'], ['Typography', 'typography'], ['Spacing', 'spacing'], ['Radius', 'radius'], ['Icons', 'icons'], ['Logos', 'logos']]],
    ['Components', [['Buttons', 'buttons'], ['Inputs', 'inputs'], ['Tabs & toggles', 'tabs-toggles'], ['Badges & banners', 'badges'], ['Navigation', 'navigation'], ['Project card', 'project-card'],
      ['Model picker', 'model-picker'], ['New project menu', 'new-project-menu'], ['Plugins & skills', 'plugins-skills'], ['Skill forms', 'skill-forms'], ['Theme toggle', 'theme-toggle'], ['+ menu', 'attach-menu'], ['Getting started', 'getting-started']]],
    ['Screens', [['Home — new user', '/', 1], ['Home — with projects', '/home-projects/', 1], ['Log in', '/login/', 1], ['Log in — split', '/login-split/', 1], ['Draft — blank', '/draft/new/', 1]]],
  ];
  const dark = document.documentElement.dataset.theme === 'dark';
  const here = location.pathname.replace(/\/$/, '') || '/';
  const href = h => h.startsWith('/') ? h : `/design-system/${h}/`;

  const nav = document.createElement('aside');
  nav.className = 'ds-nav';
  nav.innerHTML = `<a class="ds-brand" href="/design-system/"><img src="/assets/logo.svg" alt="" />OriginKit <span>Design system</span></a>
    ${NAV.map(([label, items]) => `${label ? `<div class="ds-navlabel">${label}</div>` : ''}${items.map(([t, h, ext]) => {
      const u = href(h), on = u.replace(/\/$/, '') === here;
      return `<a href="${u}"${on ? ' class="on" aria-current="page"' : ''}${ext ? ' target="_top"' : ''}>${t}${ext ? '<i data-lucide="arrow-up-right"></i>' : ''}</a>`;
    }).join('')}`).join('')}
    <div class="ds-navgrow"></div>
    <div class="ds-theme" role="radiogroup" aria-label="Theme">
      <button role="radio" aria-checked="${!dark}" data-theme-val="light"><i data-lucide="sun"></i>Light</button>
      <button role="radio" aria-checked="${dark}" data-theme-val="dark"><i data-lucide="moon"></i>Dark</button>
    </div>`;
  document.body.prepend(nav);
  nav.addEventListener('click', e => {
    const v = e.target.closest('[data-theme-val]')?.dataset.themeVal; if (!v || (v === 'dark') === dark) return;
    const u = new URL(location.href); v === 'dark' ? u.searchParams.set('theme', 'dark') : u.searchParams.delete('theme');
    location.assign(u.pathname + u.search + u.hash);
  });

  // Swatches from live token values
  const css = getComputedStyle(document.documentElement);
  document.querySelectorAll('[data-tokens]').forEach(grid => {
    grid.innerHTML = grid.dataset.tokens.split('|').map(entry => {
      const [name, use] = entry.split(':');
      return `<button class="sw" data-copy="var(--${name})"><span class="chip" style="background:var(--${name})"></span>
        <span class="meta"><span class="name">--${name}</span><span class="val">${css.getPropertyValue('--' + name).trim()}</span><span class="use">${use}</span></span></button>`;
    }).join('');
  });
  // Fill in live values: <span data-val="space-4"></span>
  document.querySelectorAll('[data-val]').forEach(el => { el.textContent = css.getPropertyValue('--' + el.dataset.val).trim(); });

  // Files to include → one copyable block
  document.querySelectorAll('[data-files]').forEach(el => {
    const tags = el.dataset.files.split(',').map(f => f.trim()).map(f => f.endsWith('.css') ? `<link rel="stylesheet" href="${f}" />` : `<script src="${f}"></script>`);
    el.outerHTML = `<div class="ds-block"><div class="ds-blockhead">Files</div><pre class="ds-code">${tags.join('\n').replace(/</g, '&lt;')}</pre></div>`;
  });
  // Copy buttons on code blocks
  document.querySelectorAll('pre.ds-code').forEach(pre => {
    const b = Object.assign(document.createElement('button'), { className: 'ds-copy', innerHTML: '<i data-lucide="copy"></i>Copy' });
    b.dataset.copy = pre.textContent; pre.before(b); b.parentElement.classList.add('ds-has-copy');
  });

  // Live previews of real screens: <div class="ds-frame" data-src="/ext-c2/" data-open=".split .more"></div>
  document.querySelectorAll('.ds-frame[data-src]').forEach(box => {
    const f = document.createElement('iframe');
    const u = new URL(box.dataset.src, location.origin); if (dark) u.searchParams.set('theme', 'dark');
    f.src = u.pathname + u.search + u.hash; f.loading = 'lazy'; f.title = box.dataset.title || 'Live preview'; f.tabIndex = -1;
    box.appendChild(f);
    new ResizeObserver(() => box.style.setProperty('--s', box.clientWidth / 1512)).observe(box);
    // data-open: one selector, or several separated by ' >> ' to click in order (e.g. open + then Skills)
    if (box.dataset.open) f.addEventListener('load', () => box.dataset.open.split(' >> ').forEach((sel, i) => setTimeout(() => f.contentDocument?.querySelector(sel)?.click(), 400 + i * 150)));
  });

  // Click to copy
  const toast = Object.assign(document.createElement('div'), { className: 'ds-toast', role: 'status' });
  document.body.appendChild(toast);
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-copy]'); if (!el) return;
    navigator.clipboard?.writeText(el.dataset.copy).catch(() => {});
    toast.textContent = el.classList.contains('ds-copy') ? 'Copied' : `Copied ${el.dataset.copy}`;
    toast.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => toast.classList.remove('on'), 1400);
  });
  if (window.lucide) lucide.createIcons();
})();
