// Analytics section options (/lab/analytics-sections): two other ways to show each of the combined screen's lower
// sections, side by side. How visitors move: A step funnel · B top paths. When they visit: A 24-hour clock · B hour bars
// by day · C punch card. How visitors move C: drop-off by source. Where they are: A country ranking · B share tiles. ponytail: sample numbers.
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import AnalyticsLab from '../_shared/AnalyticsLab.jsx';
import '../_shared/gauges.css';
import './sections.css';

const INK = ['var(--viz-1)', 'var(--viz-2)', 'var(--viz-3)', 'var(--viz-4)', 'var(--viz-5)', 'var(--viz-6)'];

// ── How visitors move ──────────────────────────────────────────────────────────
const STEPS = [
  ['Arrived', 22, [['Direct', 13], ['x.com', 6], ['Google', 3]]],
  ['Saw a page', 22, [['Home', 14], ['Work', 6], ['About', 2]]],
  ['Kept browsing', 9, [['Work', 5], ['About', 3], ['Contact', 1]]],
  ['Contacted', 2, [['Form', 2]]],
];
function Funnel() {
  const [hot, setHot] = useState(null);
  return (
    <section className="so-card">
      <header><b>How visitors move</b><span>Each step, and how many stayed for the next</span></header>
      <div className="so-funnel">
        {STEPS.map(([name, n, parts], i) => {
          const prev = i ? STEPS[i - 1][1] : n;
          return (
            <div key={name} className={`so-step${hot === i ? ' hot' : ''}`} onPointerEnter={() => setHot(i)} onPointerLeave={() => setHot(null)}>
              <span className="so-sname">{name}</span>
              <strong>{n}</strong>
              <div className="so-stack" style={{ height: `${(n / 22) * 100}%` }}>
                {parts.map(([p, v], j) => <i key={p} style={{ flex: v, background: INK[j + 1] }} data-tip={`${p} · ${v}`} data-tip-side="top" />)}
              </div>
              {i > 0 && <em className={n / prev < .5 ? 'bad' : undefined}>{Math.round((n / prev) * 100)}% stayed</em>}
              <ul>{parts.map(([p, v], j) => <li key={p}><i style={{ background: INK[j + 1] }} />{p}<b>{v}</b></li>)}</ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}

const PATHS = [[['Direct', 'Home'], 'Left', 9], [['Direct', 'Home', 'Work'], 'Kept browsing', 4], [['x.com', 'Work'], 'Kept browsing', 3],
  [['x.com', 'Home'], 'Left', 3], [['Google', 'Home', 'Contact'], 'Contacted', 2], [['Google', 'About'], 'Left', 1]];
function Paths() {
  return (
    <section className="so-card">
      <header><b>Top paths</b><span>The routes people took, most common first</span></header>
      <ol className="so-paths">
        {PATHS.map(([steps, end, n]) => (
          <li key={steps.join() + end}>
            <div className="so-chain">{steps.map((s, i) => <span key={i}>{s}</span>)}<span className={`end ${end === 'Contacted' ? 'good' : end === 'Left' ? 'quiet' : ''}`}>{end}</span></div>
            <div className="so-pbar"><i style={{ width: `${(n / 9) * 100}%` }} /></div><b>{n}</b>
          </li>
        ))}
      </ol>
    </section>
  );
}

// ── When they visit ────────────────────────────────────────────────────────────
const HOURS = Array.from({ length: 24 }, (_, h) => Math.max(0, Math.round(6 * Math.exp(-((h - 15) ** 2) / 18) + 3 * Math.exp(-((h - 10) ** 2) / 6) + (h > 1 && h < 6 ? 0 : 1))));
const fmtH = h => `${h % 12 || 12}${h < 12 ? 'am' : 'pm'}`;
function Clock() {
  const [hot, setHot] = useState(null);
  const S = 240, c = S / 2, max = Math.max(...HOURS), peak = HOURS.indexOf(max), h = hot ?? peak;
  return (
    <section className="so-card">
      <header><b>When they visit</b><span>24-hour clock, your time zone</span></header>
      <div className="so-clock" onPointerLeave={() => setHot(null)}>
        <svg viewBox={`0 0 ${S} ${S}`} role="img" aria-label="Visitors by hour of day">
          {HOURS.map((v, i) => {
            const a = (i / 24) * Math.PI * 2 - Math.PI / 2 + Math.PI / 24, r0 = 54, r1 = r0 + 6 + (v / max) * 54;
            return <line key={i} x1={c + Math.cos(a) * r0} y1={c + Math.sin(a) * r0} x2={c + Math.cos(a) * r1} y2={c + Math.sin(a) * r1}
              className={i === h ? 'on' : undefined} style={{ stroke: INK[Math.min(5, 5 - Math.round((v / max) * 4))] }} onPointerEnter={() => setHot(i)} />;
          })}
          {[0, 6, 12, 18].map(i => { const a = (i / 24) * Math.PI * 2 - Math.PI / 2; return <text key={i} x={c + Math.cos(a) * 44} y={c + Math.sin(a) * 44 + 4} textAnchor="middle">{fmtH(i)}</text>; })}
        </svg>
        <div className="so-cnum"><strong>{HOURS[h]}</strong><span>{fmtH(h)}–{fmtH((h + 1) % 24)}</span></div>
      </div>
      <p className="so-note">Busiest around <b>{fmtH(peak)}</b>. Post new work just before then.</p>
    </section>
  );
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const byDay = d => HOURS.map((v, h) => Math.max(0, Math.round(v * (d < 5 ? 1 : .55) + Math.sin(d * 1.3 + h) * .8)));
function HourBars() {
  const [d, setD] = useState(1), [hot, setHot] = useState(null);
  const data = byDay(d), max = 9, peak = data.indexOf(Math.max(...data));
  return (
    <section className="so-card">
      <header><b>Busiest hours</b><span>Pick a day to see its hours</span></header>
      <div className="gy-seg so-days">{DAYS.map((n, i) => <button key={n} className={i === d ? 'on' : undefined} onClick={() => setD(i)}>{n}</button>)}</div>
      <div className="so-hours" onPointerLeave={() => setHot(null)}>
        {data.map((v, h) => (
          <div key={h} className={`so-hcol${h === peak ? ' peak' : ''}${h === hot ? ' hot' : ''}`} onPointerEnter={() => setHot(h)}>
            {h === (hot ?? peak) && <em>{v} · {fmtH(h)}</em>}
            <i style={{ height: `${Math.max(3, (v / max) * 100)}%` }} />
          </div>
        ))}
      </div>
      <div className="so-hx"><span>12am</span><span>6am</span><span>12pm</span><span>6pm</span><span>11pm</span></div>
    </section>
  );
}

// ── Where they are ─────────────────────────────────────────────────────────────
const COUNTRIES = [['🇮🇳', 'India', 46, [['Bengaluru', 18], ['Mumbai', 14], ['Delhi', 9], ['Pune', 5]]], ['🇺🇸', 'United States', 31, [['New York', 12], ['San Francisco', 11], ['Austin', 8]]],
  ['🇩🇪', 'Germany', 15, [['Berlin', 10], ['Munich', 5]]], ['🇬🇧', 'United Kingdom', 4, [['London', 4]]], ['🇧🇷', 'Brazil', 2, [['São Paulo', 2]]], ['🇦🇺', 'Australia', 2, [['Sydney', 2]]]];
function Ranking() {
  const [open, setOpen] = useState('India');
  return (
    <section className="so-card">
      <header><b>Where they are</b><span>Click a country for its cities</span></header>
      <ol className="so-rank">
        {COUNTRIES.map(([flag, name, share, cities], i) => (
          <li key={name} className={open === name ? 'open' : undefined}>
            <button onClick={() => setOpen(o => (o === name ? null : name))} aria-expanded={open === name}>
              <span className="so-n">{i + 1}</span><span className="so-flag">{flag}</span>{name}
              <span className="so-rbar"><i style={{ width: `${(share / 46) * 100}%` }} /></span><b>{share}%</b>
            </button>
            {open === name && <ul>{cities.map(([c, v]) => <li key={c}>{c}<span className="so-rbar"><i style={{ width: `${(v / cities[0][1]) * 100}%` }} /></span><b>{v}%</b></li>)}</ul>}
          </li>
        ))}
      </ol>
    </section>
  );
}

function Tiles() {
  const [hot, setHot] = useState(null);
  const [first, ...rest] = COUNTRIES;
  const tile = ([flag, name, share, cities], i) => (
    <div key={name} className={`so-tile${hot === name ? ' hot' : ''}`} style={{ flex: share, background: INK[Math.min(5, i + 2)] }}
      onPointerEnter={() => setHot(name)} onPointerLeave={() => setHot(null)}>
      <span>{flag} {name}</span><strong>{share}%</strong>
      {hot === name && <small>{cities.map(c => c[0]).join(' · ')}</small>}
    </div>
  );
  return (
    <section className="so-card">
      <header><b>Where they are</b><span>Tiles sized by share of visitors · hover for cities</span></header>
      <div className="so-tiles">
        {tile(first, 0)}
        <div className="so-tcol">{rest.slice(0, 2).map((r, i) => tile(r, i + 1))}<div className="so-trow">{rest.slice(2).map((r, i) => tile(r, i + 3))}</div></div>
      </div>
    </section>
  );
}


// ── C options ─────────────────────────────────────────────────────────────────
// How visitors move C: drop-off — visitors left at each step, stacked by where they came from
const SOURCES = [['Direct', [13, 13, 6, 1]], ['x.com', [6, 6, 2, 0]], ['Google', [3, 3, 1, 1]]];
const STEP_NAMES = ['Arrived', 'Saw a page', 'Kept browsing', 'Contacted'];
function DropOff() {
  const [hi, setHi] = useState(null);
  const W = 900, H = 220, top = 22, n = STEP_NAMES.length;
  const x = i => (i / (n - 1)) * W, y = v => H - (v / top) * (H - 10);
  let base = Array(n).fill(0);
  const layers = SOURCES.map(([name, vals], si) => {
    const lo = base, hi2 = base.map((b, i) => b + vals[i]); base = hi2;
    const edge = arr => arr.map((v, i) => `${x(i)},${y(v)}`);
    return { name, si, d: `M${edge(hi2).join(' L')} L${edge(lo).reverse().join(' L')} Z` };
  });
  const totals = base, cur = hi ?? n - 1;
  return (
    <section className="so-card so-wide">
      <header><b>Where people drop off</b><span>Visitors still here at each step, by where they came from · hover a step</span></header>
      <div className="so-drop">
        <div className="so-dplot" onPointerLeave={() => setHi(null)}
          onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); setHi(Math.round(((e.clientX - r.left) / r.width) * (n - 1))); }}>
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label="Visitors remaining at each step">
            {[0, .5, 1].map(f => <line key={f} x1="0" x2={W} y1={y(top * f)} y2={y(top * f)} className="gy-grid" />)}
            {layers.map(l => <path key={l.name} d={l.d} style={{ fill: INK[l.si + 1] }} className="so-layer" />)}
            <line x1={x(cur)} x2={x(cur)} y1="0" y2={H} className="gy-cross" />
          </svg>
          <div className="so-dx">{STEP_NAMES.map((s, i) => (
            <span key={s} className={i === cur ? 'on' : undefined} style={{ left: `${(i / (n - 1)) * 100}%` }}>
              <b>{totals[i]}</b>{s}{i > 0 && <em className={totals[i] / totals[i - 1] < .5 ? 'bad' : undefined}>−{totals[i - 1] - totals[i]}</em>}
            </span>
          ))}</div>
        </div>
        <ul className="so-dlegend">
          <li className="k">{STEP_NAMES[cur]}</li>
          {SOURCES.map(([name, vals], si) => <li key={name}><i style={{ background: INK[si + 1] }} />{name}<b>{vals[cur]}</b></li>)}
          <li className="sum">Total<b>{totals[cur]}</b></li>
        </ul>
      </div>
    </section>
  );
}

// When they visit C: punch card — day × hour, dot size = visitors
function PunchCard() {
  const [hot, setHot] = useState(null);
  const grid = DAYS.map((_, d) => byDay(d)), max = Math.max(...grid.flat());
  const busiest = grid.flat().indexOf(max), bd = Math.floor(busiest / 24), bh = busiest % 24;
  const [d, h] = hot ?? [bd, bh];
  return (
    <section className="so-card so-wide">
      <header><b>When they visit</b><span>Each dot is an hour; bigger means more visitors · hover a dot</span></header>
      <div className="so-punch" onPointerLeave={() => setHot(null)}>
        <span />{Array.from({ length: 24 }, (_, i) => <span key={i} className="so-ph">{i % 3 === 0 ? fmtH(i) : ''}</span>)}
        {grid.map((row, di) => [<span key={'d' + di} className="so-pd">{DAYS[di]}</span>, ...row.map((v, hi) => (
          <span key={di + '-' + hi} className={`so-pc${di === d && hi === h ? ' on' : ''}`} onPointerEnter={() => setHot([di, hi])}>
            <i style={{ width: `${18 * Math.sqrt(v / max) + 3}px`, height: `${18 * Math.sqrt(v / max) + 3}px`, background: INK[Math.max(1, 5 - Math.round((v / max) * 4))] }} />
          </span>
        ))])}
      </div>
      <p className="so-note"><b>{DAYS[d]} {fmtH(h)}–{fmtH((h + 1) % 24)}</b> · {grid[d][h]} visitors{hot ? '' : ' — your busiest hour'}</p>
    </section>
  );
}

// ── D options ─────────────────────────────────────────────────────────────────
// How visitors move D: icicle — source, then page inside it, then outcome inside that; widths = visitors
const TREE = [
  ['Direct', [['Home', [['Left', 6], ['Kept browsing', 2], ['Contacted', 1]]], ['Work', [['Kept browsing', 2], ['Left', 1]]], ['About', [['Left', 1]]]]],
  ['x.com', [['Home', [['Left', 2], ['Kept browsing', 1]]], ['Work', [['Kept browsing', 2], ['Left', 1]]]]],
  ['Google', [['Home', [['Contacted', 1], ['Left', 1]]], ['About', [['Kept browsing', 1]]]]],
];
const sum = n => (Array.isArray(n[1]) ? n[1].reduce((a, c) => a + sum(c), 0) : n[1]);
function Icicle() {
  const [hot, setHot] = useState(null);   // 'Direct' | 'Direct/Home' | 'Direct/Home/Left'
  const total = TREE.reduce((a, n) => a + sum(n), 0);
  const on = path => hot && (hot.startsWith(path) || path.startsWith(hot));
  const cell = (path, name, v, depth) => (
    <div key={path} className={`so-ice d${depth}${hot ? (on(path) ? ' on' : ' dim') : ''}${name === 'Contacted' ? ' good' : ''}`} style={{ flex: v }}
      onPointerEnter={() => setHot(path)} data-tip={`${path.split('/').join(' → ')} · ${v}`} data-tip-side="top">
      <span>{name}</span><b>{v}</b>
    </div>
  );
  const path = hot ? hot.split('/') : null;
  return (
    <section className="so-card so-wide">
      <header><b>How visitors move</b><span>Where from → page → what they did, each row splits the one above · hover a block</span></header>
      <div className="so-icicle" onPointerLeave={() => setHot(null)}>
        <div className="so-irow">{TREE.map(n => cell(n[0], n[0], sum(n), 0))}</div>
        <div className="so-irow">{TREE.flatMap(([s, pages]) => pages.map(pg => cell(`${s}/${pg[0]}`, pg[0], sum(pg), 1)))}</div>
        <div className="so-irow">{TREE.flatMap(([s, pages]) => pages.flatMap(([pg, outs]) => outs.map(([o, v]) => cell(`${s}/${pg}/${o}`, o, v, 2))))}</div>
      </div>
      <p className="so-note">{path ? <><b>{path.join(' → ')}</b> · {(() => { let n = ['', TREE]; for (const k of path) n = n[1].find(c => c[0] === k); return sum(n); })()} of {total} visitors</> : <>{total} visitors · hover a block to follow a path</>}</p>
    </section>
  );
}

// When they visit D: ridgeline — one curve per day, 24 hours across, peaks marked
function Ridges() {
  const [hot, setHot] = useState(null);
  const grid = DAYS.map((_, d) => byDay(d)), max = Math.max(...grid.flat());
  const W = 960, rowH = 34, amp = 58, H = rowH * DAYS.length + amp;
  const x = h => (h / 23) * W;
  return (
    <section className="so-card so-wide">
      <header><b>When they visit</b><span>Each day is a curve across 24 hours · hover a day</span></header>
      <div className="so-ridge" onPointerLeave={() => setHot(null)}>
        <div className="so-rlabels" style={{ paddingTop: amp - 10 }}>{DAYS.map((d, i) => <span key={d} className={hot === i ? 'on' : undefined} style={{ height: rowH }}>{d}</span>)}</div>
        <div className="so-rplot">
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label="Visitors by hour for each day of the week">
            {grid.map((row, d) => {
              const base = amp + d * rowH, pts = row.map((v, h) => `${x(h)},${base - (v / max) * amp}`);
              const peak = row.indexOf(Math.max(...row));
              return (
                <g key={d} className={hot == null ? undefined : hot === d ? 'on' : 'dim'} onPointerEnter={() => setHot(d)}>
                  <path d={`M0,${base} L${pts.join(' L')} L${W},${base} Z`} className="so-rfill" />
                  <path d={`M${pts.join(' L')}`} className="so-rline" />
                  <line x1={x(peak)} x2={x(peak)} y1={base - (row[peak] / max) * amp} y2={base} className="so-rpeak" />
                </g>
              );
            })}
          </svg>
          <div className="so-hx"><span>12am</span><span>6am</span><span>12pm</span><span>6pm</span><span>11pm</span></div>
        </div>
      </div>
      <p className="so-note">{hot == null ? <>Weekdays peak mid-afternoon; weekends stay quieter all day.</> : <><b>{DAYS[hot]}</b> · busiest at {fmtH(grid[hot].indexOf(Math.max(...grid[hot])))} · {grid[hot].reduce((a, b) => a + b, 0)} visitors</>}</p>
    </section>
  );
}

export default function AnalyticsSections() {
  const only = useSearchParams()[0].get('only');   // ?only=move|when|where shows one section's options
  return (
    <AnalyticsLab>
      <div className="so">
        {[['How visitors move', <Funnel key="a" />, <Paths key="b" />, <DropOff key="c" />, <Icicle key="d" />], ['When they visit', <Clock key="a" />, <HourBars key="b" />, <PunchCard key="c" />, <Ridges key="d" />], ['Where they are', <Ranking key="a" />, <Tiles key="b" />]].filter(([t]) => !only || t.toLowerCase().includes({ move: 'move', when: 'when', where: 'where' }[only])).map(([t, a, b, c, d]) => (
          <div key={t} className="so-group"><h3>{t}<span>{d ? 'A · B · C · D' : 'A · B'}</span></h3><div className="gy so-pair">{a}{b}{c}{d}</div></div>
        ))}
      </div>
    </AnalyticsLab>
  );
}
