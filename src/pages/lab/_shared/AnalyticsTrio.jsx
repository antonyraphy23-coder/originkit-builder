// Three Analytics directions, after the Vercel reference's ideas (metrics joined to the chart, a crosshair that says how
// long ago, tabbed lists, rows that filter) in our own surfaces: greys only, colour only on changes.
//   joined  /lab/analytics-joined   one panel: metrics + chart, then the lists
//   explore /lab/analytics-explore  one screen: click a row and everything filters to it
//   days    /lab/analytics-days     pick a day: was it unusual, when, and where did people come from
//   mix     /lab/analytics-cards-days   the design-system cards, with the day bars and the day card from "days"
//   few     /lab/analytics-few     the same page for a new site with a handful of visitors
import { useEffect, useMemo, useRef, useState } from 'react';
import { Upload, ExternalLink, Sparkles, ArrowUp, ArrowDown, ChevronLeft, ChevronRight, X, Users, Eye, CalendarDays, Globe, FileText, Compass, Monitor } from 'lucide-react';
import TabBar from '../../../components/TabBar/TabBar.jsx';
import { SettingsHost } from '../../../components/Settings/Settings.jsx';
import { EditorRail, ChatPanel } from '../../../components/Editor/Editor.jsx';
import StatusBar from '../../../components/StatusBar/StatusBar.jsx';
import GitHubPush from '../../../components/GitHubPush/GitHubPush.jsx';
import SharePopover from '../../../components/SharePopover/SharePopover.jsx';
import PublishPopover from '../../../components/PublishPopover/PublishPopover.jsx';
import { PROJECTS } from '../../../data/projects.js';
import DateRangePicker, { LAST30, presetName, rangeLabel } from '../../../components/DateRangePicker/DateRangePicker.jsx';
import { DAYS, DIMS, FEW, FEW_AGE, FLAGS, METRICS, changes, dayAgo, h12, hourly, list, long, num, pct, short, total, usual, usualOf, weekday, when, windowOf } from './trioData.js';
import { BarRows, ExpandModal, SearchList, Shell, VisitorMap } from './ExploreClassic.jsx';
import '../../draft/DraftPage.css';
import '../../draft-analytics/DraftAnalyticsPage.css';
import './explore.css';
import './trio.css';

const ask = q => { const t = document.querySelector('.chat .composer textarea'); if (!t) return; t.value = q; t.dispatchEvent(new Event('input', { bubbles: true })); t.focus(); t.setSelectionRange(q.length, q.length); };

// ── small pieces ─────────────────────────────────────────────────────────────────────────────────────────────
function Delta({ now, was, lowIsGood, points }) {   // points: a rate changes in points, not percent of itself
  if (!was) return <span className="tr-delta">New</span>;
  const x = points ? now - was : was ? ((now - was) / was) * 100 : 0, n = Math.round(Math.abs(x));
  if (!n) return <span className="tr-delta">No change</span>;
  const up = x > 0, good = up !== !!lowIsGood;
  return <span className={`tr-delta ${good ? 'good' : 'bad'}`} aria-label={`${up ? 'Up' : 'Down'} ${n}${points ? ' points' : '%'}`}>{up ? <ArrowUp /> : <ArrowDown />}{n}{points ? (n === 1 ? ' pt' : ' pts') : '%'}</span>;
}
const Tabs = ({ items, value, onPick, label }) => (
  <div className="seg tr-seg" role="group" aria-label={label}>{items.map(t => <button key={t} type="button" aria-pressed={t === value} className={t === value ? 'on' : undefined} onClick={() => onPick(t)}>{t}</button>)}</div>
);
const Name = ({ dim, name }) => <span className="nm">{dim === 'Countries' && <i aria-hidden="true">{FLAGS[name]}</i>}{name}</span>;

const scale = max => { const mag = 10 ** Math.floor(Math.log10(max / 4)), step = Math.max(1, [1, 2, 2.5, 5, 10].map(k => k * mag).find(x => x * 4 >= max)); return [step, step * Math.ceil(max / step)]; };   // [line every, top line], at most 4 round steps
function Breakdown({ tabs, days, limit, title }) {   // tabbed list: a bar behind each row, count and share always readable
  const [dim, setDim] = useState(tabs[0]), [all, setAll] = useState(false);
  const rows = list(days, dim), top = rows[0].v || 1, shown = all ? rows : rows.slice(0, limit);
  return (
    <section className="tr-card tr-list">
      <header>{tabs.length > 1 ? <Tabs items={tabs} value={dim} label={title} onPick={d => { setDim(d); setAll(false); }} /> : <b>{title}</b>}<span>Visitors</span></header>
      <ul>{shown.map(r => <li key={r.name} style={{ '--w': `${(r.v / top) * 100}%` }}><Name dim={dim} name={r.name} /><em>{pct(r.share)}</em><strong>{num(r.v)}</strong></li>)}</ul>
      {rows.length > limit && <button type="button" className="tr-more" aria-expanded={all} onClick={() => setAll(a => !a)}>{all ? 'Show less' : `Show all ${rows.length}`}</button>}
    </section>
  );
}

// ── line chart: drawn at its real size (text never stretches); hover or ← → moves the crosshair ──────────────────
function Line({ days: range, metric, filter, prev: before, height }) {   // one day picked: its hours instead
  const { days, prev } = useMemo(() => { const one = range.length === 1, today = one && !range[0].ago; return { days: one ? hourly(range[0], today) : range, prev: before && before.length === range.length ? (one ? hourly(before[0], today) : before) : null }; }, [range, before]);
  const hours = range.length === 1, name = q => (hours ? h12(q.hour) : short(q.date));   // prev: the period before, dashed · filter: that slice in white, everyone in grey
  const box = useRef(null), [size, setSize] = useState([0, height || 0]), [hot, setHot] = useState(null);
  useEffect(() => { const ro = new ResizeObserver(([e]) => setSize([e.contentRect.width, e.contentRect.height])); ro.observe(box.current); return () => ro.disconnect(); }, []);
  useEffect(() => setHot(null), [days]);
  const [W, H] = size, m = METRICS[metric], L = 44, R = 8, T = 12, B = 34;
  const main = days.map(d => m.of(d, filter)), back = filter ? days.map(d => m.of(d)) : prev ? prev.map(d => m.of(d)) : null;
  const [step, top] = scale(Math.max(...main, ...(back || []), 1));
  const x = i => L + (i / (days.length - 1)) * (W - L - R), y = v => H - B - (v / top) * (H - B - T);
  const path = (vs, a = 0, b = vs.length) => vs.slice(a, b).map((v, i) => `${i ? 'L' : 'M'}${x(i + a).toFixed(1)},${y(v).toFixed(1)}`).join('');
  const n = days.length, every = Math.max(1, Math.ceil(n / Math.max(2, Math.floor(W / 130)))), d = days[hot];
  const pick = e => { const r = box.current.getBoundingClientRect(); setHot(Math.max(0, Math.min(n - 1, Math.round(((e.clientX - r.left - L) / (W - L - R)) * (n - 1))))); };
  const key = e => { const s = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (s) { e.preventDefault(); setHot(h => Math.max(0, Math.min(n - 1, (h ?? n) + s))); } if (e.key === 'Escape') setHot(null); };
  const say = d && `${long(d.date)}${hours ? ` ${h12(d.hour)}` : ''}: ${m.fmt(main[hot])} ${metric.toLowerCase()}`;
  return (
    <div ref={box} className="tr-line" style={height ? { height } : undefined} tabIndex={0} role="group" aria-label={`${metric} by ${hours ? 'hour' : 'day'}. Use the arrow keys to read each one.`}
      onPointerMove={pick} onPointerLeave={() => setHot(null)} onKeyDown={key} onBlur={() => setHot(null)}>
      {W > 0 && <svg width={W} height={H} aria-hidden="true">
        <defs><linearGradient id="tr-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--text-1)" stopOpacity=".13" /><stop offset="1" stopColor="var(--text-1)" stopOpacity="0" /></linearGradient></defs>
        {Array.from({ length: Math.round(top / step) + 1 }, (_, k) => k * step).map(t => <g key={t}><line className="grid" x1={L} x2={W - R} y1={Math.round(y(t)) + .5} y2={Math.round(y(t)) + .5} /><text x={L - 12} y={y(t) + 4} textAnchor="end">{m.fmt(t)}</text></g>)}
        {back && <path className={filter ? 'all' : 'prev'} d={path(back)} />}
        <path d={`${path(main)}L${x(n - 1)},${y(0)}L${L},${y(0)}Z`} fill="url(#tr-fill)" />
        <path className="now" d={path(main, 0, days[n - 1].ago ? n : n - 1)} />{!days[n - 1].ago && <path className="now part" d={path(main, n - 2)} />}   {/* today isn't over: its last step is dashed */}
        {days.map((q, i) => (n - 1 - i) % every === 0 && (hot === null || Math.abs(x(i) - x(hot)) > 80) && <text key={i} x={x(i)} y={H - 10} textAnchor={i === n - 1 ? 'end' : 'middle'}>{name(q)}</text>)}
        {d && <><line className="cross" x1={x(hot)} x2={x(hot)} y1={T} y2={H - B} />{back && <circle className="dim" cx={x(hot)} cy={y(back[hot])} r="3.5" />}<circle cx={x(hot)} cy={y(main[hot])} r="4.5" /></>}
      </svg>}
      {d && <>
        <span className="tr-ago" style={{ left: Math.max(L + 30, Math.min(W - 40, x(hot))) }}>{hours ? h12(d.hour) : when(d.ago)}</span>
        <div className={`tr-tip${hot > n / 2 ? ' left' : ''}`} style={{ left: x(hot), top: Math.min(Math.max(T, y(main[hot]) - 30), H - 130) }}>
          <b>{long(d.date)}{hours && `, ${h12(d.hour)}`}</b>
          <span><i />{filter ? filter.name : metric}<strong>{m.fmt(main[hot])}</strong></span>
          {back && <span className="dim"><i />{filter ? 'Everyone' : short(prev[hot].date)}<strong>{m.fmt(back[hot])}</strong></span>}
        </div></>}
      <span className="tr-sr" aria-live="polite">{say}</span>
    </div>
  );
}

// ── 1 · joined ───────────────────────────────────────────────────────────────────────────────────────────────
function Joined({ days, prev }) {
  const [metric, setMetric] = useState('Visitors'), [cmp, setCmp] = useState(true);
  return (
    <div className="tr tr-joined">
      <section className="tr-card tr-panel">
        <div className="tr-metrics">
          {Object.entries(METRICS).map(([k, m]) => { const a = total(days, k), b = total(prev, k); return (
            <button key={k} type="button" aria-pressed={k === metric} className={k === metric ? 'on' : undefined} onClick={() => setMetric(k)}>
              <span>{k}</span><strong>{m.fmt(a)}</strong><Delta now={a} was={b} lowIsGood={m.lowIsGood} points={!m.sum} />
            </button>); })}
          <button type="button" className="tr-cmp" role="switch" aria-checked={cmp} onClick={() => setCmp(c => !c)}><i />{days.length === 1 ? 'Day before' : `Previous ${days.length} days`}</button>
        </div>
        <Line days={days} prev={cmp ? prev : null} metric={metric} height={320} />
      </section>
      <div className="tr-2"><Breakdown title="Pages" tabs={['Pages']} days={days} limit={6} /><Breakdown title="Sources" tabs={['Sources']} days={days} limit={6} /></div>
      <div className="tr-2"><Breakdown title="Countries" tabs={['Countries']} days={days} limit={5} /><Breakdown title="Technology" tabs={['Devices', 'Browsers', 'Systems']} days={days} limit={5} /></div>
    </div>
  );
}

// ── 2 · explore ──────────────────────────────────────────────────────────────────────────────────────────────
function Picker({ dims, days, filter, setFilter }) {   // a list you filter by; with a filter from the other list on, its numbers are for those visitors
  const [dim, setDim] = useState(dims[0]), rows = list(days, dim, filter), top = rows[0].v || 1;
  return (
    <section className="tr-card tr-side">
      <Tabs items={dims} value={dim} label="Break down by" onPick={setDim} />
      <ul>{rows.map(r => { const on = filter?.dim === dim && filter.name === r.name; return (
        <li key={r.name}><button type="button" aria-pressed={on} className={on ? 'on' : filter?.dim === dim ? 'off' : undefined} style={{ '--w': `${(r.v / top) * 100}%` }} onClick={() => setFilter(on ? null : { dim, name: r.name })}>
          <Name dim={dim} name={r.name} /><em>{pct(r.share)}</em><strong>{num(r.v)}</strong></button></li>); })}</ul>
    </section>
  );
}
function Explore({ days, prev, filter, setFilter }) {
  const [metric, setMetric] = useState('Visitors');
  const share = filter ? total(days, 'Visitors', filter) / total(days, 'Visitors') : 1;
  return (
    <div className="tr tr-explore">
      <div className="tr-left">
        <div className="tr-who">
          {filter ? <><button type="button" className="tr-chip" onClick={() => setFilter(null)} aria-label={`Remove filter: ${filter.name}`}><Name dim={filter.dim} name={filter.name} /><X /></button><span>{pct(share)} of all visitors</span></>
            : <span>Everyone. Pick a row to see only those visitors.</span>}
        </div>
        <div className="tr-nums">
          {Object.entries(METRICS).map(([k, m]) => { const a = total(days, k, filter), b = total(prev, k, filter); return (
            <button key={k} type="button" aria-pressed={k === metric} className={k === metric ? 'on' : undefined} onClick={() => setMetric(k)}>
              <span>{k}</span><strong>{m.fmt(a)}</strong><Delta now={a} was={b} lowIsGood={m.lowIsGood} points={!m.sum} />
            </button>); })}
        </div>
        <Line days={days} metric={metric} filter={filter} />
        <div className="tr-key">{filter && <><span><i />{filter.name}</span><span className="dim"><i />Everyone</span></>}</div>
      </div>
      <aside className="tr-sides" aria-label="Breakdown">
        <Picker dims={['Sources', 'Pages']} days={days} filter={filter} setFilter={setFilter} />
        <Picker dims={['Countries', 'Devices', 'Browsers', 'Systems']} days={days} filter={filter} setFilter={setFilter} />
      </aside>
    </div>
  );
}

// ── 3 · days ─────────────────────────────────────────────────────────────────────────────────────────────────
const signed = x => (x > 0 ? `+${num(x)}` : x < 0 ? `−${num(-x)}` : '0');
function Plot({ step, top, x, fmt = num, children }) {   // the frame both day charts share: light lines, the scale in a column on the right, labels under the bars
  const lines = Array.from({ length: Math.round(top / step) + 1 }, (_, k) => k * step);
  return <div className="mx-plot"><div className="mx-area">{lines.map(v => <i key={v} className="ln" style={{ bottom: `${(v / top) * 100}%` }} />)}{children}</div><div className="mx-y">{lines.map(v => <span key={v} style={{ bottom: `${(v / top) * 100}%` }}>{fmt(v)}</span>)}</div>{x}</div>;
}
function DayLine({ days, metric, vs, norm, cur, go, inR }) {   // the design-system line chart as a day picker: hover reads a day, click (or ← →) picks it
  const [hot, setHot] = useState(null), n = days.length, H = 260, [step, top] = scale(Math.max(...vs, ...norm)), { fmt } = METRICS[metric];
  const pos = k => `${(k / (n - 1)) * 100}%`, y = v => H - (v / top) * H, pt = (v, k) => `${((k / (n - 1)) * 1000).toFixed(1)},${y(v).toFixed(1)}`;
  const path = (vs, a = 0, b = n) => `M${vs.slice(a, b).map((v, i) => pt(v, i + a)).join(' L')}`;
  const a = days.findIndex(inR), b = n - [...days].reverse().findIndex(inR), whole = b - a === n, live = !days[n - 1].ago, end = live ? n - 1 : n;   // a..b: the picked range; under a week it sits in two quieter weeks
  const every = Math.max(1, Math.round(n / 7)), shown = hot ?? cur, d = hot != null ? days[hot] : null, side = k => (k === 0 ? 'first' : k === n - 1 ? 'last' : undefined);
  const at = e => { const r = e.currentTarget.getBoundingClientRect(); return Math.max(0, Math.min(n - 1, Math.round(((e.clientX - r.left) / r.width) * (n - 1)))); };
  const key = e => { const s = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (s) { e.preventDefault(); setHot(null); go(cur + s); } };
  const x = (
    <div className="ex-lx">
      {days.map((q, k) => (n - 1 - k) % every === 0 && Math.abs(k - shown) > Math.max(1, every * .5) && <span key={q.i} style={{ left: pos(k) }} className={side(k)}>{q.ago ? short(q.date) : 'Today'}</span>)}
      <span className={`ex-lpill ${side(shown) || ''}`} style={{ left: pos(shown) }}>{days[shown].ago ? short(days[shown].date) : 'Today'}</span>
    </div>
  );
  return (
    <Plot step={step} top={top} x={x} fmt={fmt}>
      <div className="ex-lplot mx-line" tabIndex={0} role="slider" aria-label="Pick a day" aria-valuemin={1} aria-valuemax={n} aria-valuenow={cur + 1} aria-valuetext={`${long(days[cur].date)}: ${fmt(vs[cur])} ${metric.toLowerCase()}`}
        onPointerMove={e => setHot(at(e))} onPointerLeave={() => setHot(null)} onClick={e => { go(at(e)); setHot(null); }} onKeyDown={key}>
        <svg viewBox={`0 0 1000 ${H}`} preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="mx-wash" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--viz-1)" stopOpacity=".2" /><stop offset=".45" stopColor="var(--viz-1)" stopOpacity=".07" /><stop offset="1" stopColor="var(--viz-1)" stopOpacity="0" /></linearGradient></defs>
          <path d={`${path(vs)} L1000,${H} L0,${H} Z`} fill="url(#mx-wash)" opacity={whole ? 1 : .4} />
          <path d={path(norm)} className="mx-usual" />
          <path d={path(vs, 0, end)} className={`ex-lline${whole ? '' : ' quiet'}`} />{live && <path d={path(vs, n - 2)} className={`ex-lline part${whole ? '' : ' quiet'}`} />}
          {!whole && b - a > 1 && <path d={path(vs, a, Math.min(b, end))} className="ex-lline" />}
          <line x1={(cur / (n - 1)) * 1000} x2={(cur / (n - 1)) * 1000} y1="0" y2={H} className={`ex-lguide${d && hot !== cur ? ' rest' : ''}`} />
          {d && hot !== cur && <line x1={(hot / (n - 1)) * 1000} x2={(hot / (n - 1)) * 1000} y1="0" y2={H} className="ex-lguide" />}
        </svg>
        <span className="ex-ldot" style={{ left: pos(cur), top: y(vs[cur]) }} />
        {d && hot !== cur && <span className="ex-ldot" style={{ left: pos(hot), top: y(vs[hot]) }} />}
        {d && <div className={`ex-ltip${hot > n * .68 ? ' left' : ''}`} style={{ left: pos(hot), top: Math.max(58, y(vs[hot])) }}><b>{long(d.date)}</b><span><i />{metric}<em>{fmt(vs[hot])}</em></span><span className="us"><i />Usual {weekday(d.date)}<em>{fmt(norm[hot])}</em></span></div>}
      </div>
    </Plot>
  );
}
function Hours({ hours, peak }) {   // 24 bars; the busiest (or the one under the pointer) is lit and labelled
  const [hot, setHot] = useState(null), on = hot ?? peak, [step, top] = scale(Math.max(...hours, 4));
  return (
    <div className="mx-hours"><span>Visitors by hour</span>
      <Plot step={step} top={top} x={<div className="tr-x">{[0, 4, 8, 12, 16, 20].map(h => <span key={h} style={h ? { left: `${((h + .5) / 24) * 100}%` } : { left: 0, transform: 'none' }}>{h12(h)}</span>)}</div>}>
        <div className="mx-cols" onPointerLeave={() => setHot(null)}>{hours.map((v, h) => (
          <div key={h} className={h === on ? 'on' : undefined} onPointerEnter={() => setHot(h)}>{h === on && <em style={{ bottom: `${(v / top) * 100}%` }}>{h12(h)} · {num(v)}</em>}<i style={{ height: `${(v / top) * 100}%` }} /></div>))}</div>
      </Plot>
    </div>
  );
}
function Days({ days: range, words, day, setDay, cards, metric = 'Visitors', top, children }) {   // cards: in design-system shells, with children under them instead of the day's lists · under a week picked: two weeks of context around it, the rest dimmed
  const days = useMemo(() => { if (range.length >= 7) return range; const end = Math.min(DAYS.length, range[range.length - 1].i + 8); return DAYS.slice(Math.max(0, end - 14), end); }, [range]), n = days.length, wrap = useRef(null);
  const inR = q => q.i >= range[0].i && q.i <= range[range.length - 1].i;
  const norm = useMemo(() => days.map(d => usual(d).v), [days]), max = Math.max(...days.map(d => d.v), ...norm);
  const off = i => (norm[i] ? (days[i].v - norm[i]) / norm[i] : 0);
  const stood = useMemo(() => days.map((_, i) => i).filter(i => days[i].ago && inR(days[i]) && Math.abs(off(i)) > 0.25).sort((a, b) => Math.abs(off(b)) - Math.abs(off(a))).slice(0, 3), [days]);   // eslint-disable-line react-hooks/exhaustive-deps
  const fallback = range.length < 7 ? days.findIndex(q => q.i === range[range.length - 1].i) : stood[0] ?? n - 1, cur = day && days.some(d => d.i === day.i) ? days.findIndex(d => d.i === day.i) : fallback, d = days[cur], x = off(cur);
  const go = i => { const k = Math.max(0, Math.min(n - 1, i)); setDay(days[k]); return k; };
  const key = e => { const s = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (s) { e.preventDefault(); wrap.current.children[go(cur + s)]?.focus(); } };
  const src = changes(d, 'Sources')[0], hmax = Math.max(...d.hours), peak = d.hours.indexOf(hmax), every = Math.ceil(n / 8);
  const size = Math.round(Math.abs(x) * 100);
  // cards: the line, its "usual", the days that stood out and the day's headline follow the metric; the picked day doesn't change with it
  const M = METRICS[metric], vals = days.map(q => M.of(q)), norms = useMemo(() => days.map(q => usualOf(q, metric)), [days, metric]);
  const far = i => (M.sum ? ((vals[i] - norms[i]) / (norms[i] || 1)) * 100 : Math.round(vals[i]) - Math.round(norms[i])), unit = k => (M.sum ? '%' : Math.round(Math.abs(k)) === 1 ? ' pt' : ' pts');   // a rate differs in points, counted from the rounded numbers on screen
  const odd = days.map((_, i) => i).filter(i => days[i].ago && inR(days[i]) && Math.abs(far(i)) > (M.sum ? 25 : 5)).sort((a, b) => Math.abs(far(b)) - Math.abs(far(a))).slice(0, 3), gap = far(cur), gapN = Math.round(Math.abs(gap));
  const steps = <><button type="button" className="icon-btn" aria-label="Day before" disabled={!cur} onClick={() => go(cur - 1)}><ChevronLeft /></button><button type="button" className="icon-btn" aria-label="Day after" disabled={cur === n - 1} onClick={() => go(cur + 1)}><ChevronRight /></button></>;
  const cols = (
        <div ref={wrap} className={`tr-bars${n > 120 ? ' many' : ''}`} role="group" aria-label="Pick a day" onKeyDown={key} style={{ '--n': n, '--gap': n > 250 ? '0px' : n > 120 ? '1px' : n > 60 ? '2px' : n > 10 ? '6px' : '16px' }}>
          {days.map((q, i) => (
            <button key={q.i} type="button" tabIndex={i === cur ? 0 : -1} aria-pressed={i === cur} aria-label={`${long(q.date)}: ${num(q.v)} visitors`} className={`${i === cur ? 'on' : ''}${q.ago ? '' : ' now'}${inR(q) ? '' : ' out'}`} onClick={() => setDay(q)}>
              {(i === cur || stood.includes(i)) && <em style={{ bottom: `${(Math.max(q.v, norm[i]) / max) * 100}%` }}>{num(q.v)}</em>}
              <i style={{ height: `${(q.v / max) * 100}%` }} /><s style={{ bottom: `${(norm[i] / max) * 100}%` }} />
            </button>))}
        </div>
  );
  const axis = <div className="tr-x" style={{ '--n': n }}>{days.map((q, i) => (n - 1 - i) % every === 0 && <span key={q.i} style={i === n - 1 && n > 10 ? { right: 0, transform: 'none' } : { left: `${((i + .5) / n) * 100}%` }}>{q.ago ? short(q.date) : 'Today'}</span>)}</div>;
  const picks = stood.length > 0 && <div className="tr-stood"><span>Stood out</span>{stood.map(i => <button key={i} type="button" aria-pressed={i === cur} className={i === cur ? 'on' : undefined} onClick={() => setDay(days[i])}>{short(days[i].date)}<b>{off(i) > 0 ? '+' : '−'}{Math.round(Math.abs(off(i)) * 100)}%</b></button>)}</div>;
  const bars = <>{cols}{axis}{picks}</>;
  const about = (
    <>
        <div className="tr-sum">
          {!cards && <div className="tr-nav"><div><b>{long(d.date)}</b><span>{when(d.ago)}</span></div>{steps}</div>}
          <strong className="big">{num(d.v)}</strong>
          <p>{size < 8 ? <>A normal {weekday(d.date)}{d.ago ? '' : ' so far'}.</> : <><b className={x > 0 ? 'good' : 'bad'}>{size}% {x > 0 ? 'more' : 'fewer'}</b> than a usual {weekday(d.date)}{d.ago ? '' : ' by this time'}.</>} {size >= 25 && x > 0 && <>Most of it came from <b>{src.name}</b>.</>}</p>
        </div>
        <div className="tr-hours">
          <header><b>Through the day</b><span>Busiest at {h12(peak)}</span></header>
          <div className="plot">{d.hours.map((v, h) => <i key={h} className={h === peak ? 'on' : undefined} style={{ height: `${Math.max(1.5, (v / hmax) * 100)}%` }} data-tip={`${h12(h)} · ${num(v)}`} data-tip-side="top" />)}</div>
          <div className="ax">{[0, 4, 8, 12, 16, 20].map(h => <span key={h}>{h12(h)}</span>)}</div>
        </div>
    </>
  );
  if (cards) return (
    <>
      <section className="ex-shell" aria-label={`${metric} by day`}>
        {top}
        <div className="ex-inner"><div className="tr mx-days">{odd.length > 0 && <div className="tr-stood"><span>Stood out</span>{odd.map(i => <button key={i} type="button" aria-pressed={i === cur} className={i === cur ? 'on' : undefined} onClick={() => setDay(days[i])}>{short(days[i].date)}<b>{far(i) > 0 ? '+' : '−'}{Math.round(Math.abs(far(i)))}{unit(far(i))}</b></button>)}</div>}<DayLine key={range[0].i} days={days} metric={metric} vs={vals} norm={norms} cur={cur} go={go} inR={inR} /></div></div>
      </section>
      <section className="ex-shell" aria-live="polite">
        <header><b>{long(d.date)}</b><span className="tr-when">{when(d.ago)}</span><span className="ex-shell-r tr-nav">{steps}</span></header>
        <div className="ex-inner"><div className="tr mx-day">
          <div className="mx-about">
            <span>{metric}</span><strong>{M.fmt(vals[cur])}</strong>
            <p>{gapN < (M.sum ? 8 : 2) ? <>A normal {weekday(d.date)}{d.ago ? '' : ' so far'}.</> : <><b className={(gap > 0) !== !!M.lowIsGood ? 'good' : 'bad'}>{gapN}{unit(gap)} {M.sum ? (gap > 0 ? 'more' : 'fewer') : gap > 0 ? 'higher' : 'lower'}</b> than usual.</>} {M.sum && gapN >= 25 && gap > 0 && <>Most came from <b>{src.name}</b>.</>}</p>
            <dl><div><dt>{d.ago || !M.sum ? `Usual ${weekday(d.date)}` : 'Usual by this time'}</dt><dd>{M.fmt(norms[cur])}</dd></div>{Object.entries(METRICS).filter(([k]) => k !== metric).map(([k, o]) => <div key={k}><dt>{k}</dt><dd>{o.fmt(o.of(d))}</dd></div>)}</dl>
          </div>
          <Hours key={d.i} hours={d.hours} peak={peak} />
        </div></div>
      </section>
      {children}
    </>
  );
  return (
    <div className="tr tr-days">
      <section className="tr-card tr-cal">
        <header><div><strong>{num(total(range, 'Visitors'))}</strong><span>visitors, {words}</span></div><span className="tr-usual"><i />Usual for that weekday</span></header>
        {bars}
      </section>

      <section className="tr-card tr-day" aria-live="polite">{about}</section>

      <div className="tr-3">{['Sources', 'Pages', 'Countries'].map(dim => (
        <section key={dim} className="tr-card tr-diff"><header><b>{dim}</b><span>vs usual</span></header>
          <ul>{changes(d, dim).slice(0, 5).map(r => <li key={r.name}><Name dim={dim} name={r.name} /><strong>{num(r.v)}</strong><em className={r.diff > 0 ? 'good' : r.diff < 0 ? 'bad' : undefined}>{signed(r.diff)}</em></li>)}</ul></section>))}</div>
    </div>
  );
}

// ── 4 · mix: the design-system cards around the two day widgets ──────────────────────────────────────────────────
function ListCard({ icon, title, tabs, days, share }) {   // a design-system list on the same numbers as everything else; share: show % instead of counts
  const [dim, setDim] = useState(tabs[0]), [open, setOpen] = useState(false), data = list(days, dim), top = data[0].v || 1;
  const rows = data.map(r => ({ key: r.name, label: r.name, value: share ? pct(r.share) : num(r.v), share: r.v, cells: [pct(r.share), num(r.v)] })), name = tabs.length > 1 ? dim : title;
  const more = tabs.some(t => Object.keys(DIMS[t]).length > 6);   // the card shows 6 rows in full: only a longer list gets the full view and the fade
  return (
    <Shell icon={icon} title={title} className={`vb-card${more ? '' : ' fits'}`} onExpand={more ? () => setOpen(true) : undefined}>
      <div className="vb-body"><div className="vb-head">{tabs.length > 1 ? <Tabs items={tabs} value={dim} label={title} onPick={setDim} /> : <span>{title === 'Sources' ? 'Came from' : 'Page'}</span>}<span>{share ? 'Share' : 'Visitors'}</span></div><BarRows rows={rows} max={top} /></div>
      {open && <ExpandModal title={name} cols={['Share', 'Visitors']} onClose={() => setOpen(false)}><SearchList rows={rows} cols={['Share', 'Visitors']} /></ExpandModal>}
    </Shell>
  );
}
function Mix({ days, prev, words, day, setDay }) {
  const [metric, setMetric] = useState('Visitors');
  const vs = days.length === 1 ? 'vs day before' : `vs ${days.length} days before`, all = total(days, 'Visitors');
  const top = (   // the numbers are the chart's tabs: one panel, the chosen one lit and underlined
    <div className="mx-tabs" role="group" aria-label="Show on the chart">{Object.entries(METRICS).map(([k, m]) => {
      const a = total(days, k), b = total(prev, k), delta = Math.round(m.sum ? ((a - b) / (b || 1)) * 100 : Math.round(a) - Math.round(b)), good = delta > 0 !== !!m.lowIsGood;
      return <button key={k} type="button" aria-pressed={k === metric} className={k === metric ? 'on' : undefined} onClick={() => setMetric(k)}>
        <span>{k}</span><strong>{m.fmt(a)}</strong><em className={delta ? (good ? 'good' : 'bad') : undefined} data-tip={vs}>{delta > 0 ? '+' : delta < 0 ? '−' : ''}{Math.abs(delta)}{m.sum ? '%' : Math.abs(delta) === 1 ? ' pt' : ' pts'}<span className="tr-sr"> {vs}</span></em></button>;
    })}</div>
  );
  return (
    <div className="ex ex-v-overview ex-v-cards ex-flat ex-ds tr-mix">
      <Days cards top={top} metric={metric} days={days} words={words} day={day} setDay={setDay}>
        <Shell icon={Globe} title="Where they are"><VisitorMap day={null} setDay={() => {}} ranked total={all} when="visitors" view="8 0 714 280" /></Shell>
        <div className="ex-three"><ListCard icon={FileText} title="Top pages" tabs={['Pages']} days={days} /><ListCard icon={Compass} title="Sources" tabs={['Sources']} days={days} /><ListCard icon={Monitor} title="Technology" tabs={['Browsers', 'Systems', 'Devices']} days={days} share /></div>
      </Days>
    </div>
  );
}

// ── 5 · few: the same cards for a new site. With a handful of visitors a percentage, a trend or a "usual" day says nothing, so it shows
// the people themselves: one block each by day, and a row each below. Meant to hand over to Mix at about two weeks and 50 visitors ──
const tally = vs => Object.entries(vs.reduce((t, k) => ({ ...t, [k]: (t[k] || 0) + 1 }), {})).sort((a, b) => b[1] - a[1]);
const FEW_LISTS = { Sources: ['Came from', v => [v.source]], Pages: ['Page', v => [...new Set(v.pages)]], Countries: ['Country', v => [v.country]] };
function Few({ days }) {
  const [ago, setAgo] = useState(null), [hot, setHot] = useState(null), [dim, setDim] = useState('Sources');
  const inR = a => a <= days[0].ago && a >= days[days.length - 1].ago, all = FEW.filter(v => inR(v.ago)), whole = inR(0) && inR(FEW_AGE);
  const picked = ago != null && inR(ago) ? ago : null, rows = picked == null ? all : all.filter(v => v.ago === picked);
  const views = all.reduce((t, v) => t + v.pages.length, 0), deep = all.filter(v => v.pages.length > 1).length;
  const list = tally(all.flatMap(FEW_LISTS[dim][1])).map(([k, n]) => ({ key: k, label: dim === 'Countries' ? <Name dim={dim} name={k} /> : k, value: n, share: n }));
  const people = n => `${n} ${n === 1 ? 'visitor' : 'visitors'}`;
  return (
    <div className="ex ex-v-overview ex-v-cards ex-flat ex-ds tr-mix tr-few">
      <div className="ex-three">{[
        ['Visitors', Users, all.length, whole ? `since you published on ${short(dayAgo(FEW_AGE))}` : 'on the days you picked'],
        ['Page views', Eye, views, all.length ? `about ${num(views / all.length)} for each visitor` : 'none on these days'],
        ['Looked around', FileText, all.length ? `${deep} of ${all.length}` : '0', 'opened more than one page'],
      ].map(([k, icon, v, note]) => <Shell key={k} icon={icon} title={k}><div className="ex-stat"><div><strong>{v}</strong><span>{note}</span></div></div></Shell>)}</div>

      <div className="ex-three">
        <section className="ex-shell fw-wide">
          <header><b>Visitors by day</b></header>
          {/* ponytail: the stack fits 5 full blocks and squeezes after that; Mix takes over long before it matters */}
          <div className="ex-inner"><div className="fw-days" role="group" aria-label="Pick a day">{Array.from({ length: 7 }, (_, k) => FEW_AGE - k).map(a => {
            const vs = all.filter(v => v.ago === a), date = a ? short(dayAgo(a)) : 'Today', off = a < 0 || !inR(a);
            return (
              <button key={a} type="button" disabled={off || !vs.length} aria-pressed={a === picked} aria-label={`${date}: ${people(vs.length)}`} className={`${off ? 'off' : ''}${a === picked ? ' on' : ''}`} onClick={() => setAgo(a === picked ? null : a)}>
                <span className="col"><em>{off ? '' : vs.length}</em>{vs.map(v => <i key={v.id} className={hot === v.id ? 'hot' : undefined} onPointerEnter={() => setHot(v.id)} onPointerLeave={() => setHot(null)} />)}</span>
                <span className="dt">{date}</span>
              </button>);
          })}</div></div>
        </section>
        <Shell icon={Compass} title="Sources and pages" className="vb-card fits">
          <div className="vb-body"><div className="vb-head"><Tabs items={Object.keys(FEW_LISTS)} value={dim} label="Sources and pages" onPick={setDim} /><span>Visitors</span></div>
            {list.length ? <BarRows rows={list} max={list[0].share} /> : <p className="fw-none">No one visited on these days.</p>}</div>
        </Shell>
      </div>

      <section className="ex-shell" aria-live="polite">
        <header><b>{picked == null ? 'Everyone who visited' : long(dayAgo(picked))}</b><span className="tr-when">{picked == null ? '' : people(rows.length)}</span>
          {picked != null && <span className="ex-shell-r"><button type="button" className="fw-all" onClick={() => setAgo(null)}>Show everyone</button></span>}</header>
        <div className="ex-inner"><table className="fw-table">
          <thead><tr><th>Visitor</th><th>Came from</th><th>Pages opened</th><th>When</th></tr></thead>
          <tbody>{rows.map(v => (
            <tr key={v.id} className={hot === v.id ? 'hot' : undefined} onPointerEnter={() => setHot(v.id)} onPointerLeave={() => setHot(null)}>
              <td><span className="nm"><i>{FLAGS[v.country]}</i>{v.country}</span><small>{v.device}</small></td><td>{v.source}</td>
              <td title={v.pages.join(' → ')}>{v.pages.join(' → ')}</td><td>{v.ago ? `${short(dayAgo(v.ago))}, ` : 'Today, '}{v.time}</td>
            </tr>))}{!rows.length && <tr><td className="fw-none">No one visited on these days.</td></tr>}</tbody>
        </table></div>
      </section>
    </div>
  );
}

// ── the editor shell around one of them ──────────────────────────────────────────────────────────────────────
export default function AnalyticsTrio({ view }) {
  const p = PROJECTS.find(x => x.name === 'Glimmer Vale') || PROJECTS[0], site = `${p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.originkit.site`;
  const [range, setRange] = useState(LAST30), { days, prev } = useMemo(() => windowOf(range), [range]), [filter, setFilter] = useState(null), [day, setDay] = useState(null);
  const words = presetName(range)?.toLowerCase() || rangeLabel(range);
  useEffect(() => { document.title = `Analytics · ${p.name} — OriginKit`; }, [p.name]);
  const qs = view === 'few' ? ['Where should I share my link first?', 'What would make more people look around?']
    : view === 'explore' && filter ? [`How do I get more visitors from ${filter.name}?`, `What do ${filter.name} visitors look at?`]
    : (view === 'days' || view === 'mix') && day ? [`What happened on ${short(day.date)}?`, 'How do I get another day like my best one?']
    : view === 'days' || view === 'mix' ? ['What happened on my busiest day?', 'Which weekday should I post on?']
    : ['Which page should I improve first?', 'Where should I share my link next?'];
  return (
    <div className="page page-draft has-tabs is-analytics">
      <TabBar current={{ name: p.name, href: location.pathname, thumb: p.thumb, edited: `Edited ${p.edited}` }}
        actions={<div className="tb-actions"><GitHubPush name={p.name} /><button className="btn btn-outline"><Upload />Export</button><SharePopover /><PublishPopover name={p.name} published /></div>} />
      <EditorRail view="analytics" />
      <main className="workspace an">
        <section className="an-pane">
          <header className="an-head">
            <h1>Analytics</h1>
            <a className="an-site" href={`https://${site}`} target="_blank" rel="noopener" data-tip="Open the live site">{site}<ExternalLink /></a>
            {view !== 'few' && <span className="an-online tr-live"><span className="dot" />4 online</span>}
            <span className="st-fill" />
            <DateRangePicker value={range} onChange={r => { setRange(r); setDay(null); }} />
          </header>
          <div className={`tr-body tr-body-${view}`}>
            {view === 'joined' ? <Joined days={days} prev={prev} /> : view === 'explore' ? <Explore days={days} prev={prev} filter={filter} setFilter={setFilter} /> : view === 'few' ? <Few days={days} /> : view === 'mix' ? <Mix days={days} prev={prev} words={words} day={day} setDay={setDay} /> : <Days days={days} words={words} day={day} setDay={setDay} />}
          </div>
        </section>
        <ChatPanel tab="New chat" placeholder="Ask about your traffic, or describe a change" label="Ask about your traffic">
          <div className="an-suggest"><span className="an-sk"><Sparkles />Ask about your traffic</span>{qs.map(q => <button key={q} type="button" className="an-q" onClick={() => ask(q)}>{q}</button>)}</div>
        </ChatPanel>
      </main>
      <StatusBar draft published={site} />
      <SettingsHost />
    </div>
  );
}
