// Restored 2026-12-01 at the user's request: the three analytics versions from before the gauges work (overview · map first · bento).
// Analytics "Explore" variations (bklit-style charts you can touch), all greyscale on the --viz-* ramp in tokens.css.
//   overview  scrub cards · timeline · map · flow + heatmap (one scrolling column)
//   map       the map is the hero; a daily bar scrubber drives it; stats sit on top
//   bento     everything on one screen in tiles, no scrolling
// Shared state: `day` (hovered / scrubbed day, null = all 30 days) drives the timeline, the map and the readouts.
// ponytail: sample numbers and a hand-drawn 5° coastline; hand-rolled SVG, no chart lib.
import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { WORLD_GRID } from './worldgrid.js';
import { RankedLegend, Board, HOURS, PAGES as TOP_PAGES } from '../analytics-colour/index.jsx';   // pieces from the colour version
import { List, TECH } from './Gauges.jsx';
import { FLAGS } from './Explore.jsx';
import DateRangePicker, { LAST30, presetName } from '../../../components/DateRangePicker/DateRangePicker.jsx';
import { ArrowUpRight, ArrowDownRight, File, Info, Users, Eye, Timer, Activity, Globe, FileText, Monitor, Clock, ChevronDown, Calendar, Maximize2, Search, Compass } from 'lucide-react';

// ── data ──────────────────────────────────────────────────────────────────────
// 30 days of Nov 2026 (Nov 1 is a Sunday). Published on the 26th.
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
// sample visitors for any calendar day (same curve as November, continued either side) — lets the card filters pick any range
const dayAt = date => {
  const i = Math.round((date - new Date(2026, 10, 1)) / 864e5), wk = date.getDay() === 0 || date.getDay() === 6;
  const v = Math.max(20, Math.round(108 + 7 * Math.sin(i / 3.1) + 4 * Math.sin(i * 1.7) + i * .35 - (wk ? 6 : 0) + (i >= 25 ? 8 : 0)));
  return { d: date.getDate(), date, label: `${MON[date.getMonth()]} ${date.getDate()}`, wk, v };
};
const daysIn = ([a, b]) => { const out = []; for (let t = new Date(a); t <= b; t = new Date(t.getFullYear(), t.getMonth(), t.getDate() + 1)) out.push(dayAt(t)); return out; };
const DAYS = Array.from({ length: 30 }, (_, i) => {
  const d = i + 1, wk = i % 7 === 0 || i % 7 === 6;
  // a realistic month: a gentle plateau (~60–130 visits a day), weekends a little lower, a lift after publishing on the 26th
  const v = Math.round(108 + 7 * Math.sin(i / 3.1) + 4 * Math.sin(i * 1.7) + i * .35 - (wk ? 6 : 0) + (d >= 26 ? 8 : 0));
  return { d, date: new Date(2026, 10, d), label: `Nov ${d}`, wk, v };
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
  return <em className={`ex-delta ${up ? 'up' : 'down'}`} data-tip="vs previous 30 days" data-tip-side="top"><i>{up ? <ArrowUpRight /> : <ArrowDownRight />}</i>{Math.abs(v)}%</em>;
}
function Scrub({ label, values, total, fmt = v => v, delta, area, day, setDay, h = 56 }) {   // sparkline tinted by the change: green up, red down, fading to nothing below
  const W = 240, max = Math.max(...values, 1), gid = useId().replace(/:/g, ''), tone = delta >= 0 ? 'var(--viz-up)' : 'var(--viz-down)';
  const pts = values.map((v, k) => [(k / (values.length - 1)) * W, h - 4 - (v / max) * (h - 10)]);
  return (
    <section className="ex-card ex-scrub">
      <header><span>{label}</span><Delta v={delta} /></header>
      <strong>{day == null ? total : fmt(values[day])}</strong>
      <span className="ex-when">{dayLabel(day)}</span>
      <svg viewBox={`0 0 ${W} ${h}`} preserveAspectRatio="none" style={{ height: h }} aria-hidden="true"
        onPointerMove={e => setDay(scrubIndex(e, values.length, W))} onPointerLeave={() => setDay(null)}>
        <defs><linearGradient id={gid} x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: tone, stopOpacity: .28 }} /><stop offset="1" style={{ stopColor: tone, stopOpacity: 0 }} /></linearGradient></defs>
        <path d={`${line(pts)} L${W},${h} L0,${h} Z`} fill={`url(#${gid})`} />
        <path d={line(pts)} className="ex-line ex-spark" style={{ stroke: tone }} />
        {day != null && <><line x1={pts[day][0]} x2={pts[day][0]} y1="0" y2={h} className="ex-cross" /><circle cx={pts[day][0]} cy={pts[day][1]} r="3.5" className="ex-dot" style={{ fill: tone }} /></>}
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
// ── line timeline after the reference: label + big total + change, y-axis on the left, dashed grid, a light line over a
// grey wash that fades down and out at both ends; hover = full-height guide, ringed dot, a dark card, the date as a white pill ──
const fullDay = dd => `${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][dd.date.getDay()]}, ${dd.label}`;
function LineTimeline({ day, setDay, title = 'Visitors', h = 260, days = DAYS }) {   // days: the range to draw (cards filter it)
  const DAYS_ = days, LAST_ = days.length - 1, TOTAL_ = days.reduce((t, dd) => t + dd.v, 0), every = Math.max(1, Math.round(days.length / 6));
  const W = 1000, n = Math.max(DAYS_.length, 2), top = Math.ceil((Math.max(...DAYS_.map(dd => dd.v)) * 1.12) / 40) * 40, ticks = [1, .75, .5, .25, 0].map(f => Math.round(top * f));
  const x = k => (k / (n - 1)) * W, y = v => 6 + (1 - v / top) * (h - 6);
  const pts = DAYS_.map((d, k) => [x(k), y(d.v)]);
  const d = day != null ? DAYS_[day] : null;
  return (
    <section className="ex-card ex-line-card">
      <header className="ex-lhead">
        <div><span className="ex-llabel">{title} over time<Info /></span><strong>{TOTAL_.toLocaleString()}</strong></div>
        <Delta v={42.8} /><span className="ex-lvs">vs last month</span>
      </header>
      <div className="ex-lchart">
        <div className="ex-ly" style={{ height: h }}>{ticks.map(t => <span key={t} style={{ top: y(t) }}>{t}</span>)}</div>
        <div className="ex-lplot" style={{ height: h }} onPointerMove={e => setDay(scrubIndex(e, n, W))} onPointerLeave={() => setDay(null)}>
          <svg viewBox={`0 0 ${W} ${h}`} preserveAspectRatio="none" role="img" aria-label="Visitors per day, last 30 days">
            <defs>
              <linearGradient id="exl-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: 'var(--viz-1)', stopOpacity: .2 }} /><stop offset=".45" style={{ stopColor: 'var(--viz-1)', stopOpacity: .07 }} /><stop offset="1" style={{ stopColor: 'var(--viz-1)', stopOpacity: 0 }} /></linearGradient>
              <linearGradient id="exl-edge" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".1" stopColor="#fff" /><stop offset=".9" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
              <mask id="exl-mask"><rect x="0" y="0" width={W} height={h} fill="url(#exl-edge)" /></mask>
            </defs>
            {ticks.map(t => <line key={t} x1="0" x2={W} y1={y(t)} y2={y(t)} className="ex-lgrid" />)}
            <g mask="url(#exl-mask)">
              <path d={`${line(pts)} L${W},${h} L0,${h} Z`} fill="url(#exl-fill)" />
              <path d={line(pts)} className="ex-lline" />
            </g>
            {d && <line x1={pts[day][0]} x2={pts[day][0]} y1="0" y2={h} className="ex-lguide" />}
          </svg>
          {d && <span className="ex-ldot" style={{ left: `${(day / (n - 1)) * 100}%`, top: pts[day][1] }} />}
          {d && (
            <div className={`ex-ltip${day > n * .68 ? ' left' : ''}`} style={{ left: `${(day / (n - 1)) * 100}%`, top: pts[day][1] }}>
              <b>{fullDay(d)}</b><span><i />{title}<em>{d.v}</em></span>
            </div>
          )}
        </div>
        <div className="ex-lx">
          {DAYS_.map((dd, k) => [dd, k]).filter(([, k]) => (k % every === 0 || k === LAST_) && (k === LAST_ || LAST_ - k >= every * .6) && (day == null || Math.abs(k - day) > 1)).map(([dd, k]) => (
            <span key={k} style={{ left: `${(k / (n - 1)) * 100}%` }} className={k === 0 ? 'first' : k === LAST_ ? 'last' : undefined}>{dd.label}</span>
          ))}
          {d && <span className={`ex-lpill${day === 0 ? ' first' : day === LAST_ ? ' last' : ''}`} style={{ left: `${(day / (n - 1)) * 100}%` }}>{d.label}</span>}
        </div>
      </div>
    </section>
  );
}

function Timeline({ day, setDay, h = 240, bars = false, title = 'Visitors', compact }) {
  const W = 1000, pl = 10, pb = 2, n = DAYS.length, top = Math.ceil(Math.max(...DAYS.map(dd => dd.v)) * 1.2);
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
        <defs>
          <linearGradient id="ex-fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: 'var(--viz-1)', stopOpacity: .22 }} /><stop offset=".7" style={{ stopColor: 'var(--viz-1)', stopOpacity: .04 }} /><stop offset="1" style={{ stopColor: 'var(--viz-1)', stopOpacity: 0 }} /></linearGradient>
          {/* the fill fades out at both ends so the chart melts into the card */}
          <linearGradient id="ex-edge" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".08" stopColor="#fff" /><stop offset=".92" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <mask id="ex-edges"><rect x="0" y="0" width={W} height={h} fill="url(#ex-edge)" /></mask>
        </defs>
        {[0, top / 2, top].map(t => <line key={t} x1={pl} x2={W - pl} y1={y(t)} y2={y(t)} className="ex-grid" />)}
        {bars
          ? DAYS.map((dd, k) => <rect key={k} x={x(k) - step * .32} width={step * .64} y={y(dd.v)} height={h - pb - y(dd.v)} rx="2"
              className={`ex-bar${k === cur ? ' on' : ''}${dd.d === PUBLISHED ? ' pub' : ''}`} />)
          : <><path d={`${line(pts)} L${x(n - 1)},${h - pb} L${x(0)},${h - pb} Z`} fill="url(#ex-fade)" mask="url(#ex-edges)" /><path d={line(pts)} className="ex-line" /></>}
        <line x1={x(0)} x2={x(n - 1)} y1={y(my - b * mx)} y2={y(my + b * mx)} className="ex-trend" />
        <line x1={x(PUBLISHED - 1)} x2={x(PUBLISHED - 1)} y1="4" y2={h - pb} className="ex-mark" />
        {day != null && !bars && <line x1={pts[day][0]} x2={pts[day][0]} y1="0" y2={h - pb} className="ex-guide" />}
        {!bars && <circle cx={pts[cur][0]} cy={pts[cur][1]} r="4.5" className="ex-dot ring" />}
      </svg>
      {day != null && !bars && (   // tooltip card next to the point
        <div className={`ex-tip${day > n * .7 ? ' left' : ''}`} style={{ left: `${(pts[day][0] / W) * 100}%`, top: 56 + (pts[day][1] / h) * h }}>
          <b>{d.label}{d.wk ? ' · weekend' : ''}</b><span><i />{title}<em>{d.v}</em></span>
        </div>
      )}
      {/* dates as HTML so they never stretch with the chart */}
      <div className="ex-axis" aria-hidden="true">
        {DAYS.filter((_, k) => (k % 5 === 0 || k === LAST) && (day == null || Math.abs(k - day) > 2)).map(dd => <span key={dd.d} style={{ left: `${(x(dd.d - 1) / W) * 100}%` }} className={dd.d === 1 ? 'first' : dd.d === 30 ? 'last' : undefined}>{dd.label}</span>)}
        {day != null && <span className="ex-pill" style={{ left: `${(x(day) / W) * 100}%` }}>{d.label}</span>}
      </div>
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
// the colour version's map: real land from Natural Earth on a 1.5° dot grid; each dot knows its country (a–f = PLACES order)
const DOTS = WORLD_GRID.flatMap((row, y) => [...row].map((ch, x) => (ch === '0' ? null : [81 - y * 1.5, -179.25 + x * 1.5, 'abcdef'.indexOf(ch)])).filter(Boolean));
const PLACES = [['India', 22, 79, 12, .46], ['United States', 40, -98, 20, .31], ['Germany', 51, 10, 8, .15], ['United Kingdom', 54, -3, 5, .04], ['Brazil', -12, -50, 12, .02], ['Australia', -25, 134, 14, .02]];
const MORE = [['Canada', .016], ['France', .013], ['Japan', .011], ['Netherlands', .008], ['Singapore', .005], ['Spain', .004]];   // ranking-only sample rows
const FLAG = { ...FLAGS, Canada: '🇨🇦', France: '🇫🇷', Japan: '🇯🇵', Netherlands: '🇳🇱', Singapore: '🇸🇬', Spain: '🇪🇸' };
// a scroller that reports whether there's more above / below, for the edge fades
function useScrollEdges(dep) {
  const ref = useRef(null), [edges, setEdges] = useState({ up: false, down: false });
  const check = () => { const el = ref.current; if (el) setEdges({ up: el.scrollTop > 2, down: el.scrollTop + el.clientHeight < el.scrollHeight - 2 }); };
  useEffect(() => { check(); const ro = new ResizeObserver(check); if (ref.current) ro.observe(ref.current); return () => ro.disconnect(); }, [dep]);   // eslint-disable-line react-hooks/exhaustive-deps
  return [ref, edges, check];
}
const CITIES = {   // [name, lat, lon, share of the country, 'l' = label on the left]
  India: [['Bengaluru', 13, 77.6, .4], ['Mumbai', 19.1, 72.9, .3, 'l'], ['Delhi', 28.6, 77.2, .2], ['Kochi', 10, 76.3, .1, 'l']],
  'United States': [['San Francisco', 37.8, -122.4, .45], ['New York', 40.7, -74, .35], ['Austin', 30.3, -97.7, .2]],
  Germany: [['Berlin', 52.5, 13.4, .6], ['Munich', 48.1, 11.6, .4, 'l']],
  'United Kingdom': [['London', 51.5, -0.1, 1]], Brazil: [['São Paulo', -23.5, -46.6, 1]], Australia: [['Sydney', -33.9, 151.2, .6], ['Melbourne', -37.8, 145, .4, 'l']],
};
const mapX = lon => (lon + 180) * 2 + 5, mapY = lat => (80 - lat) * 2;   // viewBox 730 × 280 (2 units per degree)

// layout: 'full' (map + list + date slider) · 'hero' (big map + list, scrubbed by the bars below) · 'tile' (map + top three)
function RankedList({ list, top, hot, setHot }) {   // the numbered country list; scrolls inside the map's height, fading at whichever edge has more
  const [ref, { up, down }, check] = useScrollEdges(list.length);
  return (
    <div ref={ref} onScroll={check} className={`hp ex-ranked${up ? ' more-up' : ''}${down ? ' more-down' : ''}`}>
      <RankedLegend cols={1} items={list.map(p => ({ name: p.name, value: p.count, flag: FLAG[p.name] }))} colors={list.map(p => shade(.35 + Math.min(1, p.count / top) * .55))}
        hot={hot ? list.findIndex(p => p.name === hot) : null} onHot={i => setHot(i == null ? null : list[i]?.name ?? null)} unit={v => v.toLocaleString()} />
    </div>
  );
}
export function VisitorMap({ day, setDay, layout = 'full', ranked = false, total, when, view = '0 0 730 280' }) {   // view: crop the empty ocean at the sides to draw the land bigger ·   // ranked: the colour version's numbered list beside the map
  const [hot, setHot] = useState(null);
  const n = day == null ? (total ?? TOTAL) : DAYS[day].v;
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
        <span className="ex-read"><strong>{n.toLocaleString()}</strong> {day == null ? (when ?? 'in the last 30 days') : `on ${DAYS[day].label}`}</span>
        {layout !== 'tile' && !ranked && <span className="ex-unit">Hover a country for its cities</span>}
      </header>
      <div className="ex-mapbody">
        {ranked && hot && cities.length > 0 && <div className="ex-cities-r"><b>{FLAG[hot]} {hot}</b><ul className="ex-cities">{cities.map(({ c, v }) => <li key={c}><span>{c}</span><em>{v.toLocaleString()}</em></li>)}</ul></div>}
        <div className="ex-well">
          <svg viewBox={view} role="img" aria-label="Visitors by country" className={hot ? 'has-hot' : undefined} onPointerMove={over} onPointerLeave={() => setHot(null)}>
            {DOTS.map(([lat, lon, o], di) => {   // countries fill by their real shape, shaded by share; the hovered one goes white
              const row = o >= 0 && rows.find(p => p.name === PLACES[o][0]), g = row ? row.count / top : 0, on = row && hot === row.name;
              return <circle key={di} cx={mapX(lon)} cy={mapY(lat)} r={on ? 1.75 : 1.35} style={row ? { fill: on ? 'var(--viz-1)' : shade(.35 + g * .55) } : undefined} className={row ? `lit${on ? ' on' : ''}` : undefined} />;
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
        {ranked ? (
          <RankedList list={[...list, ...MORE.map(([name, sh]) => ({ name, count: Math.max(1, Math.round(n * sh)) }))]} top={top} hot={hot} setHot={setHot} />
        ) : (
        <ol className="ex-places">
          {list.map(p => (
            <li key={p.name} className={p.name === hot ? 'on' : hot ? 'dim' : undefined} onPointerEnter={() => setHot(p.name)} onPointerLeave={() => setHot(null)}>
              <div className="ex-prow" style={{ '--w': `${(p.count / top) * 100}%` }}><span>{p.name}</span><em>{p.count}</em></div>
              {p.name === hot && layout !== 'tile' && <ul className="ex-cities">{cities.map(({ c, v }) => <li key={c}><span>{c}</span><em>{v}</em></li>)}</ul>}
            </li>
          ))}
        </ol>
        )}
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
function WhenHours() {   // bars after the reference: near-black gradient bars, the hovered (or busiest) one lit white, a dashed guide to the axis with a value pill
  const [set, setSet] = useState('all'), [hot, setHot] = useState(null);
  const data = HOURS.map(([wd, we]) => (set === 'all' ? wd + we : set === 'wd' ? wd : we));
  const max = Math.max(...data), scale = Math.ceil((max * 1.15) / 20) * 20, peak = data.indexOf(max), cur = hot ?? peak, H = 220;
  const hr = h => `${h % 12 || 12}${h < 12 ? 'am' : 'pm'}`;
  return (
    <section className="ex-card ex-hours">
      <header>
        <div className="ex-ht"><b>When they visit</b><span className="ex-read"><strong>{data.reduce((a, b) => a + b, 0).toLocaleString()}</strong> visits by hour of day</span></div>
        <div className="seg ex-hseg" role="tablist">{[['all', 'All'], ['wd', 'Weekdays'], ['we', 'Weekends']].map(([k, l]) => <button key={k} role="tab" aria-selected={set === k} className={set === k ? 'on' : undefined} onClick={() => setSet(k)}>{l}</button>)}</div>
      </header>
      <div className="ex-hchart" onPointerLeave={() => setHot(null)}>
        <div className="ex-hplot" style={{ height: H }}>
          {[0, .25, .5, .75, 1].map(f => <i key={f} className="ex-hgridline" style={{ bottom: `${f * 100}%` }} />)}
          <span className="ex-hguide" style={{ bottom: `${(data[cur] / scale) * 100}%`, left: `${((cur + .5) / 24) * 100}%` }}><em>{hr(cur)} : {data[cur]}</em></span>
          {data.map((v, i) => (
            <div key={i} className={`ex-hcol${i === cur ? ' on' : ''}`} onPointerEnter={() => setHot(i)}>
              <i style={{ height: `${Math.max(2, (v / scale) * 100)}%` }} />
            </div>
          ))}
        </div>
        <div className="ex-hy">{[1, .75, .5, .25, 0].map(f => <span key={f}>{Math.round(scale * f)}</span>)}</div>
        <div className="ex-hx">{[0, 6, 12, 18, 23].map(i => <span key={i} style={{ left: `${((i + .5) / 24) * 100}%` }}>{hr(i)}</span>)}</div>
      </div>
    </section>
  );
}

// ── hour bars for the cards version, built after the Kravio "Ticket Volume Trend": 12 two-hour bars (~70% of their slot),
// each a gradient hairline over a dark gap over a soft fill; the active one solid white→grey with a dot on its top-left corner,
// a dashed white guide out to the axis and a pointer label; gridlines fade in and out at both ends, the end bars dim ──
function HourBars({ k = 1, slots = 12, H = 246 }) {   // k: range length ÷ 30 days · slots: 12 two-hour bars, or 6 four-hour blocks in a narrow card
  const [set, setSet] = useState('all'), [hot, setHot] = useState(null);
  const hourly = HOURS.map(([wd, we]) => Math.round((set === 'all' ? wd + we : set === 'wd' ? wd : we) * k));
  const w = 24 / slots, data = Array.from({ length: slots }, (_, i) => hourly.slice(i * w, i * w + w).reduce((a, b) => a + b, 0));
  const max = Math.max(...data), step = Math.ceil((max * 1.08) / 4 / 10) * 10, scale = step * 4, peak = data.indexOf(max), cur = hot ?? peak;
  const h12 = h => h % 12 || 12, ap = h => (h % 24 < 12 ? 'am' : 'pm');
  const span = i => { const a = i * w, b = a + w; if (w === 1) return `${h12(a)}${ap(a)}`;   // hourly bars: just the hour
    return ap(a) === ap(b) ? `${h12(a)}–${h12(b)}${ap(b)}` : `${h12(a)}${ap(a)}–${h12(b)}${ap(b)}`; };
  const pct = v => `${(v / scale) * 100}%`;
  return (
    <section className={`ex-card ex-hours kb${slots <= 6 ? ' kb-narrow' : ''}`} style={{ '--slots': slots }}>
      <header>
        <div className="ex-ht"><span className="ex-read"><strong>{hourly.reduce((a, b) => a + b, 0).toLocaleString()}</strong> visits by hour of day</span></div>
        <div className="seg ex-hseg" role="tablist">{[['all', 'All'], ['wd', 'Weekdays'], ['we', 'Weekends']].map(([k, l]) => <button key={k} role="tab" aria-selected={set === k} className={set === k ? 'on' : undefined} onClick={() => setSet(k)}>{l}</button>)}</div>
      </header>
      <div className="kb-chart">
        <div className="kb-plot" style={{ height: H }} onPointerLeave={() => setHot(null)}>
          {[0, 1, 2, 3, 4].map(k => <i key={k} className="kb-grid" style={{ bottom: pct(k * step) }} />)}
          <div className="kb-bars">
            {data.map((v, i) => (
              <div key={i} className={`kb-col${i === cur ? ' on' : ''}`} onPointerEnter={() => setHot(i)}>
                <i style={{ height: pct(v) }} />
              </div>
            ))}
          </div>
          <span className={`kb-guide${slots <= 6 && cur < 4 ? ' flip' : ''}`} style={{ bottom: pct(data[cur]), left: `${((cur + .15) / slots) * 100}%` }}><em>{span(cur)} : {data[cur]}</em></span>
        </div>
        <div className="kb-y" style={{ height: H }}>{[4, 3, 2, 1, 0].map(k => <span key={k} style={{ bottom: pct(k * step) }}>{k * step}</span>)}</div>
        <div className="kb-x">{data.map((_, i) => <span key={i}>{slots > 6 && (i * w) % 4 ? '' : `${h12(i * w)}${ap(i * w)}`}</span>)}</div>
      </div>
    </section>
  );
}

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

// ── card shell (after the Kravio reference): a hatched outer card with its own header, the widget sat in an inset darker panel ──
export function Shell({ icon: Icon, title, right, className = '', onExpand, children }) {   // with a control: icon · title … control; without: title … icon (as the reference)
  return (
    <section className={`ex-shell${right ? ' has-ctl' : ''} ${className}`}>
      <header>{right && <Icon aria-hidden="true" />}<b>{title}</b><span className="ex-shell-r">{right ?? <Icon aria-hidden="true" />}</span></header>
      <div className="ex-inner">{children}</div>
      {onExpand && <button type="button" className="ex-expand" onClick={onExpand} aria-label={`Expand ${title}`} data-tip="Expand"><Maximize2 /></button>}
    </section>
  );
}
export function StatCard({ icon, title, value, delta, values, vs = 'vs last month', every = 3, unit = '%', lowIsGood = false }) {   // number + change on the left, an angular sparkline (every 3rd day) bottom-right
  const W = 150, H = 60, gid = useId().replace(/:/g, ''), good = (delta >= 0) !== lowIsGood, tone = good ? 'var(--viz-up)' : 'var(--viz-down)';
  const pts = values.filter((_, k) => k % every === 0), lo = Math.min(...pts), hi = Math.max(...pts);
  const xy = pts.map((v, k) => [(k / (pts.length - 1)) * W, H - 2 - ((v - lo) / (hi - lo || 1)) * (H - 8)]);
  return (
    <Shell icon={icon} title={title} className="ex-sh-stat">
      <div className="ex-stat">
        <div><strong>{value}</strong><span><em className={good ? 'up' : 'down'}>{delta >= 0 ? '+' : '−'}{Math.abs(delta)}{unit}</em> {vs}</span></div>
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id={gid} x1="0" y1="0" x2="0" y2="1"><stop offset="0" style={{ stopColor: tone, stopOpacity: .3 }} /><stop offset="1" style={{ stopColor: tone, stopOpacity: 0 }} /></linearGradient></defs>
          <path d={`${line(xy)} L${W},${H} L0,${H} Z`} fill={`url(#${gid})`} />
          <path d={line(xy)} fill="none" style={{ stroke: tone }} strokeWidth="1.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
    </Shell>
  );
}
// the card's own date filter: the shell pill opens the shared date range picker
const Range = ({ value, onChange }) => <DateRangePicker value={value} onChange={onChange} triggerClass="ex-shell-pill" renderTrigger={label => <><Calendar />{label}<ChevronDown /></>} />;
const rangeWords = (label, n) => (/^(Today|Yesterday)$/.test(label) ? label.toLowerCase() : /^Last|Month/.test(label) ? `in the ${label.toLowerCase()}` : `over ${n} days`);

// ── version B bottom row (after Vercel's analytics lists): rows with a soft share bar behind the label, the list runs past the
// card and fades out at the bottom; hovering the card shows a floating expand button that opens the full list in a window ──
const PAGES_ALL = [['/', 1790, 4120], ['/work', 1630, 3610], ['/about', 1070, 1980], ['/work/nocturne', 920, 1740], ['/contact', 640, 910],
  ['/work/halcyon', 512, 980], ['/work/ember', 448, 860], ['/journal', 301, 522], ['/journal/on-light', 214, 377], ['/work/tidewater', 188, 341],
  ['/press', 96, 140], ['/privacy', 41, 52]];   // [path, visitors, page views] — sample
const TECH_ALL = {
  Browsers: [...TECH.Browsers, ['Opera', .6], ['Samsung Internet', .4], ['Vivaldi', .2]],
  OS: [...TECH.OS],
  Devices: [['Desktop', 71.2], ['Mobile', 26.9], ['Tablet', 1.9]],
};
const kfmt = v => (v >= 1000 ? `${(v / 1000).toFixed(v >= 10000 ? 0 : 1).replace(/\.0$/, '')}K` : String(v));
export function BarRows({ rows, max }) {   // rows: [{ key, label, value (shown), share (0..1 of the bar) }]
  return (
    <ul className="vb-rows">{rows.map(r => (
      <li key={r.key}><i style={{ width: `${Math.max(4, (r.share / max) * 100)}%` }} /><span>{r.label}</span><b>{r.value}</b></li>
    ))}</ul>
  );
}
export function ExpandModal({ title, cols, wide, onClose, children }) {   // the full view of a card: portalled, Esc / scrim / Close dismiss
  useEffect(() => { const esc = e => e.key === 'Escape' && onClose(); document.addEventListener('keydown', esc, true); return () => document.removeEventListener('keydown', esc, true); }, [onClose]);   // capture: the editor's own key handlers can't swallow it
  return createPortal(
    <div className="vb-scrim" onPointerDown={e => e.target === e.currentTarget && onClose()}>
      <div className={`vb-modal${wide ? ' wide' : ''}`} role="dialog" aria-modal="true" aria-label={title}>
        <header><b>{title}</b>{cols && <span>{cols.map(c => <em key={c}>{c}</em>)}</span>}</header>
        {children}
        <footer><button type="button" className="vb-close" onClick={onClose}>Close</button></footer>
      </div>
    </div>, document.body);
}
export function SearchList({ rows, cols }) {   // modal body for a list: search + rows with share, then the value columns
  const [q, setQ] = useState(''), max = Math.max(...rows.map(r => r.share));
  const shown = rows.filter(r => r.label.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <>
      <label className="vb-search"><Search /><input autoFocus value={q} onChange={e => setQ(e.target.value)} placeholder="Search" /></label>
      <ul className="vb-rows vb-full">{shown.map(r => (
        <li key={r.key}><i style={{ width: `${Math.max(2, (r.share / max) * 100)}%` }} /><span>{r.label}</span>
          {cols.map((c, k) => <b key={c} className={k === 0 ? 'pct' : undefined}>{r.cells[k]}</b>)}</li>
      ))}{!shown.length && <li className="vb-none">No matches</li>}</ul>
    </>
  );
}
function PagesCard() {
  const [open, setOpen] = useState(false), total = PAGES_ALL.reduce((t, p) => t + p[1], 0);
  const rows = PAGES_ALL.map(([path, v, pv]) => ({ key: path, label: path, value: kfmt(v), share: v, cells: [`${Math.round((v / total) * 100) || '<1'}%`, kfmt(v), kfmt(pv)] }));
  return (
    <Shell icon={FileText} title="Top pages" className="vb-card" onExpand={() => setOpen(true)}>
      <div className="vb-body"><div className="vb-head"><span>Page</span><span>Visitors</span></div><BarRows rows={rows} max={PAGES_ALL[0][1]} /></div>
      {open && <ExpandModal title="Pages" cols={['Share', 'Visitors', 'Page views']} onClose={() => setOpen(false)}><SearchList rows={rows} cols={['Share', 'Visitors', 'Page views']} /></ExpandModal>}
    </Shell>
  );
}
// where visitors came from, in % of visitors; the counts always add up to the visitors in the picked range
const SOURCES = [['google.com', 31], ['Direct or unknown', 26], ['instagram.com', 14], ['x.com', 10], ['linkedin.com', 7], ['behance.net', 5], ['bing.com', 3], ['news.ycombinator.com', 2], ['chatgpt.com', 1], ['duckduckgo.com', 1]];
function SourcesCard({ total }) {
  const [open, setOpen] = useState(false), counts = SOURCES.map(([, s]) => Math.round((total * s) / 100));
  counts[0] += total - counts.reduce((a, b) => a + b, 0);   // rounding goes to the biggest
  const rows = SOURCES.map(([name, s], i) => ({ key: name, label: name, value: kfmt(counts[i]), share: counts[i], cells: [`${s}%`, kfmt(counts[i])] }));
  return (
    <Shell icon={Compass} title="Sources" className="vb-card" onExpand={() => setOpen(true)}>
      <div className="vb-body"><div className="vb-head"><span>Came from</span><span>Visitors</span></div><BarRows rows={rows} max={counts[0]} /></div>
      {open && <ExpandModal title="Sources" cols={['Share', 'Visitors']} onClose={() => setOpen(false)}><SearchList rows={rows} cols={['Share', 'Visitors']} /></ExpandModal>}
    </Shell>
  );
}
function TechCard() {
  const [tab, setTab] = useState('Browsers'), [open, setOpen] = useState(false);
  const rows = TECH_ALL[tab].map(([name, v]) => ({ key: name, label: name, value: v < 1 ? '<1%' : `${v}%`, share: v, cells: [v < 1 ? '<1%' : `${v}%`] }));
  return (
    <Shell icon={Monitor} title="Technology" className="vb-card" onExpand={() => setOpen(true)}>
      <div className="vb-body">
        <div className="vb-head"><div className="seg ex-hseg" role="tablist">{Object.keys(TECH_ALL).map(t => <button key={t} role="tab" aria-selected={t === tab} className={t === tab ? 'on' : undefined} onClick={() => setTab(t)}>{t}</button>)}</div><span>Share</span></div>
        <BarRows rows={rows} max={TECH_ALL[tab][0][1]} />
      </div>
      {open && <ExpandModal title={tab} cols={['Share']} onClose={() => setOpen(false)}><SearchList rows={rows} cols={['Share']} /></ExpandModal>}
    </Shell>
  );
}
function HoursCard({ k, wide }) {   // wide: its own full-width row → 24 hourly bars; narrow: 6 four-hour blocks
  const [open, setOpen] = useState(false);
  return (
    <Shell icon={Clock} title="When they visit" className={`vb-chart${wide ? '' : ' vb-card'}`} onExpand={wide ? undefined : () => setOpen(true)}>
      {wide ? <HourBars k={k} slots={24} /> : <HourBars k={k} slots={6} H={190} />}
      {open && <ExpandModal title="When they visit" wide onClose={() => setOpen(false)}><div className="vb-chartwrap ex-v-cards"><HourBars k={k} slots={24} /></div></ExpandModal>}
    </Shell>
  );
}

// cards version: each chart card keeps its own date range from its pill. Visitors over time redraws for the range; the map
// and the hour bars scale to its length (sample data). The stat cards stay on the page range in the top bar.
function CardsLayout({ day, setDay, flat, ds, page: pageRange }) {   // ds: version B restyled on design-system tokens (/lab/analytics-cards-ds)
     // flat: version b — plain shells, one date range (the top bar's) for every card
  const [ownVis, setRVis] = useState(LAST30), [ownMap, setRMap] = useState(LAST30), [ownHrs, setRHrs] = useState(LAST30);
  const top = pageRange || LAST30, rVis = flat ? top : ownVis, rMap = flat ? top : ownMap, rHrs = flat ? top : ownHrs;
  const pill = (value, onChange) => (flat ? undefined : <Range value={value} onChange={onChange} />);
  const [lineDay, setLineDay] = useState(null);
  const visDays = daysIn(rVis), mapDays = daysIn(rMap), hrsDays = daysIn(rHrs);
  const mapTotal = mapDays.reduce((t, d) => t + d.v, 0);
  const mapWhen = rangeWords(presetName(rMap) || '', mapDays.length);
  const page = daysIn(top), pageTotal = page.reduce((t, d) => t + d.v, 0);   // stat cards follow the page range (Last 30 days)
  return (
    <div className={`ex ex-v-overview ex-v-cards${flat ? ' ex-flat' : ''}${ds ? ' ex-ds' : ''}`}>
      <div className="ex-three">
        <StatCard icon={Users} title="Visitors" value={pageTotal.toLocaleString()} delta={42.8} values={page.map(d => d.v)} />
        <StatCard icon={Eye} title="Page views" value={Math.round(pageTotal * 2.3).toLocaleString()} delta={38.1} values={SERIES.views} />
        <StatCard icon={Timer} title="Avg. time on site" value="1m 12s" delta={-6.4} values={SERIES.time} />
      </div>
      <Shell icon={Activity} title="Visitors over time" right={pill(rVis, r => { setRVis(r); setLineDay(null); })}>
        <LineTimeline day={lineDay} setDay={setLineDay} days={visDays} />
      </Shell>
      <Shell icon={Globe} title="Where they are" right={pill(rMap, setRMap)}>
        <VisitorMap day={day} setDay={setDay} ranked total={mapTotal} when={mapWhen} />
      </Shell>
      {flat ? (
        <><div className={ds ? 'ex-three' : 'ex-two-b'}><PagesCard />{ds && <SourcesCard total={pageTotal} />}<TechCard /></div><HoursCard k={hrsDays.length / 30} wide /></>
      ) : (
        <div className="ex-two">
          <Shell icon={FileText} title="Top pages"><div className="hp"><Board title="Top pages" sub="" rows={TOP_PAGES} cols={['Page', 'Visitors']} color="var(--viz-2)" /></div></Shell>
          <Shell icon={Monitor} title="Technology"><div className="hp"><section className="hp-card hp-gy hp-tech"><List unit="Share" tabs={TECH} fmt={x => `${x}%`} trend={false} /></section></div></Shell>
        </div>
      )}
      {!flat && <Shell icon={Clock} title="When they visit" right={pill(rHrs, setRHrs)}><HourBars k={hrsDays.length / 30} /></Shell>}
    </div>
  );
}

// ── the three layouts ─────────────────────────────────────────────────────────
export default function ExploreClassic({ variant = 'overview', range }) {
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
  if (variant === 'cards') {   // same content as the overview; every widget in a shell, the shell's header replaces the widget's title
    return <CardsLayout {...p} />;
  }
  if (variant === 'cards-b') {
    return <CardsLayout {...p} flat page={range} />;
  }
  if (variant === 'cards-ds') return <CardsLayout {...p} flat ds page={range} />;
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
      <LineTimeline {...p} />
      <VisitorMap {...p} ranked />
      <div className="hp ex-hp-row">
        <Board title="Top pages" sub="Most visited pages, last 30 days." rows={TOP_PAGES} cols={['Page', 'Visitors']} color="var(--viz-2)" />
        <section className="hp-card hp-gy hp-tech"><List unit="Share" tabs={TECH} fmt={v => `${v}%`} trend={false} /></section>
      </div>
      <WhenHours />   {/* full width; "How visitors move" left the overview */}
    </div>
  );
}
