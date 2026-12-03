// Analytics "Colour" (/lab/analytics-colour): built from Hoplite's chart kit pieces — greys for now (chart slots → --viz ramp)
// (studio.hoplite.sh/#/charts — @hoplite/ui isn't installed here, so StackedBars and RankedLegend are rebuilt to match):
// stat tiles · visitors by source as stacked daily bars + ranked legend · leaderboards · devices share · hours stacked.
// Hover a bar, a legend tile or a row to highlight it. ponytail: sample numbers.
import { useState } from 'react';
import AnalyticsLab from '../_shared/AnalyticsLab.jsx';
import { Live, Overview, Split, List, TECH } from '../_shared/Gauges.jsx';
import { PLACES, CITIES, FLAGS, MoveFlow } from '../_shared/Explore.jsx';
import { WORLD_GRID } from '../_shared/worldgrid.js';
import './colour.css';

const C = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-4)', 'var(--chart-5)', 'var(--chart-other)'];
// stacked bars + their legends sit at the dark end of the grey ramp (mid grey → near-black), nothing bright
export const DARK = ['var(--viz-3)', '#838488', 'var(--viz-4)', '#5C5D61', 'var(--viz-5)', 'var(--viz-6)'];
const fmt = v => (v >= 1000 ? `${(v / 1000).toFixed(1).replace(/\.0$/, '')}K` : String(v));

// ── StackedBars: one column per x, segments bottom-up in series order; hover a column for its breakdown ──
export function StackedBars({ data, series, labels, hot, onHot, height = 220, tipTitle, colors = DARK }) {
  const [col, setCol] = useState(null);
  const W = 1000, gap = data.length > 24 ? 6 : 10, bw = (W - gap * (data.length - 1)) / data.length;
  const totals = data.map(r => r.reduce((a, b) => a + b, 0)), max = Math.max(...totals) * 1.08;
  const y = v => (v / max) * height;
  return (
    <div className="hp-bars" onPointerLeave={() => setCol(null)}>
      <svg viewBox={`0 0 ${W} ${height}`} preserveAspectRatio="none" role="img" aria-label="Stacked bars">
        {[.25, .5, .75, 1].map(f => <line key={f} x1="0" x2={W} y1={height - y(max * f / 1.08)} y2={height - y(max * f / 1.08)} className="grid" vectorEffect="non-scaling-stroke" />)}
        {data.map((row, i) => {
          let acc = 0; const x = i * (bw + gap);
          return (
            <g key={i} onPointerEnter={() => setCol(i)}>
              <rect x={x - gap / 2} y="0" width={bw + gap} height={height} className={`col${col === i ? ' on' : ''}`} />
              {row.map((v, s) => { const h = y(v), top = height - y(acc) - h; acc += v;
                return <rect key={s} x={x} y={top + .8} width={bw} height={Math.max(0, h - 1.6)} rx="1.5" style={{ fill: colors[s] }} className={hot != null && hot !== s ? 'dim' : undefined} />; })}
            </g>
          );
        })}
      </svg>
      {col != null && (
        <div className="hp-tip" style={{ left: `${((col + .5) / data.length) * 100}%`, transform: col > data.length * .6 ? 'translateX(calc(-100% - 14px))' : 'translateX(14px)' }}>
          <b>{tipTitle(col)}</b>
          {series.map((s, si) => <span key={s} style={{ opacity: hot != null && hot !== si ? .4 : 1 }}><i style={{ background: colors[si] }} />{s}<em>{data[col][si]}</em></span>)}
          <span className="sum">Total<em>{totals[col]}</em></span>
        </div>
      )}
      <div className="hp-axis">{labels.map((l, i) => <span key={i}>{l}</span>)}</div>
    </div>
  );
}

// ── RankedLegend: numbered tiles, swatch, name, value, share; "Other" sorts last with ·· ──
export function RankedLegend({ items, hot, onHot, cols = 3, unit = v => fmt(v), colors = DARK }) {
  const total = items.reduce((a, i) => a + i.value, 0);
  return (
    <ul className="hp-legend" style={{ '--cols': cols }} onPointerLeave={() => onHot(null)}>
      {items.map((it, i) => (
        <li key={it.name} className={hot == null ? undefined : hot === i ? 'on' : 'dim'} style={{ '--w': `${(it.value / Math.max(...items.map(x => x.value))) * 100}%` }} onPointerEnter={() => onHot(i)}>
          <span className="n">{it.other ? '··' : String(i + 1).padStart(2, '0')}</span>
          {it.flag ? <span className="flag" aria-hidden="true">{it.flag}</span> : <span className="sw" style={{ background: colors[i] }} />}
          <span className="name">{it.name}</span>
          <span className="v">{unit(it.value)}</span>
          <span className="p">{((it.value / total) * 100).toFixed(1)}%</span>
        </li>
      ))}
    </ul>
  );
}

// ── data ────────────────────────────────────────────────────────────────────────
const SOURCES = ['Direct', 'Google', 'x.com', 'Instagram', 'Dribbble', 'Other · 3 sources'];
const SHARE = [.38, .24, .16, .09, .06, .07];
const DAYS = Array.from({ length: 30 }, (_, i) => {
  const wk = (i % 7 === 0 || i % 7 === 6);   // Nov 1 2026 is a Sunday
  const total = Math.round((82 + 22 * Math.sin(i / 2.3) + i * .9) * (wk ? .62 : 1));
  return SHARE.map((s, k) => Math.max(1, Math.round(total * s * (1 + .22 * Math.sin(i * 1.3 + k * 2)))));
});
export const HOURS = Array.from({ length: 24 }, (_, h) => {
  const base = 6 * Math.exp(-((h - 15) ** 2) / 18) + 3 * Math.exp(-((h - 10) ** 2) / 6) + (h > 1 && h < 6 ? .3 : 1);
  return [Math.round(base * 9), Math.round(base * 3.2 + 2 * Math.exp(-((h - 20) ** 2) / 8))];   // weekdays · weekends
});
export const PAGES = [['/', 'Home', 1790, 15], ['/work', 'Work', 1630, -12], ['/about', 'About', 1070, 14], ['/work/nocturne', 'Nocturne', 920, 22], ['/contact', 'Contact', 640, -4]];

// ── DotMap (after Hoplite's): real land on a fine dot grid (Natural Earth, 1.5° cells); countries filled by their own
// shape in grey steps by share; hover a country or a row to highlight it ──
const OURS = 'abcdef';   // grid letters → PLACES order (India, US, Germany, UK, Brazil, Australia)
const MAP_DOTS = WORLD_GRID.flatMap((row, y) => [...row].map((ch, x) => (ch === '0' ? null : [x, y, OURS.indexOf(ch)])).filter(Boolean));   // [col, row, country or -1]
const STEP = share => (share >= .3 ? 'var(--viz-2)' : share >= .1 ? 'var(--viz-3)' : share >= .03 ? 'var(--viz-4)' : 'var(--viz-5)');   // greys: more = lighter
function DotMap({ total }) {
  const [hot, setHot] = useState(null), [tip, setTip] = useState(null);
  const pointer = e => {   // pointer → grid cell → country (looks one cell around so small countries are easy to hit)
    const svg = e.currentTarget, pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
    const cx = Math.floor(pt.x), cy = Math.floor(pt.y);
    let i = -1;
    for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = OURS.indexOf(WORLD_GRID[cy + dy]?.[cx + dx]); if (k >= 0) { i = k; break; } }
    const r = svg.getBoundingClientRect();
    setHot(i >= 0 ? i : null); setTip(i >= 0 ? { x: e.clientX - r.left, y: e.clientY - r.top, w: r.width } : null);
  };
  const items = PLACES.map(([name, , , , share], i) => ({ name: `${FLAGS[name]} ${name}`, value: Math.round(total * share), i }));
  const t = hot != null ? PLACES[hot] : null;
  return (
    <section className="hp-card">
      <header><div><b>Where they are</b><span>Visitors by country · hover the map or a row.</span></div></header>
      <div className="hp-mapwrap">
        <div className="hp-map" onPointerLeave={() => { setHot(null); setTip(null); }}>
          <svg viewBox={`0 0 ${WORLD_GRID[0].length} ${WORLD_GRID.length}`} role="img" aria-label="Visitors by country" onPointerMove={pointer}>
            {MAP_DOTS.map(([x, y, o]) => {
              const fill = o < 0 ? undefined : hot == null || hot === o ? (hot === o ? 'var(--viz-1)' : STEP(PLACES[o][4])) : 'var(--viz-5)';
              return <circle key={x + '-' + y} cx={x + .5} cy={y + .5} r={o >= 0 && hot === o ? .42 : .34} style={fill ? { fill } : undefined} className={o < 0 ? 'land' : 'cty'} />;
            })}
          </svg>
          {t && tip && (
            <div className="hp-tip" style={{ left: tip.x, top: tip.y, transform: tip.x > tip.w - 220 ? 'translate(calc(-100% - 14px), 14px)' : 'translate(14px, 14px)' }}>
              <b>{FLAGS[t[0]]} {t[0]}</b>
              <span>Visitors<em>{Math.round(total * t[4]).toLocaleString()}</em></span>
              <span>Share<em>{(t[4] * 100).toFixed(1)}%</em></span>
              <span className="sum">Top cities · {CITIES[t[0]].slice(0, 3).map(c => c[0]).join(', ')}</span>
            </div>
          )}
          <div className="hp-scale"><span>Fewer</span>{['var(--viz-5)', 'var(--viz-4)', 'var(--viz-3)', 'var(--viz-2)'].map(c => <i key={c} style={{ background: c }} />)}<span>More</span></div>
        </div>
        <ul className="hp-legend" style={{ '--cols': 1 }} onPointerLeave={() => setHot(null)}>
          {items.map(it => (
            <li key={it.name} className={hot == null ? undefined : hot === it.i ? 'on' : 'dim'} onPointerEnter={() => setHot(it.i)}>
              <span className="n">{String(it.i + 1).padStart(2, '0')}</span><span className="sw" style={{ background: hot === it.i ? 'var(--viz-1)' : STEP(PLACES[it.i][4]) }} />
              <span className="name">{it.name}</span><span className="v">{it.value.toLocaleString()}</span><span className="p">{(PLACES[it.i][4] * 100).toFixed(1)}%</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Board({ title, sub, rows, cols, color, lead }) {
  const top = rows[0][2];
  return (
    <section className="hp-card">
      <header><div><b>{title}</b><span>{sub}</span></div></header>
      <table className="hp-board">
        <thead><tr><th>#</th><th>{cols[0]}</th><th>{cols[1]}</th><th className="r">Change</th></tr></thead>
        <tbody>{rows.map(([a, b, v, chg], i) => (
          <tr key={a + b}>
            <td className="n">{String(i + 1).padStart(2, '0')}</td>
            <td className="who">{lead ? <b>{a} {b}</b> : <><b>{b}</b><small>{a}</small></>}</td>
            <td className="bar"><div><i style={{ width: `${(v / top) * 78}%`, background: color }} /><span>{v.toLocaleString()}</span></div></td>
            <td className={`chg r ${chg >= 0 ? 'up' : 'down'}`}>{chg >= 0 ? '+' : '−'}{Math.abs(chg)}%</td>
          </tr>
        ))}</tbody>
      </table>
    </section>
  );
}

export default function AnalyticsColour() {
  const [hot, setHot] = useState(null), [range, setRange] = useState(30), [hr, setHr] = useState(null);
  const rows = DAYS.slice(-range), first = 30 - range;
  const bySource = SOURCES.map((name, i) => ({ name, value: rows.reduce((a, r) => a + r[i], 0), other: i === SOURCES.length - 1 }));
  const total = bySource.reduce((a, s) => a + s.value, 0);
  const labels = range === 30 ? ['Nov 1', 'Nov 8', 'Nov 15', 'Nov 22', 'Today'] : ['Nov 24', 'Nov 26', 'Nov 28', 'Today'];
  const hourItems = [{ name: 'Weekdays', value: HOURS.reduce((a, h) => a + h[0], 0) }, { name: 'Weekends', value: HOURS.reduce((a, h) => a + h[1], 0) }];
  return (
    <AnalyticsLab>
      <div className="hp">
        <div className="hp-top">
          <section className="hp-card hp-ov"><Overview /></section>
          <section className="hp-card hp-live">
            <Live />
            <div className="hp-now">
              <span className="hp-k">On the site now</span>
              <ul>{[['/', 46], ['/work', 34], ['/work/nocturne', 21], ['/about', 12]].map(([pg, v]) => (
                <li key={pg}><span>{pg}</span><i><b style={{ width: `${(v / 46) * 100}%` }} /></i><em>{v}</em></li>
              ))}</ul>
            </div>
          </section>
        </div>

        <section className="hp-card">
          <header>
            <div><b>Visitors by source</b><span>Daily visitors by where they came from, your time zone.</span></div>
            <div className="hp-seg">{[30, 7].map(r => <button key={r} aria-pressed={range === r} onClick={() => setRange(r)}>{r} days</button>)}</div>
          </header>
          <div className="hp-total"><strong>{total.toLocaleString()}</strong><span><b>+8.6%</b> vs prior {range} days</span></div>
          <StackedBars data={rows} series={SOURCES} labels={labels} hot={hot} onHot={setHot} tipTitle={i => `Nov ${first + i + 1}${first + i === 29 ? ' · today' : ''}`} />
          <RankedLegend items={bySource} hot={hot} onHot={setHot} />
        </section>

        <DotMap total={DAYS.flat().reduce((x, y) => x + y, 0)} />

        <div className="hp-row hp-move">
          <section className="hp-card"><MoveFlow ink={[C[1], C[3], C[4]]} /></section>
          <Board title="Top pages" sub="Most visited pages, last 30 days." rows={PAGES} cols={['Page', 'Visitors']} color={C[0]} />
        </div>

        <div className="hp-row hp-three">
          <section className="hp-card hp-gy"><Split colors={[C[0], C[2], C[3], C[4]]} /></section>
          <section className="hp-card hp-gy hp-tech"><List unit="Share" tabs={TECH} fmt={v => `${v}%`} trend={false} /></section>
          <section className="hp-card hp-hours">
            <header><div><b>When they visit</b><span>Visitors by hour, weekdays and weekends stacked.</span></div></header>
            <StackedBars data={HOURS} series={['Weekdays', 'Weekends']} labels={['12am', '6am', '12pm', '6pm', '11pm']} hot={hr} onHot={setHr} height={150} colors={[DARK[0], DARK[3]]}
              tipTitle={h => `${h % 12 || 12}${h < 12 ? 'am' : 'pm'} – ${(h + 1) % 12 || 12}${(h + 1) % 24 < 12 ? 'am' : 'pm'}`} />
            <RankedLegend items={hourItems} hot={hr} onHot={setHr} cols={2} colors={[DARK[0], DARK[3]]} />
          </section>
        </div>
      </div>
    </AnalyticsLab>
  );
}
