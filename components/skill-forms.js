// "Write a skill" and "Install from link" — three layouts, chosen by <body data-form-variant="inline|split|guided">.
// Plugged into components/extensions.js; always shown inside the Manage window (layout E).
window.SkillForms = ctx => {
  const V = document.body.dataset.formVariant || 'inline';
  const NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
  const TEMPLATES = {
    'Brand voice': { name: 'brand-voice', desc: "Writes headlines and buttons in the founder's voice. Use when writing or rewriting a page's copy.",
      body: "# Brand voice\n\nWrite every headline and button in the founder's voice:\n\n- Short, plain sentences. No \"unlock\", \"elevate\" or \"seamless\".\n- Speak to one reader as \"you\".\n- End each section with one clear next step." },
    'Layout rules': { name: 'layout-rules', desc: 'Keeps spacing and grids consistent. Use when building or editing page sections.',
      body: '# Layout rules\n\n- 8px spacing scale only.\n- Max content width 1120px.\n- One primary button per section.' },
    'Blank': { name: '', desc: '', body: '' },
  };
  const POPULAR = [
    ['benjitaylor/skills', 'stageshow-pro', 'Polished product mockups and feature shots'],
    ['anthropics/skills', 'frontend-design', 'Distinctive, production-grade UI'],
    ['iart-ai/webgl-animation-skills', 'shader-glsl', 'Animated WebGL backgrounds'],
  ];
  let f = null;   // { kind: 'write'|'install', step, d: { name, desc, body }, src }

  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const valid = {
    name: () => NAME_RE.test(f.d.name),
    desc: () => f.d.desc.trim().length >= 10 && f.d.desc.length <= 200,
    body: () => f.d.body.trim().length >= 20,
  };
  const canSave = () => valid.name() && valid.desc() && valid.body();
  function parse(s) {   // npx skills add X · owner/repo · github URL · any https URL
    s = s.trim().replace(/^npx\s+skills\s+add\s+/, '');
    let m = s.match(/^(?:https?:\/\/github\.com\/)?([\w.-]+)\/([\w.-]+)(?:\/tree\/[^/]+\/(?:skills\/)?([\w.-]+))?\/?$/);
    if (m) return { kind: 'GitHub', repo: `${m[1]}/${m[2]}`, name: (m[3] || m[2]).toLowerCase(), src: `github.com/${m[1]}/${m[2]}` };
    m = s.match(/^https?:\/\/([^/]+)(\/.*)?$/);
    if (m) { const seg = (m[2] || '').split('/').filter(Boolean).pop() || m[1].split('.')[0]; return { kind: 'Website', name: seg.replace(/\.md$/i, '').toLowerCase(), src: m[1] }; }
    return null;
  }
  const field = (label, hint, ctl, key) => `<label class="sf-field${key ? ` sf-f-${key}` : ''}"><span class="sf-label">${label}</span>${ctl}${hint ? `<span class="sf-hint">${hint}</span>` : ''}</label>`;
  const nameCtl = () => field('Name', 'Lowercase words joined by hyphens, like brand-voice.', `<input class="sf-input mono" data-field="name" value="${esc(f.d.name)}" placeholder="brand-voice" spellcheck="false" />`, 'name');
  const descCtl = () => field('When to use it', `<span>The AI reads only this line to decide when to use the skill.</span><span class="sf-count">${f.d.desc.length}/200</span>`,
    `<textarea class="sf-input" rows="2" data-field="desc" maxlength="200" placeholder="What it's for and when to use it, in one line.">${esc(f.d.desc)}</textarea>`, 'desc');
  const bodyCtl = (tall) => field('Instructions', 'Markdown. What the AI should do once it uses the skill.',
    `<textarea rows="6" class="sf-input mono${tall ? ' tall' : ''}" data-field="body" placeholder="# Skill name&#10;&#10;- What to do…">${esc(f.d.body)}</textarea>`, 'body');
  const templates = () => `<div class="sf-templates"><span class="sf-label">Start from</span><div>${Object.keys(TEMPLATES).map(k => `<button class="sf-chip" data-tpl="${k}">${k}</button>`).join('')}</div></div>`;
  const preview = () => `<div class="sf-preview"><span class="sf-label">Preview in your list</span>${ctx.row({ name: f.d.name || 'skill-name', desc: f.d.desc || 'What it does and when to use it', on: true })}</div>`;
  const head = (title, sub) => `<div class="sf-head"><button class="sf-back" data-form-cancel><i data-lucide="arrow-left"></i>Skills</button>${ctx.X}<h3>${title}</h3><p>${sub}</p></div>`;
  const foot = (primary, label) => `<div class="ext-foot"><button class="ext-btn ghost" data-form-cancel>Cancel</button><button class="ext-btn primary" ${primary} ${canDo() ? '' : 'disabled'}>${label}</button></div>`;
  const canDo = () => f.kind === 'write' ? canSave() : !!parse(f.src || '');

  // ---- Write ----
  function writeHtml() {
    const sub = 'One instruction file the AI follows when a request calls for it.';
    if (V === 'split') return `${head('Write a skill', sub)}
      <div class="sf-body sf-split"><div class="sf-col">${nameCtl()}${descCtl()}${templates()}</div><div class="sf-col sf-editor">
        <div class="sf-toolbar"><span class="sf-label">Instructions</span><span class="sf-hint">Markdown</span><span class="sf-count">${f.d.body.split('\n').length} line${f.d.body.split('\n').length>1?'s':''}</span></div>
        <textarea class="sf-input mono tall" data-field="body" placeholder="# Skill name&#10;&#10;- What to do…">${esc(f.d.body)}</textarea></div></div>${foot('data-form-save', 'Save skill')}`;
    if (V === 'guided') {
      const steps = ['Name', 'Instructions', 'Review'];
      const bar = `<ol class="sf-steps">${steps.map((s, i) => `<li class="${i < f.step ? 'done' : i === f.step ? 'on' : ''}"><span>${i < f.step ? '✓' : i + 1}</span>${s}</li>`).join('')}</ol>`;
      const body = f.step === 0 ? nameCtl() + descCtl()
        : f.step === 1 ? templates() + bodyCtl(true)
        : `${preview()}<div class="sf-review"><span class="sf-label">Instructions</span><pre>${esc(f.d.body)}</pre></div>`;
      const ok = f.step === 0 ? valid.name() && valid.desc() : f.step === 1 ? valid.body() : canSave();
      return `${head('Write a skill', sub)}${bar}<div class="sf-body">${body}</div>
        <div class="ext-foot">${f.step ? '<button class="ext-btn ghost" data-step="-1">Back</button>' : '<button class="ext-btn ghost" data-form-cancel>Cancel</button>'}
        ${f.step < 2 ? `<button class="ext-btn primary" data-step="1" ${ok ? '' : 'disabled'}>Continue</button>` : `<button class="ext-btn primary" data-form-save ${ok ? '' : 'disabled'}>Save skill</button>`}</div>`;
    }
    return `${head('Write a skill', sub)}<div class="sf-body">${nameCtl()}${descCtl()}${bodyCtl(false)}${preview()}</div>${foot('data-form-save', 'Save skill')}`;
  }

  // ---- Install ----
  function detected() {
    const p = parse(f.src || '');
    if (!f.src) return '';
    if (!p) return `<div class="sf-detect bad"><i data-lucide="circle-alert"></i>Paste a GitHub link, owner/repo, an npx command or a site link.</div>`;
    return `<div class="sf-detect"><span class="ext-tile"><i data-lucide="sparkle"></i></span><div class="ext-txt"><div class="ext-name">${esc(p.name)}</div><div class="ext-desc">From ${p.kind} · ${esc(p.src)}</div></div><span class="sf-found"><i data-lucide="check"></i>Found</span></div>`;
  }
  const srcInput = () => `<input class="sf-input mono" data-field="src" value="${esc(f.src || '')}" placeholder="owner/repo, a GitHub link, npx skills add … or a site link" spellcheck="false" />`;
  const formats = () => `<div class="sf-formats"><span class="sf-label">Works with</span>${['benjitaylor/skills', 'https://github.com/anthropics/skills', 'npx skills add iart-ai/webgl-animation-skills'].map(x => `<button class="sf-chip mono" data-example="${x}">${x}</button>`).join('')}</div>`;
  function installHtml() {
    if (V === 'split') return null;   // rendered as a sheet over the list (see sheet())
    if (V === 'guided') return null;  // rendered as a dialog over the list (see dialog())
    return `${head('Install a skill', 'Add a skill someone else wrote. Paste where it lives and we’ll find it.')}
      <div class="sf-body">${field('Source', '', srcInput())}<div class="sf-detect-slot">${detected()}</div>${formats()}</div>${foot('data-form-install', 'Install skill')}`;
  }
  const sheet = () => `<div class="sf-sheet"><div class="sf-sheet-row">${srcInput()}<button class="ext-btn primary" data-form-install ${canDo() ? '' : 'disabled'}>Install</button><button class="ext-x" data-form-cancel aria-label="Close"><i data-lucide="x"></i></button></div>
      <div class="sf-detect-slot">${detected()}</div>
      <div class="sf-popular"><span class="sf-label">Popular skills</span>${POPULAR.map(([repo, n, d]) => `<div class="ext-row"><span class="ext-tile"><i data-lucide="sparkle"></i></span><div class="ext-txt"><div class="ext-name">${n}</div><div class="ext-desc">${d} · ${repo}</div></div><button class="ext-connect" data-quick="${repo}" data-qname="${n}" data-qdesc="${d}">Install</button></div>`).join('')}</div></div>`;
  const dialog = () => `<div class="sf-dialog-scrim" data-form-cancel></div><div class="sf-dialog" role="dialog" aria-label="Install a skill">
      <h3>Install a skill</h3><p>Paste where the skill lives. You’ll see what we found before installing.</p>
      ${srcInput()}<div class="sf-detect-slot">${detected()}</div>
      <div class="sf-dialog-actions"><button class="ext-btn ghost" data-form-cancel>Cancel</button><button class="ext-btn primary" data-form-install ${canDo() ? '' : 'disabled'}>Install skill</button></div></div>`;

  function sync(e) {   // update dependent bits without re-rendering (keeps focus and caret)
    const box = e.target.closest('.ext');
    const set = (sel, html) => { const el = box.querySelector(sel); if (el) el.innerHTML = html; };
    if (f.kind === 'write') {
      box.querySelector('.sf-f-name')?.classList.toggle('err', !!f.d.name && !valid.name());
      set('.sf-f-desc .sf-count', `${f.d.desc.length}/200`);
      set('.sf-toolbar .sf-count', `${f.d.body.split('\n').length} line${f.d.body.split('\n').length>1?'s':''}`);
      const pv = box.querySelector('.sf-preview'); if (pv) pv.outerHTML = preview();
    } else set('.sf-detect-slot', detected());
    box.querySelectorAll('[data-form-save],[data-form-install],[data-step="1"]').forEach(b => {
      b.disabled = b.dataset.step ? !(f.step === 0 ? valid.name() && valid.desc() : valid.body()) : !canDo();
    });
    if (window.lucide) lucide.createIcons();
  }
  function add(skill) { ctx.skills.push({ ...skill, on: true }); f = null; ctx.done(skill.name); }

  return {
    get open() { return !!f; },
    reset() { f = null; },
    get kind() { return f && f.kind; },
    start(kind) { f = { kind, step: 0, d: { name: '', desc: '', body: '' }, src: '' }; },
    main() { return f.kind === 'write' ? writeHtml() : installHtml(); },        // replaces the list (null = keep list)
    overlay() { return f && f.kind === 'install' ? (V === 'split' ? { top: sheet() } : V === 'guided' ? { over: dialog() } : null) : null; },
    input(e) { const k = e.target.dataset.field; if (!k || !f) return false; if (k === 'src') f.src = e.target.value; else f.d[k] = e.target.value; sync(e); return true; },
    click(t) {
      if (!f) return false;
      if (t.dataset.formCancel !== undefined) { f = null; ctx.done(); return true; }
      if (t.dataset.tpl) { Object.assign(f.d, TEMPLATES[t.dataset.tpl]); ctx.rerender(); return true; }
      if (t.dataset.example) { f.src = t.dataset.example; ctx.rerender(); return true; }
      if (t.dataset.step) { f.step = Math.max(0, Math.min(2, f.step + +t.dataset.step)); ctx.rerender(); return true; }
      if (t.dataset.formSave !== undefined && canSave()) { add({ name: f.d.name, desc: f.d.desc, meta: 'Written by you' }); return true; }
      if (t.dataset.formInstall !== undefined) { const p = parse(f.src); if (p) add({ name: p.name, desc: `Installed from ${p.src}`, meta: p.src }); return true; }
      if (t.dataset.quick) { add({ name: t.dataset.qname, desc: t.dataset.qdesc, meta: t.dataset.quick }); return true; }
      return false;
    },
  };
};
