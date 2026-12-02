// /draft/analytics — analytics for the site being built (rail → Analytics). ?p=<project name> like /draft.
// ponytail: sample numbers per range; the real ones come from the published site's analytics.
import { useEffect, useMemo, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { Upload, ExternalLink, RotateCw, Minus, Sparkles, ChartNoAxesCombined, Send, Link2 } from 'lucide-react';
import EmptyState from '../../components/EmptyState/EmptyState.jsx';
import TabBar from '../../components/TabBar/TabBar.jsx';
import { SettingsHost } from '../../components/Settings/Settings.jsx';
import { EditorRail, ChatPanel } from '../../components/Editor/Editor.jsx';
import StatusBar from '../../components/StatusBar/StatusBar.jsx';
import GitHubPush from '../../components/GitHubPush/GitHubPush.jsx';
import SharePopover from '../../components/SharePopover/SharePopover.jsx';
import PublishPopover from '../../components/PublishPopover/PublishPopover.jsx';
import { PROJECTS } from '../../data/projects.js';
import '../draft/DraftPage.css';
import './DraftAnalyticsPage.css';

const RANGES = { '7d': 'Last 7 days', '30d': 'Last 30 days', '90d': 'Last 90 days', '12m': 'Last 12 months' };
// sample series: [label, visitors]
const DATA = {
  '7d': [['Nov 24', 0], ['Nov 25', 0], ['Nov 26', 8], ['Nov 27', 2], ['Nov 28', 1], ['Nov 29', 2], ['Nov 30', 0]],
  '30d': Array.from({ length: 30 }, (_, i) => [`Nov ${i + 1}`, Math.max(0, Math.round(3 + 3 * Math.sin(i / 3.2) + (i % 7 === 4 ? 5 : 0)))]),
  '90d': Array.from({ length: 13 }, (_, i) => [`W${i + 1}`, Math.round(12 + 9 * Math.sin(i / 2.1) + i)]),
  '12m': ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'].map((m, i) => [m, Math.round(40 + 30 * Math.sin(i / 1.8) + i * 6)]),
};
const LISTS = {
  Pages: [['Home', 13], ['Work', 6], ['About', 3]], Hostnames: [['glimmer-vale.originkit.site', 13]],
  Referrers: [['Direct / none', 13], ['x.com', 4], ['google.com', 2]], Campaigns: [['launch-week', 3]],
  Countries: [['India', '46%'], ['United States', '31%'], ['Germany', '15%'], ['Other', '8%']],
  Devices: [['Desktop', '69%'], ['Mobile', '31%']], Browsers: [['Chrome', '62%'], ['Safari', '31%'], ['Firefox', '7%']],
  'Operating systems': [['macOS', '54%'], ['iOS', '23%'], ['Windows', '15%'], ['Android', '8%']],
};

// smooth line through points (Catmull-Rom → cubic Bézier), clamped so it never dips below the baseline
function smooth(pts, floor) {
  return pts.reduce((d, [x, y], i, a) => {
    if (!i) return `M${x},${y}`;
    const [x0, y0] = a[i - 2] || a[i - 1], [x1, y1] = a[i - 1], [x3, y3] = a[i + 1] || [x, y];
    const c1 = [x1 + (x - x0) / 6, Math.min(floor, y1 + (y - y0) / 6)], c2 = [x - (x3 - x1) / 6, Math.min(floor, y - (y3 - y1) / 6)];
    return `${d} C${c1},${c2} ${x},${y}`;
  }, '');
}

function Spark({ values }) {
  const max = Math.max(...values, 1), W = 128, H = 40;
  const pts = values.map((v, i) => [(i / (values.length - 1)) * W, H - 4 - (v / max) * (H - 8)]);
  return <svg className="an-spark" viewBox={`0 0 ${W} ${H}`} aria-hidden="true"><path d={smooth(pts, H - 4)} /></svg>;
}

function Chart({ series, unit = '' }) {
  const W = 1000, H = 300, padL = 36, padB = 30, max = Math.max(...series.map(s => s[1]), 1);
  const top = Math.ceil(max / 4) * 4 || 4, ticks = [0, 1, 2, 3, 4].map(i => (top / 4) * i);
  const x = i => padL + (i / (series.length - 1)) * (W - padL - 8), y = v => H - padB - (v / top) * (H - padB - 10);
  const pts = series.map(([, v], i) => [x(i), y(v)]), line = smooth(pts, H - padB);
  const every = Math.ceil(series.length / 7);
  return (
    <svg className="an-chart" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" role="img" aria-label="Visitors over time">
      <defs><linearGradient id="an-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".16" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient></defs>
      {ticks.map(t => <g key={t}><line className="an-grid" x1={padL} x2={W - 8} y1={y(t)} y2={y(t)} /><text className="an-ax" x={padL - 12} y={y(t) + 4} textAnchor="end">{Math.round(t)}{unit}</text></g>)}
      <path d={`${line} L${x(series.length - 1)},${H - padB} L${padL},${H - padB} Z`} fill="url(#an-fill)" />
      <path className="an-line" d={line} />
      {series.map(([l], i) => (i % every === 0 || i === series.length - 1) && <text key={l} className="an-ax" x={x(i)} y={H - 8} textAnchor={i === 0 ? 'start' : i === series.length - 1 ? 'end' : 'middle'}>{l}</text>)}
    </svg>
  );
}

function ListCard({ tabs, title, unit }) {
  const [tab, setTab] = useState(tabs[0]);
  const rows = LISTS[tab], top = parseFloat(rows[0][1]);
  return (
    <section className="an-card an-list">
      <header>
        {title && <b>{title}</b>}
        {tabs.length > 1 || !title ? tabs.map(t => <button key={t} className={`an-tab${t === tab ? ' on' : ''}`} aria-pressed={t === tab} onClick={() => setTab(t)}>{t}</button>) : null}
        <span className="an-unit">{unit}</span>
      </header>
      <ul>{rows.map(([k, v]) => <li key={k} style={{ '--w': `${(parseFloat(v) / top) * 100}%` }}><span>{k}</span><em>{v}</em></li>)}</ul>
    </section>
  );
}

// Suggested questions in the chat while the thread is empty, written from what's on screen. Clicking one puts it in the
// chat box (ponytail: straight into the composer's textarea; the agent answers once chat is wired).
function Suggestions({ peak, bounce }) {
  const ask = q => { const t = document.querySelector('.chat .composer textarea'); if (!t) return; t.value = q; t.dispatchEvent(new Event('input', { bubbles: true })); t.focus(); t.setSelectionRange(q.length, q.length); };
  const qs = [peak && `Why did visits spike ${/\d/.test(peak) && !/^W/.test(peak) ? "on" : "in"} ${peak}?`, 'Which page keeps visitors longest?', `How can I lower my ${bounce} bounce rate?`, 'Where do my visitors come from?'].filter(Boolean);
  return (
    <div className="an-suggest">
      <span className="an-sk"><Sparkles />Ask about your traffic</span>
      {qs.map(q => <button key={q} type="button" className="an-q" onClick={() => ask(q)}>{q}</button>)}
    </div>
  );
}

export default function DraftAnalyticsPage() {
  const { pathname, search } = useLocation();
  const [params] = useSearchParams();
  const p = PROJECTS.find(x => x.name === params.get('p')) || PROJECTS[0];
  const site = `${p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.originkit.site`;
  const [range, setRange] = useState('7d');
  const series = DATA[range];
  const [metric, setMetric] = useState('Visitors');   // which stat drives the big chart
  // per metric: the card's value and its series over the range (sample: page views ~2.3× visitors, bounce rate around 62%)
  const stats = useMemo(() => {
    const v = series.map(s => s[1]), visitors = v.reduce((a, b) => a + b, 0);
    return [
      ['Visitors', visitors, series, ''],
      ['Page Views', Math.round(visitors * 2.3), series.map(([l, n]) => [l, Math.round(n * 2.3)]), ''],
      ['Bounce Rate', '62%', series.map(([l, n], i) => [l, n ? Math.round(55 + 12 * Math.sin(i * 1.3)) : 0]), '%'],
    ];
  }, [series]);
  const active = stats.find(s => s[0] === metric);
  const top = series.reduce((m, d) => (d[1] > m[1] ? d : m), series[0]);   // busiest day in the range (for the chat suggestion)
  useEffect(() => { document.title = `Analytics · ${p.name} — OriginKit`; }, [p.name]);

  return (
    <div className="page page-draft has-tabs is-analytics">
      <TabBar
        current={{ name: p.name, href: pathname + search, thumb: p.thumb, edited: `Edited ${p.edited}` }}
        actions={
          <div className="tb-actions">
            <GitHubPush name={p.name} />
            <button className="btn btn-outline"><Upload />Export</button>
            <SharePopover />
            <PublishPopover name={p.name} published={p.status === 'Published'} />
          </div>
        }
      />
      <EditorRail view="analytics" />

      <main className="workspace an">
        <section className="an-pane">
        <header className="an-head">
          <h1>Analytics</h1>
          <a className="an-site" href={`https://${site}`} target="_blank" rel="noopener" data-tip="Open the live site">{site}<ExternalLink /></a>
          {!params.has('empty') && <>   {/* no visits yet: nothing to filter or refresh, so only the title and the site show */}
            <span className="an-online"><span className="dot" />0 online</span>
            <span className="st-fill" />
            <div className="seg an-range" role="tablist" aria-label="Range">
              {Object.keys(RANGES).map(r => <button key={r} role="tab" aria-selected={range === r} className={range === r ? 'on' : undefined} onClick={() => setRange(r)}>{r}</button>)}
            </div>
            <button className="icon-btn" aria-label="Refresh" data-tip="Refresh"><RotateCw /></button>
          </>}
        </header>

        {params.has('empty') ? (   // ?empty: published, no visits yet
          <div className="an-body an-none">
            <EmptyState icon={ChartNoAxesCombined} title="No visitors yet"
              text="Analytics starts counting once your site is published and someone opens it. Share your link to get the first visits."
              actions={[{ icon: Send, label: 'Publish', primary: true, onClick: () => document.querySelector('.pb-trigger')?.click() }, { icon: Link2, label: 'Copy link', onClick: () => navigator.clipboard?.writeText(`https://${site}`) }]} />
          </div>
        ) : (
        <div className="an-body">
          <div className="an-stats" role="tablist" aria-label="Metric">
            {stats.map(([label, value, data]) => (
              <section key={label} role="tab" tabIndex={0} aria-selected={metric === label} className={`an-card an-stat${metric === label ? ' on' : ''}`}
                onClick={() => setMetric(label)} onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setMetric(label))}>
                <span className="an-label">{label}</span>
                <span className="an-delta" data-tip="No change vs previous period" data-tip-side="top"><Minus /></span>
                <strong>{value}</strong>
                <Spark values={data.map(d => d[1])} />
              </section>
            ))}
          </div>

          <section className="an-card an-main">
            <header><b>{metric}</b><span className="an-unit">{RANGES[range]}</span></header>
            <Chart series={active[2]} unit={active[3]} />
          </section>

          <div className="an-grid2">
            <ListCard tabs={['Pages', 'Hostnames']} unit="Visitors" />
            <ListCard tabs={['Referrers', 'Campaigns']} unit="Visitors" />
            <ListCard tabs={['Countries']} title="Countries" unit="Share" />
            <ListCard tabs={['Devices', 'Browsers', 'Operating systems']} title="Technology" unit="Share" />
          </div>
        </div>
        )}
        </section>

        {/* the same chat as the editor, so you can ask about (or act on) what the numbers show */}
        <ChatPanel tab="create this footer" placeholder="Describe a change to the page" label="Describe a change">
          {!params.has('empty') && <Suggestions peak={top[1] > 0 ? top[0] : null} bounce="62%" />}
        </ChatPanel>
      </main>

      <StatusBar draft published={site} />
      <SettingsHost />
    </div>
  );
}
