// Color audit for the elevation rule (see /ds/tokens.css and /design-system/audit/).
// window.auditColors(doc) → list of problems in that document's current state:
//   rest  — a filled control on the same grey as the surface behind it, with no border to separate it
//   hover — a :hover background that lands on the surface's own grey: invisible hover, or a
//           filled control that melts into its surface when hovered
(() => {
  const rgb = s => { const m = s && s.match(/[\d.]+/g); return m ? { r: +m[0], g: +m[1], b: +m[2], a: m[3] === undefined ? 1 : +m[3] } : null; };
  const lum = c => 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
  const hex = c => '#' + [c.r, c.g, c.b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
  const MIN = 5;   // ~one token step; anything closer reads as the same grey
  const CONTROLS = 'button, input:not([type=hidden]):not([type=file]):not([type=range]), select, textarea, [role=switch], [role=tab], [role=menuitem], .ext-tile, .am-tile, .am-chip, .ext-count, .status';

  window.auditColors = function (doc = document) {
    const w = doc.defaultView, out = [];
    const visible = el => { if (el.closest('[hidden]')) return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
    const surface = el => { for (let e = el; e; e = e.parentElement) { const c = rgb(w.getComputedStyle(e).backgroundColor); if (c && c.a > 0.5) return c; } return { r: 0, g: 0, b: 0, a: 1 }; };
    const name = el => (el.id ? '#' + el.id : '') + (typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : el.tagName.toLowerCase());
    const label = el => (el.getAttribute('aria-label') || el.textContent || el.placeholder || '').trim().replace(/\s+/g, ' ').slice(0, 24);

    // 1 · at rest
    doc.querySelectorAll(CONTROLS).forEach(el => {
      if (!visible(el)) return;
      const cs = w.getComputedStyle(el), own = rgb(cs.backgroundColor); if (!own || own.a < 0.5) return;
      const back = surface(el.parentElement), d = Math.abs(lum(own) - lum(back));
      const bc = rgb(cs.borderTopColor), bd = parseFloat(cs.borderTopWidth) > 0 && bc && bc.a > 0.3 ? Math.abs(lum(bc) - lum(back)) : 0;
      if (d < MIN && bd < 10) out.push({ kind: 'rest', el: name(el), text: label(el), fill: hex(own), on: hex(back) });
    });

    // 2 · on hover — copy every :hover rule onto a temporary class so the real cascade decides
    //     which background wins, then compare it with what the element shows at rest
    const rules = [];
    const walk = list => [...list].forEach(r => { if (r.cssRules && !r.selectorText) walk(r.cssRules); else if (r.selectorText && r.selectorText.includes(':hover') && (r.style.backgroundColor || r.style.background)) rules.push(r); });
    [...doc.styleSheets].forEach(s => { try { walk(s.cssRules); } catch (e) { /* cross-origin sheet (fonts) */ } });
    const sim = doc.createElement('style'), targets = new Set();
    sim.textContent = rules.map(r => r.cssText.replace(/:hover/g, '.au-hover')).join('\n');
    rules.forEach(r => r.selectorText.split(',').filter(x => x.includes(':hover')).forEach(sel => {
      const base = sel.replace(/:hover/g, '').replace(/::?(after|before)\b.*$/, '').trim();
      try { doc.querySelectorAll(base).forEach(el => visible(el) && targets.add(el)); } catch (e) { /* selector the engine can't query */ }
    }));
    doc.head.appendChild(sim);
    targets.forEach(el => {
      const rest = rgb(w.getComputedStyle(el).backgroundColor);
      el.classList.add('au-hover'); const hov = rgb(w.getComputedStyle(el).backgroundColor); el.classList.remove('au-hover');
      if (!hov || hov.a < 0.5) return;
      const back = surface(el.parentElement), filled = rest && rest.a > 0.5;
      if (Math.abs(lum(hov) - lum(back)) >= MIN) return;                       // hover differs from the surface: visible
      if (filled && Math.abs(lum(rest) - lum(back)) < MIN) return;             // already flagged at rest, if at all
      // unfilled: the hover shows nothing · filled: the control melts into its surface on hover
      out.push({ kind: 'hover', el: name(el), text: label(el), fill: hex(hov), on: hex(back) });
    });
    sim.remove();
    return out;
  };
})();
