// Analytics rail icon options, each shown in the real rail (rest + selected) so they read at size.
import { Layers, Images, Frame, ClipboardList, Settings, ChartLine, ChartSpline, ChartArea, ChartNoAxesColumn, ChartColumnIncreasing, ChartNoAxesCombined, Activity, TrendingUp } from 'lucide-react';
import '../../draft/DraftPage.css';

const OPTIONS = [
  ['Line chart', ChartLine, 'Current. Clear, a little generic'],
  ['Smooth line', ChartSpline, 'Same idea, softer; echoes the curve on the page'],
  ['Area', ChartArea, 'Matches the filled chart on Analytics'],
  ['Bars', ChartNoAxesColumn, 'Simple, reads as "stats" at small size'],
  ['Rising bars', ChartColumnIncreasing, 'Bars with axes, says growth'],
  ['Bars + trend', ChartNoAxesCombined, 'Bars and a line: traffic and trend'],
  ['Pulse', Activity, 'Live activity; fits visitors online'],
  ['Trending up', TrendingUp, 'Growth only, lightest of the set'],
];

const Rail = ({ Icon, on }) => (
  <nav className="rail" style={{ position: 'static', height: 'auto', paddingBottom: 12, borderRadius: 12 }} aria-hidden="true">
    <img className="logo" src="/assets/logo.svg" alt="" />
    <hr className="rail-sep" />
    {[Layers, Frame, Images, ClipboardList].map((I, i) => <span key={i} className="icon-btn"><I /></span>)}
    <span className={`icon-btn${on ? ' on' : ''}`}><Icon /></span>
    <hr className="rail-sep" />
    <span className="icon-btn"><Settings /></span>
  </nav>
);

export default function AnalyticsIcons() {
  return (
    <div className="page page-draft" style={{ minHeight: '100vh', padding: '56px 64px', background: 'var(--bg-0)', color: 'var(--text-2)', font: 'var(--fs-sm) var(--font-ui)', overflow: 'auto' }}>
      <h1 style={{ margin: '0 0 32px', color: 'var(--text-1)', font: '600 var(--fs-xl) var(--font-ui)' }}>Analytics icon · options</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
        {OPTIONS.map(([name, Icon, note]) => (
          <section key={name} style={{ display: 'grid', gridTemplateColumns: 'auto auto 1fr', gap: 16, alignItems: 'start', padding: 20, borderRadius: 'var(--r-xl)', background: 'var(--bg-1)', border: '1px solid var(--border-2)' }}>
            <Rail Icon={Icon} />
            <Rail Icon={Icon} on />
            <div style={{ display: 'grid', gap: 6 }}><b style={{ color: 'var(--text-1)', fontWeight: 500 }}>{name}</b><span style={{ color: 'var(--text-3)' }}>{note}</span></div>
          </section>
        ))}
      </div>
    </div>
  );
}
