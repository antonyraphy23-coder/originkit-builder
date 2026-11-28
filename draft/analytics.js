// Analytics page (/draft/analytics/): insights with "Fix with agent", metrics with trends, chart with compare,
// pages / sources / countries / devices, goals & funnel, site health. Charts are plain SVG.
// ponytail: sample data for one published site; real numbers come from the site's analytics endpoint.
(() => {
  const body = document.getElementById('an-body'); if (!body) return;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const RANGES = { '7d': { k: 1, days: 7, label: 'Last 7 days' }, '30d': { k: 4.1, days: 30, label: 'Last 30 days' },
    '90d': { k: 11.6, days: 90, label: 'Last 90 days' }, '12m': { k: 44, days: 12, label: 'Last 12 months', months: true } };
  let range = '7d', metric = 'visitors';

  // seeded series so the charts look real but stay stable
  const series = (n, base, seed) => [...Array(n)].map((_, i) => Math.round(base * (1 + .28 * Math.sin(i * 1.3 + seed) + .12 * Math.sin(i * .37 + seed * 2))));
  const METRICS = {
    visitors:  { label: 'Visitors', v: 2481, d: +12, fmt: n => n.toLocaleString(), base: 354 },
    pageviews: { label: 'Pageviews', v: 7906, d: +8, fmt: n => n.toLocaleString(), base: 1129 },
    bounce:    { label: 'Bounce rate', v: 41, d: -3, fmt: n => n + '%', base: 41, rate: true, lowerIsBetter: true },
    time:      { label: 'Avg. time', v: 112, d: +6, fmt: n => `${Math.floor(n / 60)}m ${String(n % 60).padStart(2, '0')}s`, base: 112, rate: true },
    conv:      { label: 'Conversions', v: 184, d: +21, fmt: n => n.toLocaleString(), base: 26, sub: '7.4% rate' },
  };
  const INSIGHTS = [
    { icon: 'mouse-pointer-click', tone: 'warn', title: 'Pricing CTA sits below the fold on mobile', text: '64% of mobile visitors leave /pricing before reaching “Start free”.',
      fix: 'Move the “Start free” button on /pricing above the fold on mobile.' },
    { icon: 'trending-up', tone: 'good', title: 'Hacker News sent 38% of this week’s visitors', text: 'They read 2.4 pages on average — your best source this week.',
      fix: 'Add a short “Built for developers” section to the home page for visitors from Hacker News.' },
    { icon: 'gauge', tone: 'warn', title: 'Hero image slows the first load', text: 'LCP is 3.1s on mobile for /. A lighter image would bring it under 2.5s.',
      fix: 'Compress the hero image on the home page and lazy-load the gallery below it.' },
  ];
  const PAGES = [['/', 1820], ['/pricing', 940], ['/features', 612], ['/blog/launch-week', 388], ['/about', 201], ['/contact', 156]];
  const HOSTS = [['this-footer-section.originkit.site', 2210], ['www.footer.studio', 271]];
  const REFS = [['news.ycombinator.com', 942, 'hacker-news'], ['Direct', 610], ['google.com', 402, 'google'], ['x.com', 233], ['linkedin.com', 140], ['producthunt.com', 98]];
  const CAMPAIGNS = [['launch-week', 512], ['newsletter-nov', 204], ['spring-promo', 61]];
  const UTM = [['utm_source=hn', 512], ['utm_source=newsletter', 204], ['utm_medium=social', 133]];
  const COUNTRIES = [['🇺🇸', 'United States', 812], ['🇮🇳', 'India', 431], ['🇬🇧', 'United Kingdom', 288], ['🇩🇪', 'Germany', 204], ['🇨🇦', 'Canada', 151]];
  const DEVICES = [['monitor', 'Desktop', 58], ['smartphone', 'Mobile', 38], ['tablet', 'Tablet', 4]];
  const BROWSERS = [['Chrome', 61], ['Safari', 24], ['Firefox', 8], ['Edge', 7]];
  const GOALS = [['Clicked “Start free”', 'Button · /pricing', 184, 7.4], ['Submitted contact form', 'Form · /contact', 41, 1.7], ['Clicked “Book a demo”', 'Button · /', 29, 1.2]];
  const FUNNEL = [['Visited home', 2481], ['Viewed pricing', 940], ['Clicked “Start free”', 184], ['Finished sign-up', 121]];
  const VITALS = [['LCP', 'Largest contentful paint', '1.8s', 'good'], ['INP', 'Interaction to next paint', '120ms', 'good'], ['CLS', 'Layout shift', '0.02', 'good'], ['LCP · mobile', 'On /', '3.1s', 'warn']];
  const SEO = [['warn', '3 images on /features have no alt text', 'Add alt text to the 3 images on /features that are missing it.'],
    ['warn', 'Meta description on /pricing is 192 characters (aim for under 160)', 'Shorten the meta description on /pricing to under 160 characters.'],
    ['bad', '/old-blog returns 404 (12 visits this week)', 'Redirect /old-blog to /blog.'], ['good', 'Every page has a title and one H1', '']];

  const k = () => RANGES[range].k;
  const scaled = (n, m) => m.rate ? n : Math.round(n * k());
  const pctBar = (v, max) => `<span class="an-fillbar" style="width:${Math.max(4, v / max * 100)}%"></span>`;
  const trend = (d, lower) => { const good = lower ? d < 0 : d > 0; return `<span class="an-delta ${good ? 'up' : 'down'}"><i data-lucide="${d > 0 ? 'arrow-up-right' : 'arrow-down-right'}"></i>${Math.abs(d)}%</span>`; };

  function spark(vals, w = 96, h = 28) {
    const max = Math.max(...vals), min = Math.min(...vals), sx = w / (vals.length - 1), sy = v => h - 2 - (v - min) / (max - min || 1) * (h - 4);
    return `<svg class="an-spark" viewBox="0 0 ${w} ${h}" aria-hidden="true"><polyline points="${vals.map((v, i) => `${(i * sx).toFixed(1)},${sy(v).toFixed(1)}`).join(' ')}"/></svg>`;
  }
  function chart(m) {
    const R = RANGES[range], n = R.months ? 12 : R.days, W = 860, H = 240, P = { l: 40, r: 8, t: 12, b: 26 };
    const cur = series(n, m.base * (R.months ? 30 : 1), 1.1), prev = series(n, m.base * (R.months ? 30 : 1) * .88, 2.3);
    const max = Math.max(...cur, ...prev) * 1.1, x = i => P.l + i * (W - P.l - P.r) / (n - 1), y = v => P.t + (1 - v / max) * (H - P.t - P.b);
    const line = arr => arr.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
    const ticks = [0, .5, 1].map(t => Math.round(max * t));
    const today = new Date(); const lab = i => { const d = new Date(today); if (R.months) { d.setMonth(d.getMonth() - (n - 1 - i)); return d.toLocaleString('en', { month: 'short' }); } d.setDate(d.getDate() - (n - 1 - i)); return d.toLocaleString('en', { month: 'short', day: 'numeric' }); };
    const every = Math.ceil(n / 7);
    return `<svg class="an-chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="${m.label} over ${R.label.toLowerCase()}">
      ${ticks.map(t => `<line class="grid" x1="${P.l}" x2="${W - P.r}" y1="${y(t)}" y2="${y(t)}"/><text class="ax" x="${P.l - 8}" y="${y(t) + 4}" text-anchor="end">${m.rate ? m.fmt(Math.round(t / (R.months ? 30 : 1))) : t.toLocaleString()}</text>`).join('')}
      <polygon class="area" points="${P.l},${H - P.b} ${line(cur)} ${W - P.r},${H - P.b}"/>
      ${document.getElementById('an-compare')?.checked ? `<polyline class="prev" points="${line(prev)}"/>` : ''}
      <polyline class="cur" points="${line(cur)}"/>
      ${cur.map((_, i) => i % every === 0 || i === n - 1 ? `<text class="ax" x="${x(i)}" y="${H - 6}" text-anchor="middle">${lab(i)}</text>` : '').join('')}
    </svg>`;
  }
  const tabs = (id, list) => `<div class="an-tabs" role="tablist">${list.map(([k2, t], i) => `<button role="tab" data-tab="${id}:${k2}" aria-selected="${i === 0}">${t}</button>`).join('')}</div>`;
  const rows = (items, fmt = r => [esc(r[0]), r[1]]) => { const max = Math.max(...items.map(r => fmt(r)[1])); return `<ul class="an-rows">${items.map(r => { const [name, v] = fmt(r); return `<li>${pctBar(v, max)}<span class="n">${name}</span><span class="v">${Math.round(v * k()).toLocaleString()}</span></li>`; }).join('')}</ul>`; };
  const fixBtn = text => text ? `<button class="an-fix" type="button" data-fix="${esc(text)}"><i data-lucide="sparkles"></i>Fix with agent</button>` : '';

  function render() {
    const R = RANGES[range], m = METRICS[metric];
    body.innerHTML = `
      <section class="an-insights" aria-label="Insights">
        ${INSIGHTS.map(i => `<article class="an-insight ${i.tone}"><span class="an-ic"><i data-lucide="${i.icon}"></i></span>
          <div><b>${i.title}</b><p>${i.text}</p></div>${fixBtn(i.fix)}</article>`).join('')}
      </section>

      <section class="an-metrics" aria-label="Key metrics">
        ${Object.entries(METRICS).map(([id, x]) => `<button class="an-metric${id === metric ? ' on' : ''}" data-metric="${id}" aria-pressed="${id === metric}">
          <span class="l">${x.label}</span><span class="val">${x.fmt(scaled(x.v, x))}</span>
          <span class="foot">${trend(x.d, x.lowerIsBetter)}${x.sub ? `<span class="sub">${x.sub}</span>` : '<span class="sub">vs previous</span>'}</span>
          ${spark(series(14, x.base, id.length))}</button>`).join('')}
      </section>

      <section class="an-card an-main"><header><b>${m.label}</b><span class="an-legend"><i class="cur"></i>${R.label}${document.getElementById('an-compare')?.checked ? '<i class="prev"></i>Previous period' : ''}</span></header>${chart(m)}</section>

      <div class="an-two">
        <section class="an-card">${tabs('pages', [['pages', 'Pages'], ['hosts', 'Hostnames']])}<span class="an-col">Visitors</span>
          <div data-pane="pages:pages">${rows(PAGES)}</div><div data-pane="pages:hosts" hidden>${rows(HOSTS)}</div></section>
        <section class="an-card">${tabs('src', [['ref', 'Referrers'], ['camp', 'Campaigns'], ['utm', 'UTM']])}<span class="an-col">Visitors</span>
          <div data-pane="src:ref">${rows(REFS)}</div><div data-pane="src:camp" hidden>${rows(CAMPAIGNS)}</div><div data-pane="src:utm" hidden>${rows(UTM)}</div></section>
      </div>

      <div class="an-two">
        <section class="an-card"><header><b>Countries</b><span class="an-col">Visitors</span></header>${rows(COUNTRIES, r => [`<span class="flag">${r[0]}</span>${esc(r[1])}`, r[2]])}</section>
        <section class="an-card"><header><b>Devices</b><span class="an-col">Share</span></header>
          <div class="an-devices">${DEVICES.map(([ic, t, p]) => `<div class="an-dev"><i data-lucide="${ic}"></i><b>${p}%</b><span>${t}</span></div>`).join('')}</div>
          <ul class="an-rows compact">${BROWSERS.map(([t, p]) => `<li>${pctBar(p, 100)}<span class="n">${t}</span><span class="v">${p}%</span></li>`).join('')}</ul></section>
      </div>

      <section class="an-card an-goals"><header><b>Goals &amp; funnel</b><button class="an-btn" type="button" data-pick><i data-lucide="crosshair"></i>Add goal from the page</button></header>
        <div class="an-goalgrid">
          <ul class="an-goallist">${GOALS.map(([t, w, n, r]) => `<li><span class="gi"><i data-lucide="target"></i></span><div><b>${t}</b><span>${w}</span></div><em>${Math.round(n * k()).toLocaleString()}</em><span class="rate">${r}%</span></li>`).join('')}</ul>
          <div class="an-funnel" aria-label="Sign-up funnel">${FUNNEL.map(([t, n], i) => { const pct = Math.round(n / FUNNEL[0][1] * 100), drop = i ? Math.round((1 - n / FUNNEL[i - 1][1]) * 100) : 0;
            return `<div class="step"><div class="bar" style="--h:${pct}%"><span></span></div><b>${Math.round(n * k()).toLocaleString()}</b><span>${t}</span>${i ? `<em>−${drop}%</em>` : '<em class="first">100%</em>'}</div>`; }).join('')}</div>
        </div></section>

      <section class="an-card an-health"><header><b>Site health</b><span class="an-score"><b>94</b> performance</span></header>
        <div class="an-vitals">${VITALS.map(([t, d, v, s]) => `<div class="an-vital ${s}"><span class="l">${t}</span><b>${v}</b><span class="d">${d}</span></div>`).join('')}</div>
        <ul class="an-checks">${SEO.map(([s, t, fix]) => `<li class="${s}"><i data-lucide="${s === 'good' ? 'circle-check' : s === 'bad' ? 'circle-x' : 'triangle-alert'}"></i><span>${t}</span>${fixBtn(fix)}</li>`).join('')}</ul></section>`;
    window.lucide?.createIcons();
  }

  // send a request to the chat: the agent makes the change on a draft
  const composer = document.querySelector('.chat .composer textarea');
  const ask = text => { if (!composer) return; composer.value = text; composer.focus(); composer.closest('.composer')?.classList.add('is-filled'); };   // ponytail: fills the prompt; sending + applying comes with the agent connection

  body.addEventListener('click', e => {
    const fix = e.target.closest('[data-fix]'); if (fix) return ask(fix.dataset.fix);
    const mt = e.target.closest('[data-metric]'); if (mt) { metric = mt.dataset.metric; return render(); }
    const tb = e.target.closest('[data-tab]'); if (tb) { const [grp] = tb.dataset.tab.split(':');
      tb.parentElement.querySelectorAll('[data-tab]').forEach(b => b.setAttribute('aria-selected', b === tb));
      tb.closest('.an-card').querySelectorAll(`[data-pane^="${grp}:"]`).forEach(p => { p.hidden = p.dataset.pane !== tb.dataset.tab; }); return; }
    if (e.target.closest('[data-pick]')) ask('Track a new goal: let me pick the element on the page.');
  });
  document.querySelector('.an-range')?.addEventListener('click', e => { const b = e.target.closest('[data-range]'); if (!b) return; range = b.dataset.range;
    b.parentElement.querySelectorAll('[data-range]').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); }); render(); });
  document.getElementById('an-compare')?.addEventListener('change', render);
  document.querySelector('.an-sugs')?.addEventListener('click', e => { const b = e.target.closest('[data-ask]'); if (b) ask(b.dataset.ask); });
  // live visitors drift a little
  const online = document.getElementById('an-online'); setInterval(() => { if (online) online.textContent = 2 + Math.round(Math.random() * 3); }, 6000);
  render();
})();
