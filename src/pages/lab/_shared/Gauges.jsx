// Analytics pieces: stat cards with tick meters over a titled area chart, horizontal daily bars and thin progress-bar
// lists (structure after the Analytics & Reports reference), the live speedometer gauge, and the ray donut.
// Assembled with the map and flow in Explore.jsx. ponytail: sample numbers.
import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Maximize2 } from 'lucide-react';

export const PAGES = [['/', 1790], ['/work', 1630], ['/about', 1070], ['/work/nocturne', 920], ['/contact', 640], ['/blog/light-at-dusk', 410]];
export const REFS = [['google.com', 2560], ['x.com', 1110], ['instagram.com', 826], ['Direct', 642], ['dribbble.com', 491], ['news.ycombinator.com', 343]];
const SPLITS = {
  Channels: [['Direct', 41], ['Search', 27], ['Social', 19], ['Referral', 13]],
  Devices: [['Desktop', 64], ['Mobile', 31], ['Tablet', 5]],
};
export const TECH = {
  Browsers: [['Chrome', 58.4], ['Safari', 21.7], ['Edge', 7.9], ['Firefox', 6.2], ['Arc', 2.6], ['Brave', 1.8]],
  OS: [['macOS', 44.1], ['iOS', 22.6], ['Windows', 19.3], ['Android', 11.2], ['Linux', 2.8]],
};
const SHADES = ['var(--viz-1)', 'var(--viz-3)', 'var(--viz-4)', 'var(--viz-5)'];
const k = n => (n >= 1000 ? `${(n / 1000).toFixed(2).replace(/0$/, '')}K` : String(n));

// ── live gauge: speedometer ──────────────────────────────────────────────────
// Hover a lit bar → that minute's users (bars run oldest → now). New / Returning filter the lit band.
function LiveGauge({ value, max, hot, onHot }) {
  const S = 300, c = S / 2, sweep = 270, start = 135;   // opens at the bottom
  const at = (i, n) => ((start + (sweep * i) / (n - 1)) * Math.PI) / 180;
  const ray = (a, r0, r1) => [c + Math.cos(a) * r0, c + Math.sin(a) * r0, c + Math.cos(a) * r1, c + Math.sin(a) * r1];
  const BARS = 64, lit = Math.round((value / max) * BARS);
  const [shown, setShown] = useState(0);   // sweeps up on load and follows the value
  useEffect(() => { const t = requestAnimationFrame(() => setShown(lit)); return () => cancelAnimationFrame(t); }, [lit]);
  const arc = (r) => { const a0 = at(0, 2), a1 = at(1, 2); return `M${c + Math.cos(a0) * r},${c + Math.sin(a0) * r} A${r},${r} 0 1 1 ${c + Math.cos(a1) * r},${c + Math.sin(a1) * r}`; };
  const pick = e => {   // pointer angle → bar index, only on the lit band
    const r = e.currentTarget.getBoundingClientRect();
    const deg = (Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180) / Math.PI;
    const d = (deg - start + 720) % 360, i = Math.round((d / sweep) * (BARS - 1));
    onHot(d <= sweep && i < shown ? { i, of: shown } : null);
  };
  return (
    <svg className={`gy-gauge${hot ? ' hovering' : ''}`} viewBox={`0 0 ${S} ${S}`} role="img" aria-label={`${value} active users`} onPointerMove={pick} onPointerLeave={() => onHot(null)}>
      {/* outer scale: sparse ticks, every 4th longer */}
      {Array.from({ length: 29 }, (_, i) => { const [x1, y1, x2, y2] = ray(at(i, 29), 134, i % 4 === 0 ? 146 : 140); return <line key={'s' + i} x1={x1} y1={y1} x2={x2} y2={y2} className={`gy-scale${i % 4 === 0 ? ' major' : ''}`} />; })}
      <path d={arc(124)} className="gy-arc" />
      {/* dense band: lit bars bright at the start, fading toward the value; the rest dim */}
      {Array.from({ length: BARS }, (_, i) => {
        const [x1, y1, x2, y2] = ray(at(i, BARS), 86, hot?.i === i ? 122 : 116), on = i < shown;
        const t = shown > 1 ? i / (shown - 1) : 0;   // 0 at the start → 1 at the value
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} className={`gy-bar${on ? ' on' : ''}${hot?.i === i ? ' hot' : ''}`} style={on ? { opacity: hot ? undefined : 1 - t * .62, transitionDelay: hot ? '0ms' : `${i * 9}ms` } : { transitionDelay: `${i * 9}ms` }} />;
      })}
      <circle cx={c} cy={c} r="140" fill="transparent" />{/* hit area */}
    </svg>
  );
}

const PER_MIN = Array.from({ length: 30 }, (_, m) => 3 + Math.round(Math.abs(Math.sin(m * 2.3) * 5 + Math.cos(m * .7) * 3)));   // sample users per minute

export function Live() {
  const [n, setN] = useState(128);
  const [seg, setSeg] = useState(null);   // null | 'new' | 'ret'
  const [hot, setHot] = useState(null);
  useEffect(() => { const t = setInterval(() => !document.documentElement.classList.contains('idle') && setN(v => Math.max(96, Math.min(190, v + Math.round((Math.random() - .45) * 8)))), 3000); return () => clearInterval(t); }, []);
  const neu = 36.7, share = { new: neu / 100, ret: 1 - neu / 100 };
  const count = seg ? Math.round(n * share[seg]) : n;
  const label = seg === 'new' ? 'New users' : seg === 'ret' ? 'Returning users' : 'Active users';
  const ago = hot ? 29 - Math.floor((hot.i / Math.max(1, hot.of)) * 30) : null;   // first bar = 30 min ago, last = now
  const perMin = hot ? Math.max(1, Math.round(PER_MIN[29 - ago] * (seg ? share[seg] : 1))) : null;
  const toggle = k => setSeg(s => (s === k ? null : k));
  return (
    <aside className="gy-live">
      <header><span className="gy-pulse" />Last 30 minutes<button className="gy-link">View realtime<ArrowRight /></button></header>
      <div className="gy-gwrap">
        <LiveGauge value={count} max={200} hot={hot} onHot={setHot} />
        <div className="gy-gnum" aria-live="polite">
          <strong>{hot ? perMin : count}</strong>
          <span>{hot ? (ago === 0 ? `${label} · this minute` : `${label} · ${ago} min ago`) : label}</span>
        </div>
      </div>
      <footer>
        <button aria-pressed={seg === 'new'} className={seg === 'ret' ? 'off' : undefined} onClick={() => toggle('new')}><i className="a" /><u>New</u><b>{neu}%</b></button>
        <button aria-pressed={seg === 'ret'} className={seg === 'new' ? 'off' : undefined} onClick={() => toggle('ret')}><i className="b" /><u>Returning</u><b>{(100 - neu).toFixed(1)}%</b></button>
      </footer>
    </aside>
  );
}

// ── stat cards (tick meter + change) over a titled area chart, after the Analytics & Reports reference ──
// 30 days of Nov. The last 4 days are still to come this month → drawn as a faint, dashed forecast.
const N = 30, TODAY = 25;
const series = (base, amp, f) => Array.from({ length: N }, (_, i) => Math.round(base + amp * Math.sin(i / 3.1) + amp * .45 * Math.cos(i / 1.7) + i * f));
const METRICS = {
  visitors: { label: 'Visitors', total: '2,630', meter: .62, delta: '+8.6% vs last month', good: true, values: series(86, 22, .6) },
  views: { label: 'Page views', total: '6,406', meter: .8, delta: '+0.5% vs last month', good: true, values: series(205, 50, 1.4) },
  bounce: { label: 'Bounce rate', total: '45.3%', meter: .45, delta: '+1.9% more left early', good: false, values: series(45, 3, 0), unit: '%' },
};
const day = i => `Nov ${i + 1}`;
const DOW = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];   // Nov 1 2026 is a Sunday → index 0 = Sun
const longDay = i => `${DOW[(i + 1) % 7]}, Nov ${i + 1}`;
const smooth = pts => pts.map(([x, y], i) => {   // Catmull-Rom → cubic Bézier, so the line reads as a trend, not zig-zags
  if (!i) return `M${x},${y}`;
  const p0 = pts[i - 2] || pts[i - 1], p1 = pts[i - 1], p3 = pts[i + 1] || [x, y];
  return `C${p1[0] + (x - p0[0]) / 6},${p1[1] + (y - p0[1]) / 6} ${x - (p3[0] - p1[0]) / 6},${y - (p3[1] - p1[1]) / 6} ${x},${y}`;
}).join(' ');

function Meter({ value }) {   // 30 ticks, lit up to the value
  return <span className="gy-meter" aria-hidden="true">{Array.from({ length: 30 }, (_, i) => <i key={i} className={i < Math.round(value * 30) ? 'on' : undefined} />)}</span>;
}

export function Overview() {
  const [m, setM] = useState('visitors');
  const [hi, setHi] = useState(null);
  const s = METRICS[m], W = 700, H = 250, max = Math.ceil((Math.max(...s.values) * 1.2) / 10) * 10;
  const x = i => (i / (N - 1)) * W, y = v => 6 + (1 - v / max) * (H - 8);
  const pts = s.values.map((v, i) => [x(i), y(v)]);
  const past = pts.slice(0, TODAY + 1), future = pts.slice(TODAY);
  const grid = [0, .2, .4, .6, .8, 1].map(f => Math.round(max * f));
  const other = m === 'views' ? METRICS.visitors : METRICS.views;   // second line in the hover card
  return (
    <div className="gy-overview">
      <div className="gy-stats" role="tablist">
        {Object.entries(METRICS).map(([key, v]) => (
          <button key={key} role="tab" aria-selected={m === key} className={m === key ? 'on' : undefined} onClick={() => setM(key)}>
            <span>{v.label}</span>
            <strong>{v.total}</strong>
            <Meter value={v.meter} />
            <em className={v.good ? 'good' : 'bad'}>▲ {v.delta}</em>
          </button>
        ))}
      </div>
      <header className="gy-chead"><b>{s.label} by day</b><span>Hover the chart to compare {s.label.toLowerCase()} with {other.label.toLowerCase()}</span></header>
      <div className="gy-chart">
        <div className="gy-y">{grid.slice().reverse().map(g => <span key={g}>{k(g)}{s.unit || ''}</span>)}</div>
        <div className="gy-plot" onPointerLeave={() => setHi(null)}
          onPointerMove={e => { const r = e.currentTarget.getBoundingClientRect(); setHi(Math.max(0, Math.min(TODAY, Math.round(((e.clientX - r.left) / r.width) * (N - 1))))); }}>
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-label={`${s.label} per day, November`} role="img">
            <defs><linearGradient id="gy-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: 'var(--gy-accent, var(--viz-1))', stopOpacity: .14 }} /><stop offset="1" style={{ stopColor: 'var(--gy-accent, var(--viz-1))', stopOpacity: 0 }} /></linearGradient></defs>
            {grid.map(g => <line key={g} x1="0" x2={W} y1={y(g)} y2={y(g)} className="gy-grid" />)}
            {[0, 5, 10, 15, 20, 25, 29].map(i => <line key={'v' + i} x1={x(i)} x2={x(i)} y1="0" y2={H} className="gy-grid" />)}
            <path d={`${smooth(past)} L${x(TODAY)},${H} L0,${H} Z`} fill="url(#gy-fill)" />
            <path d={`${smooth(future)} L${W},${H} L${x(TODAY)},${H} Z`} className="gy-future" />
            <path d={smooth(past)} className="gy-line" /><path d={smooth(future)} className="gy-line dashed" />
            {hi != null && <line x1={pts[hi][0]} x2={pts[hi][0]} y1="0" y2={H} className="gy-cross" />}
          </svg>
          {hi != null && <span className="gy-dot" style={{ left: `${(hi / (N - 1)) * 100}%`, top: `${(pts[hi][1] / H) * 100}%` }} />}
          {hi != null && (
            <div className={`gy-tip${hi >= N - 8 ? ' left' : ''}`} style={{ left: `${(hi / (N - 1)) * 100}%` }}>
              <b>{longDay(hi)}</b>
              <span><i />{s.label}<em>{s.values[hi].toLocaleString()}{s.unit || ''}</em></span>
              <span><i className="b" />{other.label}<em>{other.values[hi].toLocaleString()}</em></span>
            </div>
          )}
        </div>
        <div className="gy-x">{[0, 5, 10, 15, 20, 25, 29].map(i => <span key={i} style={{ left: `${(i / (N - 1)) * 100}%` }} className={hi != null && Math.abs(hi - i) < 3 ? 'on' : undefined}>{day(i)}</span>)}</div>
      </div>
    </div>
  );
}

// ── daily visitors: horizontal bars, value chip at the end, the busiest bar lit; Week / Month ──
const DAILY = {
  Week: [['Mon', 96], ['Tue', 128], ['Wed', 112], ['Thu', 74], ['Fri', 118], ['Sat', 52], ['Sun', 61]],
  Month: [['Week 1', 540], ['Week 2', 690], ['Week 3', 610], ['Week 4', 790]],
};
export function DailyBars() {
  const [tab, setTab] = useState('Week');
  const [hot, setHot] = useState(null);
  const data = DAILY[tab], top = Math.max(...data.map(d => d[1])), scale = Math.ceil(top / 50) * 50;
  const ticks = [1, 2, 3, 4].map(f => Math.round((scale * f) / 4));
  return (
    <section className="gy-daily">
      <header><b>Daily visitors</b><span>Which days bring the most people</span></header>
      <div className="gy-seg wide">{Object.keys(DAILY).map(t => <button key={t} className={t === tab ? 'on' : undefined} onClick={() => { setTab(t); setHot(null); }}>{t}</button>)}</div>
      <div className="gy-hbars" style={{ '--n': ticks.length }}>
        <div className="gy-hx"><span />{ticks.map(t => <span key={t}>{t}</span>)}</div>
        {data.map(([name, v], i) => (
          <div key={name} className={`gy-hrow${v === top ? ' top' : ''}${hot === i ? ' hot' : ''}`} onPointerEnter={() => setHot(i)} onPointerLeave={() => setHot(null)}>
            <span>{name}</span>
            <div className="gy-htrack"><i style={{ width: `${(v / scale) * 100}%` }}><em>{v}</em></i></div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ── lists: name over a thin progress bar, change on the right ─────────────────
const TREND = [15, -12, 14, 22, -4, 9];   // sample change vs last month, by row
export function List({ title, unit, rows, fmt = k, tabs, trend = true }) {
  const [tab, setTab] = useState(tabs ? Object.keys(tabs)[0] : null);
  const data = tabs ? tabs[tab] : rows, top = data[0][1];
  return (
    <section className="gy-list">
      <header>
        {tabs ? <div className="gy-seg">{Object.keys(tabs).map(t => <button key={t} className={t === tab ? 'on' : undefined} onClick={() => setTab(t)}>{t}</button>)}</div> : <b>{title}</b>}
        <span>{unit}</span>
      </header>
      <ul>{data.map(([name, v], i) => (
        <li key={name}>
          <div className="gy-lrow"><span>{name}</span><b>{fmt(v)}</b></div>
          <div className="gy-lbar"><span className="gy-ltrack"><i style={{ width: `${(v / top) * 100}%` }} /></span>
            {trend && <em className={TREND[i] >= 0 ? 'good' : 'bad'}>{TREND[i] >= 0 ? '▲' : '▼'} {Math.abs(TREND[i])}%</em>}</div>
        </li>
      ))}</ul>
      <button className="gy-view">View all<Maximize2 /></button>
    </section>
  );
}

// ── ray donut: rays coloured by slice; hover a slice or its legend row ───────
export function Split({ colors = SHADES }) {
  const [tab, setTab] = useState('Channels');
  const [hot, setHot] = useState(null);
  const data = SPLITS[tab], S = 220, c = S / 2, N = 120;
  const rays = useMemo(() => { const out = []; data.forEach(([, share], si) => { const n = Math.round((share / 100) * N); for (let i = 0; i < n; i++) out.push(si); }); return out.slice(0, N); }, [data]);
  const len = i => 28 + 14 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * .63));   // gentle sunburst variation
  const cur = hot != null ? data[hot] : null;
  return (
    <section className="gy-list gy-split">
      <header><div className="gy-seg">{Object.keys(SPLITS).map(t => <button key={t} className={t === tab ? 'on' : undefined} onClick={() => { setTab(t); setHot(null); }}>{t}</button>)}</div><span>Share</span></header>
      <div className="gy-donut" onPointerLeave={() => setHot(null)}>
        <svg viewBox={`0 0 ${S} ${S}`} aria-hidden="true">
          {rays.map((si, i) => {
            const a = (i / N) * Math.PI * 2 - Math.PI / 2, r0 = 58, r1 = r0 + len(i);
            return <line key={i} x1={c + Math.cos(a) * r0} y1={c + Math.sin(a) * r0} x2={c + Math.cos(a) * r1} y2={c + Math.sin(a) * r1}
              style={{ stroke: colors[si] }} className={hot != null && hot !== si ? 'dim' : undefined} onPointerEnter={() => setHot(si)} />;
          })}
        </svg>
        <div className="gy-dnum"><strong>{cur ? `${cur[1]}%` : '100%'}</strong><span>{cur ? cur[0] : 'Share'}</span></div>
      </div>
      <ul className="gy-legend">{data.map(([name, v], si) => (
        <li key={name} className={hot === si ? 'on' : undefined} onPointerEnter={() => setHot(si)} onPointerLeave={() => setHot(null)}>
          <i style={{ background: colors[si] }} />{name}<em>{v}%</em>
        </li>
      ))}</ul>
    </section>
  );
}

