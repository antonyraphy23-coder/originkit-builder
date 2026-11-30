// Analytics "Explore" variations (bklit-style charts you can touch), all greyscale on the --viz-* ramp in tokens.css.
//   overview  scrub cards · timeline · map · flow + heatmap (one scrolling column)
//   map       the map is the hero; a daily bar scrubber drives it; stats sit on top
//   bento     everything on one screen in tiles, no scrolling
// Shared state: `day` (hovered / scrubbed day, null = all 30 days) drives the timeline, the map and the readouts.
// ponytail: sample numbers and a hand-drawn 5° coastline; hand-rolled SVG, no chart lib.
import { useState } from 'react';
import { ArrowUpRight, ArrowDownRight, File } from 'lucide-react';

// ── data ──────────────────────────────────────────────────────────────────────
// 30 days of Nov 2026 (Nov 1 is a Sunday). Published on the 26th.
const DAYS = Array.from({ length: 30 }, (_, i) => {
  const d = i + 1, wk = i % 7 === 0 || i % 7 === 6;
  const v = d < 26 ? Math.round(1 + 2 * Math.abs(Math.sin(i / 2.7)) + (wk ? 0 : 1)) : [9, 5, 4, 6, 7][d - 26];
  return { d, label: `Nov ${d}`, wk, v };
});
const PUBLISHED = 26, LAST = DAYS.length - 1;
const TOTAL = DAYS.reduce((a, d) => a + d.v, 0);
const SHADES = ['var(--viz-6)', 'var(--viz-5)', 'var(--viz-4)', 'var(--viz-3)', 'var(--viz-2)', 'var(--viz-1)'];
const shade = t => SHADES[Math.max(0, Math.min(5, Math.round(t * 5)))];   // 0..1 → ink step
const line = pts => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const dayLabel = day => (day == null ? 'Last 30 days' : DAYS[day].label);
const scrubIndex = (e, n, W, pl = 0) => {   // pointer x → nearest index on an n-point x axis in a W-wide viewBox
  const r = e.currentTarget.getBoundingClientRect();
  return Math.max(0, Math.min(n - 1, Math.round((((e.clientX - r.left) / r.width) * W - pl) / ((W - pl * 2) / (n - 1)))));
};

// ── stat card: the number follows the pointer along its sparkline ─────────────
function Delta({ v }) {
  const up = v >= 0;
  return <em className={`ex-delta ${up ? 'up' : 'down'}`} data-tip="vs previous 30 days" data-tip-side="top">{up ? <ArrowUpRight /> : <ArrowDownRight />}{Math.abs(v)}%</em>;
}
function Scrub({ label, values, total, fmt = v => v, delta, area, day, setDay, h = 56 }) {
  const W = 240, max = Math.max(...values, 1);
  const pts = values.map((v, k) => [(k / (values.length - 1)) * W, h - 4 - (v / max) * (h - 10)]);
  return (
    <section className="ex-card ex-scrub">
      <header><span>{label}</span><Delta v={delta} /></header>
      <strong>{day == null ? total : fmt(values[day])}</strong>
      <span className="ex-when">{dayLabel(day)}</span>
      <svg viewBox={`0 0 ${W} ${h}`} preserveAspectRatio="none" style={{ height: h }} aria-hidden="true"
        onPointerMove={e => setDay(scrubIndex(e, values.length, W))} onPointerLeave={() => setDay(null)}>
        {area && <path d={`${line(pts)} L${W},${h} L0,${h} Z`} className="ex-area" />}
        <path d={line(pts)} className="ex-line" />
        {day != null && <><line x1={pts[day][0]} x2={pts[day][0]} y1="0" y2={h} className="ex-cross" /><circle cx={pts[day][0]} cy={pts[day][1]} r="3.5" className="ex-dot" /></>}
      </svg>
    </section>
  );
}
const SERIES = {
  views: DAYS.map(d => Math.round(d.v * 2.3)),
  time: DAYS.map((_, i) => 62 + Math.round(10 * Math.sin(i / 3)) + (i >= 25 ? 14 : 0)),
};
const fmtTime = s => `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, '0')}s`;
function Stats({ day, setDay, only }) {
  const all = [
    ['visitors', <Scrub key="v" label="Visitors" values={DAYS.map(d => d.v)} total={TOTAL} delta={42.8} area day={day} setDay={setDay} />],
    ['views', <Scrub key="p" label="Page views" values={SERIES.views} total={Math.round(TOTAL * 2.3)} delta={38.1} day={day} setDay={setDay} />],
    ['time', <Scrub key="t" label="Avg. time on site" values={SERIES.time} total="1m 12s" fmt={fmtTime} delta={-6.4} day={day} setDay={setDay} />],
  ];
  return all.filter(([k]) => !only || only.includes(k)).map(([, el]) => el);
}

// ── timeline: weekend bands, Published marker, trend line; line or daily bars ──
function Timeline({ day, setDay, h = 240, bars = false, title = 'Visitors', compact }) {
  const W = 1000, pl = 10, pb = 2, top = 10, n = DAYS.length;
  const x = k => pl + (k / (n - 1)) * (W - pl * 2), y = v => h - pb - (v / top) * (h - pb - 14);
  const step = (W - pl * 2) / (n - 1), pts = DAYS.map((d, k) => [x(k), y(d.v)]);
  const mx = (n - 1) / 2, my = TOTAL / n;
  const b = DAYS.reduce((a, d, k) => a + (k - mx) * (d.v - my), 0) / DAYS.reduce((a, _, k) => a + (k - mx) ** 2, 0);
  const cur = day ?? LAST, d = DAYS[cur];
  return (
    <section className={`ex-card ex-time${compact ? ' compact' : ''}`}>
      <header>
        <b>{title}</b>
        <span className="ex-read"><strong>{d.v}</strong> on {d.label}{d.d === PUBLISHED ? ' · published' : d.wk ? ' · weekend' : ''}</span>
        <span className="ex-legend"><i className="lg-band" />Weekends<i className="lg-trend" />Trend<i className="lg-mark" />Published</span>
      </header>
      <svg viewBox={`0 0 ${W} ${h}`} preserveAspectRatio="none" style={{ height: h }} role="img" aria-label="Visitors per day, last 30 days"
        onPointerMove={e => setDay(scrubIndex(e, n, W, pl))} onPointerLeave={() => setDay(null)}>
        <defs><linearGradient id="ex-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: 'var(--viz-1)', stopOpacity: .16 }} /><stop offset="1" style={{ stopColor: 'var(--viz-1)', stopOpacity: 0 }} /></linearGradient></defs>
        {DAYS.map((dd, k) => dd.wk && <rect key={k} x={x(k) - step / 2} width={step} y="0" height={h - pb} className="ex-band" />)}
        {[0, 5, 10].map(t => <line key={t} x1={pl} x2={W - pl} y1={y(t)} y2={y(t)} className="ex-grid" />)}
        {bars
          ? DAYS.map((dd, k) => <rect key={k} x={x(k) - step * .32} width={step * .64} y={y(dd.v)} height={h - pb - y(dd.v)} rx="2"
              className={`ex-bar${k === cur ? ' on' : ''}${dd.d === PUBLISHED ? ' pub' : ''}`} />)
          : <><path d={`${line(pts)} L${x(n - 1)},${h - pb} L${x(0)},${h - pb} Z`} fill="url(#ex-fade)" /><path d={line(pts)} className="ex-line" /></>}
        <line x1={x(0)} x2={x(n - 1)} y1={y(my - b * mx)} y2={y(my + b * mx)} className="ex-trend" />
        <line x1={x(PUBLISHED - 1)} x2={x(PUBLISHED - 1)} y1="4" y2={h - pb} className="ex-mark" />
        {day != null && !bars && <line x1={pts[day][0]} x2={pts[day][0]} y1="0" y2={h - pb} className="ex-cross" />}
        {!bars && <circle cx={pts[cur][0]} cy={pts[cur][1]} r="4.5" className="ex-dot" />}
      </svg>
      {/* dates as HTML so they never stretch with the chart */}
      <div className="ex-axis" aria-hidden="true">{DAYS.filter((_, k) => k % 5 === 0 || k === LAST).map(dd => <span key={dd.d} style={{ left: `${(x(dd.d - 1) / W) * 100}%` }} className={dd.d === 1 ? 'first' : dd.d === 30 ? 'last' : undefined}>{dd.label}</span>)}</div>
    </section>
  );
}

// ── visitor map: dot-matrix world; countries light up; hover shows cities ─────
const LAND = [
  [75, [[-120, -75], [-70, -20], [55, 140]]],
  [70, [[-165, -140], [-135, -70], [-55, -22], [18, 30], [30, 180]]],
  [65, [[-165, -140], [-140, -65], [-50, -38], [-22, -14], [12, 30], [30, 180]]],
  [60, [[-160, -140], [-135, -65], [-45, -42], [5, 30], [30, 165]]],
  [55, [[-130, -60], [-6, 0], [8, 30], [30, 160]]],
  [50, [[-125, -55], [-5, 2], [0, 40], [40, 140]]],
  [45, [[-124, -65], [-2, 40], [40, 135], [140, 145]]],
  [40, [[-124, -74], [-9, 3], [10, 18], [20, 45], [45, 125], [140, 142]]],
  [35, [[-120, -77], [-8, 10], [25, 50], [50, 120], [133, 140]]],
  [30, [[-115, -80], [-10, 32], [35, 60], [60, 122]]],
  [25, [[-110, -98], [-15, 35], [37, 57], [66, 90], [98, 120]]],
  [20, [[-105, -87], [-84, -75], [-17, 38], [40, 58], [72, 87], [93, 108]]],
  [15, [[-92, -84], [-17, 42], [43, 52], [74, 80], [97, 109], [120, 124]]],
  [10, [[-85, -62], [-15, 50], [76, 79], [98, 106], [122, 126]]],
  [5, [[-77, -50], [-10, 48], [100, 104], [110, 118]]],
  [0, [[-80, -50], [9, 42], [98, 105], [109, 118], [120, 125]]],
  [-5, [[-80, -35], [12, 40], [105, 115], [120, 125], [132, 150]]],
  [-10, [[-77, -36], [13, 40], [110, 125], [142, 150]]],
  [-15, [[-75, -39], [12, 40], [44, 50], [125, 145]]],
  [-20, [[-70, -40], [13, 35], [44, 48], [114, 150]]],
  [-25, [[-70, -45], [15, 33], [113, 153]]],
  [-30, [[-71, -50], [17, 31], [115, 153]]],
  [-35, [[-72, -57], [116, 150], [173, 178]]],
  [-40, [[-73, -62], [145, 148], [172, 176]]],
  [-45, [[-75, -65], [167, 171]]],
  [-50, [[-75, -68]]],
  [-55, [[-72, -66]]],
];
const DOTS = LAND.flatMap(([lat, spans]) => spans.flatMap(([a, b]) => {
  const out = []; for (let lon = Math.ceil(a / 5) * 5; lon <= b; lon += 5) out.push([lat, lon]); return out;
}));
const PLACES = [['India', 22, 79, 12, .46], ['United States', 40, -98, 20, .31], ['Germany', 51, 10, 8, .15], ['United Kingdom', 54, -3, 5, .04], ['Brazil', -12, -50, 12, .02], ['Australia', -25, 134, 14, .02]];
const CITIES = {   // [name, lat, lon, share of the country, 'l' = label on the left]
  India: [['Bengaluru', 13, 77.6, .4], ['Mumbai', 19.1, 72.9, .3, 'l'], ['Delhi', 28.6, 77.2, .2], ['Kochi', 10, 76.3, .1, 'l']],
  'United States': [['San Francisco', 37.8, -122.4, .45], ['New York', 40.7, -74, .35], ['Austin', 30.3, -97.7, .2]],
  Germany: [['Berlin', 52.5, 13.4, .6], ['Munich', 48.1, 11.6, .4, 'l']],
  'United Kingdom': [['London', 51.5, -0.1, 1]], Brazil: [['São Paulo', -23.5, -46.6, 1]], Australia: [['Sydney', -33.9, 151.2, .6], ['Melbourne', -37.8, 145, .4, 'l']],
};
const mapX = lon => (lon + 180) * 2 + 5, mapY = lat => (80 - lat) * 2;   // viewBox 730 × 280 (2 units per degree)

// layout: 'full' (map + list + date slider) · 'hero' (big map + list, scrubbed by the bars below) · 'tile' (map + top three)
function VisitorMap({ day, setDay, layout = 'full' }) {
  const [hot, setHot] = useState(null);
  const n = day == null ? TOTAL : DAYS[day].v;
  const rows = PLACES.map(([name, lat, lon, r, share]) => ({ name, lat, lon, r, count: Math.round(n * share) })).filter(p => p.count > 0);
  const top = Math.max(...rows.map(p => p.count), 1);
  const hotRow = rows.find(p => p.name === hot);
  const cities = hotRow ? CITIES[hotRow.name].map(([c, lat, lon, sh, side]) => ({ c, lat, lon, side, v: Math.max(1, Math.round(hotRow.count * sh)) })) : [];
  const glow = (lat, lon) => rows.reduce((m, p) => {
    const d = Math.hypot(lat - p.lat, (lon - p.lon) * Math.cos((p.lat * Math.PI) / 180));
    return d <= p.r ? Math.max(m, (p.count / top) * (1 - d / (p.r * 1.5))) : m;
  }, 0);
  const over = e => {
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(e.currentTarget.getScreenCTM().inverse());
    const lon = (pt.x - 5) / 2 - 180, lat = 80 - pt.y / 2;
    const near = rows.map(p => [p, Math.hypot(lat - p.lat, (lon - p.lon) * Math.cos((p.lat * Math.PI) / 180))]).filter(([p, d]) => d <= p.r * 1.2).sort((a, b) => a[1] - b[1])[0];
    setHot(near ? near[0].name : null);
  };
  const list = layout === 'tile' ? rows.slice(0, 3) : rows;
  return (
    <section className={`ex-card ex-map ${layout}`}>
      <header>
        <b>Where they are</b>
        <span className="ex-read"><strong>{n}</strong> {day == null ? 'in the last 30 days' : `on ${DAYS[day].label}`}</span>
        {layout !== 'tile' && <span className="ex-unit">Hover a country for its cities</span>}
      </header>
      <div className="ex-mapbody">
        <div className="ex-well">
          <svg viewBox="0 0 730 280" role="img" aria-label="Visitors by country" className={hot ? 'has-hot' : undefined} onPointerMove={over} onPointerLeave={() => setHot(null)}>
            {DOTS.map(([lat, lon]) => {
              const g = glow(lat, lon);
              return <circle key={`${lat}:${lon}`} cx={mapX(lon)} cy={mapY(lat)} r={g ? 3.3 : 2.5} style={g ? { fill: shade(.25 + g * .75) } : undefined} className={g ? 'lit' : undefined} />;
            })}
            {!hot && rows.slice(0, 3).map(p => <circle key={p.name} cx={mapX(p.lon)} cy={mapY(p.lat)} r="7" className="ex-ping" />)}
            {cities.map(({ c, lat, lon, side, v }) => {
              const r = 3 + Math.min(4, v / 3);
              return (
                <g key={c} className="ex-city">
                  <circle cx={mapX(lon)} cy={mapY(lat)} r={r} />
                  <text x={side ? mapX(lon) - r - 5 : mapX(lon) + r + 5} y={mapY(lat) + 4} textAnchor={side ? 'end' : 'start'}>{c}<tspan> {v}</tspan></text>
                </g>
              );
            })}
          </svg>
        </div>
        <ol className="ex-places">
          {list.map(p => (
            <li key={p.name} className={p.name === hot ? 'on' : hot ? 'dim' : undefined} onPointerEnter={() => setHot(p.name)} onPointerLeave={() => setHot(null)}>
              <div className="ex-prow" style={{ '--w': `${(p.count / top) * 100}%` }}><span>{p.name}</span><em>{p.count}</em></div>
              {p.name === hot && layout !== 'tile' && <ul className="ex-cities">{cities.map(({ c, v }) => <li key={c}><span>{c}</span><em>{v}</em></li>)}</ul>}
            </li>
          ))}
        </ol>
      </div>
      {layout === 'full' && (
        <label className="ex-date">
          <span>Nov 1</span>
          <input type="range" min="0" max={LAST} value={day ?? LAST} aria-label="Day" onChange={e => setDay(+e.target.value)} />
          <span>Nov 30</span>
          <button type="button" className="ex-pill" aria-pressed={day == null} onClick={() => setDay(null)}>All 30 days</button>
        </label>
      )}
    </section>
  );
}

// ── visitor flow (sankey): source → page → outcome ───────────────────────────
const COLS = [
  [['Direct', 13], ['x.com', 6], ['Google', 3]],
  [['Home', 14], ['Work', 6], ['About', 2]],
  [['Left', 13], ['Kept browsing', 7], ['Contacted', 2]],
];
const LINKS = [   // [from col, from node, to col, to node, visitors]
  [0, 0, 1, 0, 9], [0, 0, 1, 1, 3], [0, 0, 1, 2, 1], [0, 1, 1, 0, 3], [0, 1, 1, 1, 3], [0, 2, 1, 0, 2], [0, 2, 1, 2, 1],
  [1, 0, 2, 0, 9], [1, 0, 2, 1, 4], [1, 0, 2, 2, 1], [1, 1, 2, 0, 3], [1, 1, 2, 1, 2], [1, 1, 2, 2, 1], [1, 2, 2, 0, 1], [1, 2, 2, 1, 1],
];
const FLOW_INK = ['var(--viz-2)', 'var(--viz-3)', 'var(--viz-4)'];   // each ribbon keeps the shade of the node it leaves
function Flow({ h = 220, w = 640 }) {   // w ≈ the card's width, so labels render at their real size
  const [hot, setHot] = useState(null);
  const W = w, nw = 8, gap = 12, unit = (h - gap * 2) / 22, colX = [0, (W - nw) / 2, W - nw];
  const nodes = COLS.map(col => { let y = 0; return col.map(([name, v]) => { const nd = { name, v, y, h: v * unit }; y += nd.h + gap; return nd; }); });
  const out = nodes.map(c => c.map(() => 0)), inn = nodes.map(c => c.map(() => 0));
  return (
    <section className="ex-card ex-flow">
      <header><b>How visitors move</b><span className="ex-unit">Where from → page → what they did</span></header>
      <svg viewBox={`-2 -2 ${W + 4} ${h + 4}`} role="img" aria-label="Visitor flow from source to page to outcome">
        {LINKS.map(([c1, i1, c2, i2, v]) => {
          const a = nodes[c1][i1], b = nodes[c2][i2], lh = v * unit;
          const y1 = a.y + out[c1][i1] + lh / 2, y2 = b.y + inn[c2][i2] + lh / 2; out[c1][i1] += lh; inn[c2][i2] += lh;
          const x1 = colX[c1] + nw, x2 = colX[c2], m = (x1 + x2) / 2;
          const on = hot === `${c1}:${i1}` || hot === `${c2}:${i2}`;
          return <path key={`${c1}${i1}${c2}${i2}`} d={`M${x1},${y1} C${m},${y1} ${m},${y2} ${x2},${y2}`} strokeWidth={Math.max(1.5, lh - 1)}
            style={{ stroke: FLOW_INK[i1] }} className={`ex-link${on ? ' on' : hot ? ' dim' : ''}`} />;
        })}
        {nodes.map((col, c) => col.map((nd, i) => (
          <g key={`${c}${i}`} className="ex-node" onPointerEnter={() => setHot(`${c}:${i}`)} onPointerLeave={() => setHot(null)}>
            <rect x={colX[c] - 6} y={nd.y - 2} width={nw + 12} height={nd.h + 4} className="ex-hit" />
            <rect x={colX[c]} y={nd.y} width={nw} height={nd.h} rx="2" />
            <text x={c === 2 ? colX[c] - 10 : colX[c] + nw + 10} y={nd.y + Math.min(nd.h / 2, 14) + 4} textAnchor={c === 2 ? 'end' : 'start'}>{nd.name}<tspan> {nd.v}</tspan></text>
          </g>
        )))}
      </svg>
    </section>
  );
}

// ── when they visit: day × time of day, stepped ink ──────────────────────────
const DOW = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const SLOTS = ['12a', '4a', '8a', '12p', '4p', '8p'];
const heat = (d, s) => Math.round(Math.max(0, (s === 3 || s === 4 ? 6 : s === 2 || s === 5 ? 3 : s === 0 ? 1 : 0) + (d < 5 ? 1 : -1) + 2 * Math.sin(d * 1.7 + s)));
function Heatmap() {
  const max = 8;
  return (
    <section className="ex-card ex-heat">
      <header><b>When they visit</b><span className="ex-unit">Your time zone</span></header>
      <div className="ex-hgrid">
        <span />{SLOTS.map(s => <span key={s} className="ex-hx">{s}</span>)}
        {DOW.map((d, di) => [<span key={d} className="ex-hy">{d}</span>, ...SLOTS.map((s, si) => {
          const v = heat(di, si);
          return <i key={d + s} style={{ background: shade(v / max) }} data-tip={`${d} ${s} · ${v} visitors`} data-tip-side="top" />;
        })])}
      </div>
      <footer className="ex-scale"><span>Fewer</span>{SHADES.map(c => <i key={c} style={{ background: c }} />)}<span>More</span></footer>
    </section>
  );
}

// ── top pages with sparklines (bento) ─────────────────────────────────────────
const PAGES = [['Home', '/', 14, [0, 1, 0, 1, 2, 1, 5, 3, 2]], ['Work', '/work', 6, [0, 0, 1, 0, 1, 0, 3, 1, 1]], ['About', '/about', 2, [0, 0, 0, 1, 0, 0, 1, 0, 0]]];
function TopPages() {
  return (
    <section className="ex-card ex-pages">
      <header><b>Top pages</b><span className="ex-unit">Visitors</span></header>
      <ul>{PAGES.map(([name, path, v, s]) => {
        const max = Math.max(...s, 1), pts = s.map((n, k) => [(k / (s.length - 1)) * 80, 21 - (n / max) * 17]);
        return <li key={name}><File /><span><b>{name}</b><em>{path}</em></span><svg viewBox="0 0 80 24" preserveAspectRatio="none" aria-hidden="true"><path d={line(pts)} className="ex-line" /></svg><strong>{v}</strong></li>;
      })}</ul>
    </section>
  );
}

// ── the three layouts ─────────────────────────────────────────────────────────
export default function Explore({ variant = 'overview' }) {
  const [day, setDay] = useState(null);
  const p = { day, setDay };
  if (variant === 'map') return (
    <div className="ex ex-v-map">
      <div className="ex-card ex-strip">
        {[['Visitors', day == null ? TOTAL : DAYS[day].v, 42.8], ['Page views', day == null ? Math.round(TOTAL * 2.3) : SERIES.views[day], 38.1], ['Avg. time', day == null ? '1m 12s' : fmtTime(SERIES.time[day]), -6.4]].map(([k, v, d]) => (
          <div key={k}><span>{k}<Delta v={d} /></span><strong>{v}</strong></div>
        ))}
        <div><span>Countries</span><strong>{day == null ? 6 : PLACES.filter(pl => Math.round(DAYS[day].v * pl[4]) > 0).length}</strong></div>
        <span className="ex-when">{dayLabel(day)}</span>
      </div>
      <VisitorMap {...p} layout="hero" />
      <Timeline {...p} bars h={140} title="Daily visitors" compact />
      <div className="ex-two"><Flow /><Heatmap /></div>
    </div>
  );
  if (variant === 'bento') return (
    <div className="ex ex-v-bento">
      <div className="b-time"><Timeline {...p} h={200} compact /></div>
      <div className="b-stats"><Stats {...p} only={['views', 'time']} /></div>
      <div className="b-map"><VisitorMap {...p} layout="tile" /></div>
      <div className="b-flow"><Flow h={190} w={420} /></div>
      <div className="b-heat"><Heatmap /></div>
      <div className="b-pages"><TopPages /></div>
    </div>
  );
  return (
    <div className="ex ex-v-overview">
      <div className="ex-three"><Stats {...p} /></div>
      <Timeline {...p} />
      <VisitorMap {...p} />
      <div className="ex-two"><Flow /><Heatmap /></div>
    </div>
  );
}
