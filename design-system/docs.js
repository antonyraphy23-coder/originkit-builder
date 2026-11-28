// Design system docs shell: sidebar nav, theme switch, click-to-copy, file lists, live previews.
// Every page under /design-system/ loads this; add a page by adding it to NAV.
(() => {
  const NAV = [
    ['', [['Overview', '/design-system/']]],
    ['Foundations', [['Colors', 'colors'], ['Color audit', 'audit'], ['Typography', 'typography'], ['Spacing', 'spacing'], ['Radius', 'radius'], ['Motion', 'motion'], ['Icons', 'icons'], ['Logos', 'logos']]],
    ['Components', [['Buttons', 'buttons'], ['Inputs', 'inputs'], ['Tabs & toggles', 'tabs-toggles'], ['Badges & banners', 'badges'], ['Navigation', 'navigation'], ['Tab bar', 'tab-bar'], ['Project card', 'project-card'],
      ['Model picker', 'model-picker'], ['New project menu', 'new-project-menu'], ['Project switcher', 'project-switcher'], ['Plugins & skills', 'plugins-skills'], ['Skill forms', 'skill-forms'], ['Theme toggle', 'theme-toggle'], ['+ menu', 'attach-menu'], ['Getting started', 'getting-started']]],
    ['Screens', [['Home — new user', '/', 1], ['Home — with projects', '/home-projects/', 1], ['Log in', '/login/', 1], ['Log in — split', '/login-split/', 1], ['Draft — blank', '/draft/new/', 1], ['Draft — editor', '/draft/', 1]]],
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

  // Page header: breadcrumb above the title (section › page), from NAV
  const page = document.querySelector('.page'), h1 = page?.querySelector('h1');
  const group = NAV.find(([, items]) => items.some(([, h]) => href(h).replace(/\/$/, '') === here));
  if (h1 && group && group[0]) h1.insertAdjacentHTML('beforebegin', `<div class="ds-crumb">${group[0]}<i data-lucide="chevron-right"></i><span>${h1.textContent}</span></div>`);
  // Header block = crumb + h1 + lede; everything after it is content
  if (h1) { const head = document.createElement('header'); head.className = 'ds-head'; const lede = h1.nextElementSibling?.classList.contains('lede') ? h1.nextElementSibling : null;
    h1.before(head); [page.querySelector('.ds-crumb'), h1, lede].forEach(el => el && head.appendChild(el)); }
  // Component pages: Overview · Usage · Specs tabs, sorted by section heading (data-tab on a section overrides)
  const TAB_OF = h => /^(usage|setup|behaviour|how it works|rules|steps)/i.test(h) ? 'usage' : /^(parts|markup|variations|nav item states|states)/i.test(h) ? 'specs' : 'overview';
  let showTab = null;
  if (group && group[0] === 'Components' && page) {
    [...page.children].forEach(el => { if (el.matches('.ds-head, script')) return;
      el.dataset.tab ||= el.matches('[data-files], .ds-block') ? 'specs' : el.matches('section') ? TAB_OF(el.querySelector('h2')?.textContent.trim() || '') : 'overview'; });
    const TABS = [['overview', 'Overview'], ['usage', 'Usage'], ['specs', 'Specs']].filter(([k]) => page.querySelector(`[data-tab="${k}"]`));
    if (TABS.length > 1) {
      const bar = document.createElement('div'); bar.className = 'ds-tabs'; bar.setAttribute('role', 'tablist');
      bar.innerHTML = TABS.map(([k, t]) => `<button role="tab" data-show="${k}">${t}</button>`).join('');
      page.querySelector('.ds-head').after(bar); page.classList.add('has-tabs');
      showTab = k => { if (!TABS.some(([t]) => t === k)) k = 'overview';
        bar.querySelectorAll('[data-show]').forEach(b => b.setAttribute('aria-selected', b.dataset.show === k));
        page.querySelectorAll('[data-tab]').forEach(el => { el.hidden = el.dataset.tab !== k; });
        document.querySelectorAll('.ds-toc a').forEach(a => { a.hidden = document.getElementById(a.hash.slice(1))?.hidden; });
        const u = new URL(location.href); k === 'overview' ? u.searchParams.delete('tab') : u.searchParams.set('tab', k); history.replaceState(null, '', u); };
      bar.addEventListener('click', e => { const b = e.target.closest('[data-show]'); if (b) { showTab(b.dataset.show); scrollTo(0, 0); } });
    }
  }
  // "On this page": one link per section heading, highlights the one in view
  const heads = [...document.querySelectorAll('.page section > h2, .page > h2')];
  if (heads.length > 1) {
    const slug = t => t.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    heads.forEach(h => { const box = h.closest('section') || h; box.id ||= slug(h.textContent); });
    const toc = document.createElement('aside'); toc.className = 'ds-toc';
    toc.innerHTML = `<div class="ds-toclabel">On this page</div>${heads.map(h => `<a href="#${(h.closest('section') || h).id}">${h.textContent}</a>`).join('')}`;
    document.body.appendChild(toc); document.body.classList.add('has-toc');
    const links = [...toc.querySelectorAll('a')];
    const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id)); }), { rootMargin: '0px 0px -70% 0px' });
    heads.forEach(h => spy.observe(h.closest('section') || h));
  }
  showTab?.(new URLSearchParams(location.search).get('tab') || 'overview');
  nav.addEventListener('click', e => {
    const v = e.target.closest('[data-theme-val]')?.dataset.themeVal; if (!v || (v === 'dark') === dark) return;
    const u = new URL(location.href); v === 'dark' ? u.searchParams.delete('theme') : u.searchParams.set('theme', 'light');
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
    el.outerHTML = `<div class="ds-block"${el.dataset.tab ? ` data-tab="${el.dataset.tab}"${el.hidden ? ' hidden' : ''}` : ''}><div class="ds-blockhead">Files</div><pre class="ds-code">${tags.join('\n').replace(/</g, '&lt;')}</pre></div>`;
  });
  // Copy buttons on code blocks
  document.querySelectorAll('pre.ds-code').forEach(pre => {
    const b = Object.assign(document.createElement('button'), { className: 'ds-copy', innerHTML: '<i data-lucide="copy"></i>Copy' });
    b.dataset.copy = pre.textContent; pre.before(b); b.parentElement.classList.add('ds-has-copy');
  });

  // Live previews of real screens: <div class="ds-frame" data-src="/ext-c2/" data-open=".split .more"></div>
  document.querySelectorAll('.ds-frame[data-src]').forEach(box => {
    const f = document.createElement('iframe');
    const u = new URL(box.dataset.src, location.origin); if (!dark) u.searchParams.set('theme', 'light');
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
