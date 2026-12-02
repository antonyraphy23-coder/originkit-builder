// Analytics lab (/lab/analytics-combined): one calm panel — stat tabs + chart and the live gauge, the visitor map,
// how visitors move (flow), then pages / referrers, channels, browsers and when they visit.
// ponytail: sample numbers and a hand-drawn 5° coastline; hand-rolled SVG, no chart lib.
import { useState } from 'react';
import { Overview, Live, DailyBars, List, Split, PAGES, REFS, TECH } from './Gauges.jsx';
import './gauges.css';

// ── data ──────────────────────────────────────────────────────────────────────
const SHADES = ['var(--viz-6)', 'var(--viz-5)', 'var(--viz-4)', 'var(--viz-3)', 'var(--viz-2)', 'var(--viz-1)'];
const shade = t => SHADES[Math.max(0, Math.min(5, Math.round(t * 5)))];   // 0..1 → ink step

// ── visitor map: dot-matrix world; countries light up; hover shows cities ─────
export const LAND = [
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
export const PLACES = [['India', 22, 79, 12, .46], ['United States', 40, -98, 20, .31], ['Germany', 51, 10, 8, .15], ['United Kingdom', 54, -3, 5, .04], ['Brazil', -12, -50, 12, .02], ['Australia', -25, 134, 14, .02]];
export const CITIES = {   // [name, lat, lon, share of the country, 'l' = label on the left]
  India: [['Bengaluru', 13, 77.6, .4], ['Mumbai', 19.1, 72.9, .3, 'l'], ['Delhi', 28.6, 77.2, .2], ['Kochi', 10, 76.3, .1, 'l']],
  'United States': [['San Francisco', 37.8, -122.4, .45], ['New York', 40.7, -74, .35], ['Austin', 30.3, -97.7, .2]],
  Germany: [['Berlin', 52.5, 13.4, .6], ['Munich', 48.1, 11.6, .4, 'l']],
  'United Kingdom': [['London', 51.5, -0.1, 1]], Brazil: [['São Paulo', -23.5, -46.6, 1]], Australia: [['Sydney', -33.9, 151.2, .6], ['Melbourne', -37.8, 145, .4, 'l']],
};
export const mapX = lon => (lon + 180) * 2 + 5, mapY = lat => (80 - lat) * 2;   // viewBox 730 × 280 (2 units per degree)

// Where they are: hover a country for a card that follows the pointer; click it (or its row) to zoom in and see its
// cities — the map fills in finer dots there, the list turns into that country's cities, "World ›" zooms back out.
export const FLAGS = { India: '🇮🇳', 'United States': '🇺🇸', Germany: '🇩🇪', 'United Kingdom': '🇬🇧', Brazil: '🇧🇷', Australia: '🇦🇺' };
const MAP_TOTAL = 2630;   // visitors in the period (matches the Visitors stat)
const fmtN = v => v.toLocaleString();
function VisitorMap() {
  const [hot, setHot] = useState(null), [pin, setPin] = useState(null), [tip, setTip] = useState(null);
  const rows = PLACES.map(([name, lat, lon, r, share]) => ({ name, lat, lon, r, share, count: Math.round(MAP_TOTAL * share) }));
  const top = rows[0].count, pinned = rows.find(p => p.name === pin), focus = pinned || rows.find(p => p.name === hot);
  const near = (lat, lon, p) => Math.hypot(lat - p.lat, (lon - p.lon) * Math.cos((p.lat * Math.PI) / 180));
  const glow = (lat, lon) => rows.reduce((m, p) => { const d = near(lat, lon, p); return d <= p.r ? Math.max(m, (p.count / top) * (1 - d / (p.r * 1.5))) : m; }, 0);
  // zoom: scale + translate so the pinned country sits in the middle
  const s = pinned ? Math.min(3.5, 280 / (pinned.r * 5.6)) : 1;
  const tx = pinned ? 365 - mapX(pinned.lon) * s : 0, ty = pinned ? 140 - mapY(pinned.lat) * s : 0;
  // finer dots inside the pinned country so it doesn't look empty up close
  const fine = pinned ? DOTS.flatMap(([lat, lon]) => [[lat - 2.5, lon], [lat, lon + 2.5], [lat - 2.5, lon + 2.5]]).filter(([lat, lon]) => near(lat, lon, pinned) <= pinned.r * 1.1) : [];
  const cities = focus ? CITIES[focus.name].map(([c, lat, lon, sh, side]) => ({ c, lat, lon, side, v: Math.max(1, Math.round(focus.count * sh)) })) : [];
  const k = 1 / s;   // keep dots / labels the same size on screen while zoomed
  const pointer = e => {
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(e.currentTarget.querySelector('g').getScreenCTM().inverse());
    const lon = (pt.x - 5) / 2 - 180, lat = 80 - pt.y / 2;
    const hit = rows.map(p => [p, near(lat, lon, p)]).filter(([p, d]) => d <= p.r * 1.2).sort((a, b) => a[1] - b[1])[0]?.[0];
    const r = e.currentTarget.getBoundingClientRect();
    setHot(hit ? hit.name : null); setTip(hit ? { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width } : null);
  };
  const tipRow = rows.find(p => p.name === hot);
  return (
    <section className="ex-card ex-map wm">
      <header>
        <b>Where they are</b>
        <nav className="wm-crumb" aria-label="Map level">
          <button onClick={() => setPin(null)} aria-current={!pin ? 'true' : undefined}>World</button>
          {pin && <><span>›</span><b>{FLAGS[pin]} {pin}</b></>}
        </nav>
        <span className="ex-unit">{pin ? 'Click World or press Esc to zoom out' : 'Hover a country · click to zoom in'}</span>
      </header>
      <div className="ex-mapbody">
        <div className="ex-well wm-well" onKeyDown={e => e.key === 'Escape' && setPin(null)}>
          <svg viewBox="0 0 730 280" role="img" aria-label={pin ? `Visitors in ${pin} by city` : 'Visitors by country'} className={focus ? 'has-hot' : undefined}
            onPointerMove={pointer} onPointerLeave={() => { setHot(null); setTip(null); }} onClick={() => hot && setPin(p => (p === hot ? null : hot))} style={{ cursor: hot ? 'pointer' : 'default' }}>
            <g className="wm-zoom" style={{ transform: `translate(${tx}px, ${ty}px) scale(${s})` }}>
              {DOTS.map(([lat, lon], di) => {
                const g = glow(lat, lon), mine = focus && near(lat, lon, focus) <= focus.r;
                return <circle key={di} cx={mapX(lon)} cy={mapY(lat)} r={(g ? 3.3 : 2.5) * (pinned ? k * 1.6 : 1)} style={g ? { fill: shade(.25 + g * .75) } : undefined}
                  className={`${g ? 'lit' : ''}${mine ? ' mine' : ''}`} />;
              })}
              {fine.map(([lat, lon], i) => <circle key={'f' + i} cx={mapX(lon)} cy={mapY(lat)} r={2.2 * k * 1.6} className="lit mine" style={{ fill: shade(.25 + glow(lat, lon) * .75) }} />)}
              {!focus && rows.slice(0, 3).map(p => <circle key={p.name} cx={mapX(p.lon)} cy={mapY(p.lat)} r="7" className="ex-ping" />)}
              {cities.map(({ c, lat, lon, side, v }) => {
                const r = (3 + Math.min(4, v / 60)) * k * (pinned ? 1.4 : 1), x = mapX(lon), y = mapY(lat);
                return (
                  <g key={c} className="ex-city">
                    <circle cx={x} cy={y} r={r} style={{ strokeWidth: 2 * k }} />
                    <text x={side ? x - r - 5 * k : x + r + 5 * k} y={y + 4 * k} textAnchor={side ? 'end' : 'start'} style={{ fontSize: `${11.5 * k * (pinned ? 1.1 : 1)}px`, strokeWidth: `${4 * k}px` }}>{c}<tspan> {fmtN(v)}</tspan></text>
                  </g>
                );
              })}
            </g>
          </svg>
          {tip && tipRow && !pinned && (
            <div className={`wm-tip${tip.x > tip.w - 200 ? ' left' : ''}`} style={{ left: tip.x, top: tip.y }}>
              <b>{FLAGS[tipRow.name]} {tipRow.name}</b>
              <span>{fmtN(tipRow.count)} visitors<em>{Math.round(tipRow.share * 100)}%</em></span>
              <small>Top city · {CITIES[tipRow.name][0][0]}</small>
              <small className="wm-cta">Click to zoom in</small>
            </div>
          )}
          {pinned && <button className="wm-back" onClick={() => setPin(null)}>← World</button>}
        </div>
        <div className="wm-side">
          {pinned ? (
            <>
              <div className="wm-sum"><span>{FLAGS[pinned.name]} {pinned.name}</span><strong>{fmtN(pinned.count)}</strong><em>{Math.round(pinned.share * 100)}% of all visitors</em></div>
              <ol className="wm-list">{cities.map(({ c, v }) => (
                <li key={c}><div className="wm-row" style={{ '--w': `${(v / cities[0].v) * 100}%` }}><span>{c}</span><em>{fmtN(v)}</em></div></li>
              ))}</ol>
            </>
          ) : (
            <ol className="wm-list">{rows.map(p => (
              <li key={p.name}>
                <button className={`wm-row${p.name === hot ? ' on' : hot ? ' dim' : ''}`} style={{ '--w': `${(p.count / top) * 100}%` }}
                  onPointerEnter={() => setHot(p.name)} onPointerLeave={() => setHot(null)} onClick={() => { setPin(p.name); setHot(null); }}>
                  <span>{FLAGS[p.name]} {p.name}</span><em>{fmtN(p.count)}</em>
                </button>
              </li>
            ))}</ol>
          )}
        </div>
      </div>
    </section>
  );
}

// ── how visitors move: drop-off by source (top) + the paths behind it (below) ──
// Pick a step on the chart and the list keeps only the paths that got that far.
const SOURCES = [['Direct', [13, 13, 5, 1]], ['x.com', [6, 6, 2, 0]], ['Google', [3, 3, 2, 1]]];   // matches PATHS below
const STEPS = ['Arrived', 'Saw a page', 'Kept browsing', 'Contacted'];
const PATHS = [[['Direct', 'Home'], 'Left', 7], [['Direct', 'Home', 'Work'], 'Kept browsing', 4], [['x.com', 'Work'], 'Kept browsing', 2],
  [['x.com', 'Home'], 'Left', 4], [['Google', 'Home', 'Contact'], 'Contacted', 1], [['Direct', 'Work', 'Contact'], 'Contacted', 1],
  [['Direct', 'About'], 'Left', 1], [['Google', 'About'], 'Kept browsing', 1], [['Google', 'Home'], 'Left', 1]];
const reached = ([, end], step) => step < 2 || (step === 2 ? end !== 'Left' : end === 'Contacted');
const MOVE_INK = ['var(--viz-2)', 'var(--viz-4)', 'var(--viz-5)'];
export function MoveFlow({ ink = MOVE_INK }) {
  const [hover, setHover] = useState(null), [pick, setPick] = useState(2);
  const W = 900, H = 170, n = STEPS.length, x = i => (i / (n - 1)) * W, y = v => H - (v / 22) * (H - 8);
  let base = Array(n).fill(0);
  const layers = SOURCES.map(([name, vals], si) => {
    const lo = base, hi = base.map((b, i) => b + vals[i]); base = hi;
    const edge = arr => arr.map((v, i) => `${x(i)},${y(v)}`);
    return { name, si, d: `M${edge(hi).join(' L')} L${edge(lo).reverse().join(' L')} Z` };
  });
  const totals = base, cur = hover ?? pick;
  const list = PATHS.filter(p => reached(p, cur)).sort((a, b) => b[2] - a[2]), top = Math.max(...list.map(p => p[2]), 1);
  return (
    <section className="ex-card mv">
      <header className="mv-head"><b>How visitors move</b><span>Where people drop off, and the paths behind each step</span>
        <ul className="mv-key">{SOURCES.map(([s, v], si) => <li key={s}><i style={{ background: ink[si] }} />{s}<b>{v[cur]}</b></li>)}</ul>
      </header>
      <div className="mv-plot" onPointerLeave={() => setHover(null)} onClick={() => hover != null && setPick(hover)}
        onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); setHover(Math.round(((e.clientX - r.left) / r.width) * (n - 1))); }}>
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label="Visitors still here at each step, by source">
          {[0, .5, 1].map(f => <line key={f} x1="0" x2={W} y1={y(22 * f)} y2={y(22 * f)} className="gy-grid" />)}
          {layers.map(l => <path key={l.name} d={l.d} style={{ fill: ink[l.si] }} />)}
          <line x1={x(cur)} x2={x(cur)} y1="0" y2={H} className="mv-cross" />
        </svg>
      </div>
      <div className="mv-steps" role="tablist">
        {STEPS.map((st, i) => (
          <button key={st} role="tab" aria-selected={pick === i} className={`${pick === i ? 'on' : ''}${hover === i ? ' hot' : ''}`} onClick={() => setPick(i)} onPointerEnter={() => setHover(i)} onPointerLeave={() => setHover(null)}>
            <b>{totals[i]}</b><span>{st}</span>
            {i > 0 && <em className={totals[i] / totals[i - 1] < .5 ? 'bad' : undefined}>{totals[i] === totals[i - 1] ? 'everyone' : `−${totals[i - 1] - totals[i]} left`}</em>}
          </button>
        ))}
      </div>
      <div className="mv-paths">
        <span className="mv-k">Paths that reached <b>{STEPS[cur]}</b> · {list.reduce((a, p) => a + p[2], 0)} visitors</span>
        <ol>{list.slice(0, 5).map(([steps, end, v]) => (
          <li key={steps.join() + end}>
            <div className="mv-chain">{steps.map((s, i) => <span key={i}>{s}</span>)}<span className={`end${end === 'Contacted' ? ' good' : end === 'Left' ? ' quiet' : ''}`}>{end}</span></div>
            <span className="mv-bar"><i style={{ width: `${(v / top) * 100}%` }} /></span><b>{v}</b>
          </li>
        ))}</ol>
      </div>
    </section>
  );
}

// ── when they visit: 24 hourly bars for a day (or the whole week), peak lit, working hours shaded ──
const WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const DAYS_LONG = ['Mondays', 'Tuesdays', 'Wednesdays', 'Thursdays', 'Fridays', 'Saturdays', 'Sundays'];
const HOUR_BASE = Array.from({ length: 24 }, (_, h) => 6 * Math.exp(-((h - 15) ** 2) / 18) + 3 * Math.exp(-((h - 10) ** 2) / 6) + (h > 1 && h < 6 ? 0 : 1));
const HOURLY = WEEK.map((_, d) => HOUR_BASE.map((v, h) => Math.max(0, Math.round((v * (d < 5 ? 1 : .55) + Math.sin(d * 1.3 + h) * .8) * 3))));
const ALL_WEEK = HOUR_BASE.map((_, h) => HOURLY.reduce((a, row) => a + row[h], 0));
const hr = h => `${h % 12 || 12}${h < 12 ? 'am' : 'pm'}`;
function WhenHours() {
  const [day, setDay] = useState(null), [hot, setHot] = useState(null);   // day null = whole week
  const data = day == null ? ALL_WEEK : HOURLY[day], max = Math.max(...data), peak = data.indexOf(max);
  const scale = Math.ceil((max * 1.15) / 5) * 5, h = hot ?? peak;
  const weekPeak = HOURLY.flat().indexOf(Math.max(...HOURLY.flat()));
  return (
    <section className="ex-card wh">
      <header className="wh-head">
        <b>When they visit</b>
        <span className="wh-best">Busiest · <strong>{WEEK[Math.floor(weekPeak / 24)]} {hr(weekPeak % 24)}</strong></span>
        <span className="ex-unit">Your time zone</span>
      </header>
      <div className="wh-days" role="tablist" aria-label="Day">
        <button role="tab" aria-selected={day == null} onClick={() => setDay(null)}>Week</button>
        {WEEK.map((d, i) => <button key={d} role="tab" aria-selected={day === i} onClick={() => setDay(i)}>{d}</button>)}
      </div>
      <div className="wh-chart" onPointerLeave={() => setHot(null)}>
        <div className="wh-y"><span>{scale}</span><span>{scale / 2}</span><span>0</span></div>
        <div className="wh-plot">
          <span className="wh-work" style={{ left: `${(9 / 24) * 100}%`, width: `${(9 / 24) * 100}%` }}><i>Working hours</i></span>
          {data.map((v, i) => (
            <div key={i} className={`wh-col${i === peak ? ' peak' : ''}${i === hot ? ' hot' : ''}`} onPointerEnter={() => setHot(i)}>
              {i === h && <em style={{ bottom: `calc(${Math.max(2, (v / scale) * 100)}% + 6px)` }}>{v}</em>}
              <i style={{ height: `${Math.max(2, (v / scale) * 100)}%` }} />
            </div>
          ))}
        </div>
        <div className="wh-x">{[0, 6, 12, 18, 23].map(i => <span key={i} style={{ left: `${((i + .5) / 24) * 100}%` }}>{hr(i)}</span>)}</div>
      </div>
      <p className="wh-note">{hot != null
        ? <><b>{hr(hot)}–{hr((hot + 1) % 24)}</b> · {data[hot]} visitors{day == null ? ' across the week' : ` on ${DAYS_LONG[day]}`}</>
        : <>Peak at <b>{hr(peak)}</b>{day == null ? '' : ` on ${DAYS_LONG[day]}`}. Post new work around <b>{hr((peak + 23) % 24)}</b> to catch it.</>}</p>
    </section>
  );
}

// ── the one layout: gauges' overview + live gauge, map-first's map and flow, then the detail lists ──
export default function Explore() {
  return (
    <div className="gy gy-combined">
      <div className="gy-row gy-top"><Overview /><div className="gy-side"><Live /><DailyBars /></div></div>
      <div className="gy-row"><VisitorMap /></div>
      <div className="gy-row gy-flow"><MoveFlow /><List tabs={{ Pages: PAGES, Referrers: REFS }} unit="Visitors" /></div>
      <div className="gy-row gy-three gy-when"><WhenHours /><Split /><List unit="Share" tabs={TECH} fmt={v => `${v}%`} trend={false} /></div>
    </div>
  );
}
