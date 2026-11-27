// Plugins & skills in one place. Layout from <body data-ext-variant="drawer|window|popover|window-tabs|window-filter|page">.
// page = layout E filling the app like a settings screen (no modal).
(() => {
  const trigger = document.querySelector('[data-ext-open]'); if (!trigger) return;
  const PAGE = document.body.dataset.extVariant === 'page';
  const BASE = PAGE ? 'window-filter' : document.body.dataset.extVariant || 'drawer';
  let page = PAGE;   // C's Manage all / See all / Set up open the full page (F)
  const cls = v => 'ext ' + v + (page ? ' page' : '');
  let variant = BASE;
  const QUICK = 4;   // available items shown in the quick popover
  const FOOT = document.body.hasAttribute('data-ext-foot');   // C2: Manage all + "N more" share one footer bar
  const GH = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5a9.5 9.5 0 0 0-3 18.52c.48.09.65-.2.65-.46v-1.6c-2.64.57-3.2-1.27-3.2-1.27-.43-1.1-1.06-1.39-1.06-1.39-.86-.59.07-.58.07-.58.95.07 1.45.98 1.45.98.85 1.45 2.22 1.03 2.76.79.09-.61.33-1.03.6-1.27-2.11-.24-4.33-1.05-4.33-4.69 0-1.04.37-1.89.98-2.55-.1-.24-.42-1.21.09-2.52 0 0 .8-.26 2.61.97a9.1 9.1 0 0 1 4.76 0c1.81-1.23 2.61-.97 2.61-.97.51 1.31.19 2.28.09 2.52.61.66.98 1.51.98 2.55 0 3.65-2.23 4.45-4.35 4.68.34.3.65.88.65 1.78v2.64c0 .26.17.56.66.46A9.5 9.5 0 0 0 12 2.5z"/></svg>';
  const PLUGINS = [
    { name: 'Refero', cat: 'Design', desc: 'Design references and UI patterns', on: true, meta: '10 tools · remote' },
    { name: 'Notion', cat: 'Content', desc: 'Pull your brief, copy and product facts from your pages' },
    { name: 'GitHub', cat: 'Code', icon: GH, desc: 'Read your repositories, issues and pull requests' },
    { name: 'Canva', cat: 'Design', desc: 'Your brand kit, logos and designs, to put on the page' },
    { name: 'Linear', cat: 'Project', desc: 'Read your issues and projects, and file new ones' },
    { name: 'Webflow', cat: 'Design', desc: "Your Webflow sites' pages, CMS content and copy" },
    { name: 'Framer', cat: 'Design', desc: "Your Framer sites' pages, copy and components" },
    { name: 'Jira and Confluence', cat: 'Project', desc: 'Your Jira issues and Confluence pages' },
    { name: 'Mobbin', cat: 'Design', desc: 'Screens and flows from real apps · needs a Mobbin plan' },
  ];
  const SKILLS = [
    { name: 'design-taste-frontend', desc: 'The lead skill: runs its whole build workflow', on: true, meta: 'leonxlnx/taste-skill' },
    { name: 'stageshow', desc: 'Product mockups: bento cards, feature showcases, app screens', on: true, meta: 'benjitaylor/skills' },
    { name: 'anatomy', desc: 'Isometric how-it-works figures, optional WebGL light, fire or water', on: true, meta: 'wheresryan22/anatomy' },
    { name: 'shader-glsl', desc: 'Canvas or WebGL animated backgrounds and surfaces', on: true, meta: 'iart-ai/webgl-animation-skills' },
    { name: 'threejs-fundamentals', desc: 'Hyper-real 3D product renders with real lighting', on: true, meta: 'cloudai-x/threejs-skills' },
    { name: 'svg-animations', desc: 'Animated icons and small animated illustrations', on: false, meta: 'supermemoryai/skills' },
    { name: 'premium-ui-pass', desc: 'Finishing layer while you write, always', on: true, meta: '@originkit/skillrouter' },
  ];
  // A new user hasn't connected or installed anything yet (new-user home, or ?new)
  if (document.body.hasAttribute('data-new-user') || new URLSearchParams(location.search).has('new')) [...PLUGINS, ...SKILLS].forEach(x => { x.on = false; });
  let tab = 'plugins', q = '', filter = 'all', justAdded = '';

  const scrim = Object.assign(document.createElement('div'), { className: 'ext-scrim', hidden: true });
  const box = Object.assign(document.createElement('div'), { className: cls(variant), hidden: true });
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Plugins and skills');
  document.body.appendChild(scrim);
  document.body.appendChild(box);

  const count = () => ({ plugins: PLUGINS.length, skills: SKILLS.length });
  const tabs = () => `<div class="ext-tabs" role="tablist">
      <button role="tab" data-tab="plugins" class="${tab === 'plugins' ? 'on' : ''}">Plugins<span>${count().plugins}</span></button>
      <button role="tab" data-tab="skills" class="${tab === 'skills' ? 'on' : ''}">Skills<span>${count().skills}</span></button></div>`;
  const search = () => `<label class="ext-search"><i data-lucide="search"></i><input placeholder="Search ${tab}" value="${q}" aria-label="Search ${tab}" /></label>`;
  // brand logos from /components/brand-icons.js; letter tile as fallback
  const mark = it => {
    const p = (window.BRAND_PATHS || {})[it.name], img = (window.BRAND_IMAGES || {})[it.name];
    if (p) { const d = typeof p === 'string' ? p : p.d, vb = p.vb || '0 0 24 24';
      return `<svg viewBox="${vb}" fill="currentColor" role="img" aria-label="${it.name}"><path d="${d}"/></svg>`; }
    if (img) return `<img src="${img}" alt="${it.name}" />`;
    return it.icon || it.name[0];
  };
  const tile = it => `<span class="ext-tile">${tab === 'skills' ? '<i data-lucide="shapes"></i>' : mark(it)}</span>`;
  const row = (it, i) => {
    const quick = variant === 'popover';
    const status = tab === 'plugins' && it.on && !quick ? '<span class="ext-status">Connected</span>' : '';
    const right = tab === 'plugins'
      ? (it.on ? `<button class="ext-tog" role="switch" aria-checked="true" aria-label="Use ${it.name}" data-i="${i}"></button>`
         : quick ? `<button class="ext-setup" data-manage="${it.cat || 'all'}" aria-label="Set up ${it.name}">Set up<i data-lucide="chevron-right"></i></button>`
         : `<button class="ext-connect" data-i="${i}">Connect</button>`)
      : `<button class="ext-tog" role="switch" aria-checked="${!!it.on}" aria-label="Use ${it.name}" data-i="${i}"></button>`;
    return `<div class="ext-row${it.name === justAdded ? ' ext-new' : ''}"${it.meta ? ` title="${it.meta}"` : ''}>${tile(it)}<div class="ext-txt"><div class="ext-name">${it.name}</div>
      ${!quick || tab === 'skills' ? `<div class="ext-desc">${it.desc}</div>` : ''}</div>${status}${right}</div>`;
  };
  function list() {
    const src = tab === 'plugins' ? PLUGINS : SKILLS, f = s => !q || (s.name + s.desc).toLowerCase().includes(q.toLowerCase());
    const pass = it => filter === 'all' || (filter === 'on' ? it.on : filter === 'off' ? !it.on : it.cat === filter);
    const items = src.map((it, i) => [it, i]).filter(([it]) => f(it) && pass(it));
    if (!items.length) return `<div class="ext-empty">No ${tab} match “${q}”</div>`;
    const on = items.filter(([it]) => it.on), off = items.filter(([it]) => !it.on);
    const L = tab === 'plugins' ? ['Connected', 'Available'] : ['Active', 'Inactive'];
    return (on.length ? `<div class="ext-sec"><span>${L[0]}</span><span>${on.length}</span></div>${on.map(([it, i]) => row(it, i)).join('')}` : '')
         + (off.length ? `<div class="ext-sec"><span>${L[1]}</span><span>${off.length}</span></div>${(variant === 'popover' && !q ? off.slice(0, QUICK) : off).map(([it, i]) => row(it, i)).join('')}` : '')
         + (variant === 'popover' && !FOOT && !q && off.length > QUICK ? `<button class="ext-seeall" data-manage="${tab === 'plugins' ? 'all' : 'off'}">See all ${off.length} ${L[1].toLowerCase()}<i data-lucide="arrow-right"></i></button>` : '');
  }
  const INTRO = { plugins: ['Plugins', 'Give the AI access to your tools and content.'], skills: ['Skills', 'Teach the AI your way of doing things. Skills run when a request calls for them.'] };
  const intro = (withTitle) => `<div class="ext-intro">${withTitle ? `<h3>${INTRO[tab][0]}</h3>` : ''}<p>${INTRO[tab][1]}</p></div>`;
  const foot = () => tab === 'plugins'
    ? `<div class="ext-foot"><button class="ext-btn primary"><i data-lucide="plus"></i>Add plugin</button></div>`
    : `<div class="ext-foot"><button class="ext-btn ghost" data-act="install"><i data-lucide="link"></i>Install from link</button><button class="ext-btn primary" data-act="write"><i data-lucide="pen-line"></i>Write a skill</button></div>`;
  const X = `<button class="ext-x" data-close aria-label="Close"><i data-lucide="x"></i></button>`;

  const FILTERS = () => {
    const src = tab === 'plugins' ? PLUGINS : SKILLS, n = fn => src.filter(fn).length;
    const base = [['all', 'All', src.length], ['on', tab === 'plugins' ? 'Connected' : 'Active', n(x => x.on)]];
    return tab === 'plugins'
      ? base.concat(['Design', 'Content', 'Code', 'Project'].map(c => [c, c, n(x => x.cat === c)]))
      : base.concat([['off', 'Inactive', n(x => !x.on)]]);
  };
  const actions = () => tab === 'plugins'
    ? `<button class="ext-btn primary"><i data-lucide="plus"></i>Add plugin</button>`
    : `<button class="ext-btn primary" data-act="write"><i data-lucide="pen-line"></i>Write a skill</button><button class="ext-btn ghost" data-act="install"><i data-lucide="link"></i>Install from link</button>`;
  // Write / install forms (components/skill-forms.js), shown inside the Manage window
  const forms = window.SkillForms && SkillForms({
    skills: SKILLS, X,
    row: it => { const t0 = tab; tab = 'skills'; const h = row(it, -1); tab = t0; return h; },
    done: name => { justAdded = name || ''; tab = 'skills'; filter = 'all'; render(); },
    rerender: () => render(),
  });
  // Toolbar badge = connected plugins; hidden at 0
  const badge = () => { const el = trigger.querySelector('.ext-count'); if (!el) return;
    const n = PLUGINS.filter(p => p.on).length; el.textContent = n; el.hidden = !n;
    trigger.setAttribute('aria-label', `Plugins & skills, ${n} plugin${n === 1 ? '' : 's'} connected`); };
  function render() {
    if (variant === 'window-tabs') {
      box.innerHTML = `<div class="ext-head"><div class="ext-title">Plugins & skills</div>${tabs()}${X}</div>
        <div class="ext-head ext-head-main">${intro(false)}</div>
        <div class="ext-tools">${search()}</div><div class="ext-body">${list()}</div>${foot()}`;
    } else if (variant === 'window-filter') {
      box.innerHTML = `<nav class="ext-nav">${page ? '<button class="ext-back" data-close><i data-lucide="arrow-left"></i>Back to app</button><div class="ext-navlabel">Plugins & skills</div>' : '<div class="ext-title">Plugins & skills</div>'}
          <button data-tab="plugins" class="${tab === 'plugins' ? 'on' : ''}"><i data-lucide="plug"></i>Plugins<span class="n">${count().plugins}</span></button>
          <button data-tab="skills" class="${tab === 'skills' ? 'on' : ''}"><i data-lucide="shapes"></i>Skills<span class="n">${count().skills}</span></button>
          <div class="ext-navlabel">Filter</div>
          ${FILTERS().map(([k, l, c]) => `<button class="ext-filter${filter === k ? ' on' : ''}" data-filter="${k}">${l}<span class="n">${c}</span></button>`).join('')}
          <div class="ext-navgrow"></div><div class="ext-navactions">${actions()}</div></nav>
        ${(() => {
          const m = forms && forms.open ? forms.main() : null, o = forms && forms.open ? forms.overlay() : null;
          if (m) return `<div class="ext-main sf-main">${m}</div>`;
          return `<div class="ext-main"><div class="ext-head ext-head-main">${intro(true)}${page ? search() : X}</div>
            ${page ? '' : `<div class="ext-tools">${search()}</div>`}${o && o.top ? o.top : ''}<div class="ext-body">${list()}</div>${o && o.over ? o.over : ''}</div>`;
        })()}`;
    } else if (variant === 'window') {
      box.innerHTML = `<nav class="ext-nav"><div class="ext-title">Plugins & skills</div>
          <button data-tab="plugins" class="${tab === 'plugins' ? 'on' : ''}"><i data-lucide="plug"></i>Plugins<span class="n">${count().plugins}</span></button>
          <button data-tab="skills" class="${tab === 'skills' ? 'on' : ''}"><i data-lucide="shapes"></i>Skills<span class="n">${count().skills}</span></button></nav>
        <div class="ext-main"><div class="ext-head ext-head-main">${intro(true)}${X}</div>
          <div class="ext-tools">${search()}</div><div class="ext-body">${list()}</div>${foot()}</div>`;
    } else if (variant === 'popover') {
      const more = (tab === 'plugins' ? PLUGINS : SKILLS).filter(x => !x.on).length - QUICK;
      box.innerHTML = FOOT
        ? `<div class="ext-head">${tabs()}${search()}</div>
        <div class="ext-body">${list()}</div>
        <div class="ext-pfoot">${more > 0 && !q ? `<button class="ext-more" data-manage="${tab === 'plugins' ? 'all' : 'off'}">${more} more ${tab === 'plugins' ? 'available' : 'inactive'}</button>` : '<span></span>'}<button class="ext-manage" data-manage="all">Manage all<i data-lucide="arrow-up-right"></i></button></div>`
        : `<div class="ext-summary"><span class="ext-title">Plugins & skills</span><button class="ext-manage" data-manage="all">Manage all<i data-lucide="arrow-up-right"></i></button></div>
        <div class="ext-head">${tabs()}${search()}</div>
        <div class="ext-body">${list()}</div>`;
    } else {
      box.innerHTML = `<div class="ext-head"><div class="ext-title">Plugins & skills</div>${X}</div>
        <div class="ext-tools">${tabs()}${search()}</div>${intro(false)}
        <div class="ext-body">${list()}</div>${foot()}`;
    }
    if (window.lucide) lucide.createIcons();
    badge();
    if (variant === 'popover') place();
  }
  function place() {
    const b = trigger.getBoundingClientRect(), w = 380, h = box.offsetHeight || 460;
    const above = b.top - 8 - h > 8;
    box.style.left = Math.max(8, Math.min(b.right - w, innerWidth - w - 8)) + 'px';
    box.style.top = (above ? b.top - 8 - h : b.bottom + 8) + 'px';
  }
  function manage(f) {   // grow the quick popover into the full Manage window (layout E)
    variant = 'window-filter'; filter = f; q = ''; page = PAGE || BASE === 'popover';
    box.className = cls(variant); box.style.left = box.style.top = '';
    scrim.hidden = page; render();
  }
  function open(v) {
    if (!v && forms) forms.reset();
    if (!v && variant !== BASE) { variant = BASE; page = PAGE; box.className = cls(BASE); filter = 'all'; }
    box.hidden = !v; scrim.hidden = !v || page || variant === 'popover'; trigger.setAttribute('aria-expanded', v);
    if (v) { render(); box.querySelector('input')?.focus({ preventScroll: true }); } else trigger.focus({ preventScroll: true });
  }
  badge(); trigger.setAttribute('aria-haspopup', 'dialog'); trigger.setAttribute('aria-expanded', 'false');
  trigger.addEventListener('click', e => { e.stopPropagation(); open(box.hidden); });
  trigger.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && trigger.tagName !== 'BUTTON') { e.preventDefault(); trigger.click(); } });
  scrim.addEventListener('click', () => open(false));
  document.addEventListener('click', e => { if (variant === 'popover' && !box.hidden && !box.contains(e.target)) open(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) open(false); });
  addEventListener('resize', () => !box.hidden && variant === 'popover' && place());
  box.addEventListener('input', e => { if (forms && forms.input(e)) return; if (e.target.matches('input')) { q = e.target.value; box.querySelector('.ext-body').innerHTML = list(); if (window.lucide) lucide.createIcons(); } });
  box.addEventListener('click', e => {
    e.stopPropagation();
    const act = e.target.closest('[data-act]');
    if (act && forms) { if (variant !== 'window-filter') manage('all'); tab = 'skills'; filter = 'all'; justAdded = ''; forms.start(act.dataset.act); render();
      setTimeout(() => box.querySelector('.sf-input')?.focus(), 30); return; }
    const ft = e.target.closest('[data-form-cancel],[data-form-save],[data-form-install],[data-tpl],[data-example],[data-step],[data-quick]');
    if (ft && forms && forms.click(ft)) return;
    if (forms && forms.open && e.target.closest('[data-tab],[data-filter]')) forms.reset();
    const t = e.target.closest('[data-tab],[data-filter],[data-close],.ext-tog,.ext-connect,[data-manage]'); if (!t) return;
    if (t.dataset.tab) { tab = t.dataset.tab; q = ''; filter = 'all'; render(); return; }
    if (t.dataset.filter) { filter = t.dataset.filter; render(); return; }
    if (t.hasAttribute('data-close')) return open(false);
    if (t.hasAttribute('data-manage')) { manage(t.dataset.manage || 'all'); return; }
    const src = tab === 'plugins' ? PLUGINS : SKILLS, it = src[t.dataset.i];
    if (t.classList.contains('ext-connect')) { it.on = true; it.meta = 'connected just now'; }   // ponytail: fake connect, no OAuth yet
    else it.on = t.getAttribute('aria-checked') !== 'true';
    if (tab === 'plugins' && t.classList.contains('ext-tog') && !it.on) it.meta = undefined;
    if (variant === 'window-filter' || variant === 'popover') render(); else { box.querySelector('.ext-body').innerHTML = list(); if (window.lucide) lucide.createIcons(); badge(); }
  });
  // Shared with the prompt's + menu (/components/attach-menu.js): same lists, logos, and a way into the full page
  window.Extensions = {
    plugins: PLUGINS, skills: SKILLS, mark,
    manage(t = 'plugins', f = 'all') { tab = t; q = ''; if (box.hidden) open(true); if (variant !== 'window-filter' && variant !== 'page') manage(f); filter = f; render(); },
  };
  if (document.body.hasAttribute('data-ext-demo')) setTimeout(() => {
    open(true);
    const h = location.hash.slice(1);
    if (forms && (h === 'write' || h === 'install')) { if (variant !== 'window-filter') manage('all'); tab = 'skills'; forms.start(h); render(); }
  }, 300);   // playground pages start open
})();
