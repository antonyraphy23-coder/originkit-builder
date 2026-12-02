// Canvas rail icon options, each shown in the real rail (rest + selected) so they read at size.
import { Layers, Images, Database, ChartNoAxesCombined, Settings, Shapes, Frame, PenTool, Grid3x3, LayoutDashboard, SquareDashedMousePointer, Spline, Group, VectorSquare } from 'lucide-react';
import '../../draft/DraftPage.css';

const OPTIONS = [
  ['Shapes', Shapes, 'Current. Playful, but reads as "add shapes"'],
  ['Frame', Frame, 'Figma’s frame tool — the clearest "design canvas" signal'],
  ['Vector square', VectorSquare, 'A selected object with handles: arranging things on a board'],
  ['Pen tool', PenTool, 'Says "design", but implies drawing paths'],
  ['Grid', Grid3x3, 'An infinite board of tiles; calm and neutral'],
  ['Board', LayoutDashboard, 'Several frames laid out side by side — variations'],
  ['Group', Group, 'Pieces grouped together on a surface'],
  ['Select area', SquareDashedMousePointer, 'Pointer on a dashed box: hands-on editing'],
  ['Spline', Spline, 'A curve with handles: freeform exploration'],
];

const Rail = ({ Icon, on }) => (
  <nav className="rail" style={{ position: 'static', height: 'auto', paddingBottom: 12, borderRadius: 12 }} aria-hidden="true">
    <img className="logo" src="/assets/logo.svg" alt="" />
    <hr className="rail-sep" />
    <span className="icon-btn"><Layers /></span>
    <span className={`icon-btn${on ? ' on' : ''}`}><Icon /></span>
    {[Images, Database, ChartNoAxesCombined].map((I, i) => <span key={i} className="icon-btn"><I /></span>)}
    <hr className="rail-sep" />
    <span className="icon-btn"><Settings /></span>
  </nav>
);

export default function CanvasIcons() {
  return (
    <div className="page page-draft" style={{ minHeight: '100vh', padding: '56px 64px', background: 'var(--bg-0)', color: 'var(--text-2)', font: 'var(--fs-sm) var(--font-ui)', overflow: 'auto' }}>
      <h1 style={{ margin: '0 0 32px', color: 'var(--text-1)', font: '600 var(--fs-xl) var(--font-ui)' }}>Canvas icon · options</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
        {OPTIONS.map(([name, Icon, note], i) => (
          <section key={name} style={{ display: 'grid', gridTemplateColumns: 'auto auto 1fr', gap: 16, alignItems: 'start', padding: 20, borderRadius: 'var(--r-xl)', background: 'var(--bg-1)', border: '1px solid var(--border-2)' }}>
            <Rail Icon={Icon} />
            <Rail Icon={Icon} on />
            <div style={{ display: 'grid', gap: 6 }}><b style={{ color: 'var(--text-1)', fontWeight: 500 }}>{i + 1}. {name}</b><span style={{ color: 'var(--text-3)' }}>{note}</span></div>
          </section>
        ))}
      </div>
    </div>
  );
}
