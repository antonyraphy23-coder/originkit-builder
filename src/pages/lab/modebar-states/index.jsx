// Canvas mode toolbar: every state side by side (forced with .is-* classes). Styles live in Editor.css.
import { MODES } from '../../../components/Editor/Editor.jsx';
import '../../draft/DraftPage.css';

// [state, which button it applies to, button class, pill class, note]
const STATES = [
  ['Default', null, '', '', 'Icons rest in grey, no fill'],
  ['Hover', 'ask', 'is-hover', '', 'Soft white fill, icon brightens'],
  ['Hover + tooltip', 'ask', 'is-hover is-tip', '', 'Name and key appear above'],
  ['Pressed', 'ask', 'is-press', '', 'A bit brighter, shrinks slightly'],
  ['Selected', 'ask', '', '', 'White circle, dark icon'],
  ['Hover on selected', 'select', 'is-hover', '', 'White brightens a touch'],
  ['Keyboard focus', 'edit', 'is-focus', 'is-focus', 'Soft white ring on the bar, no blue'],
];

export default function ModebarStates() {
  return (
    <div className="page page-draft" style={{ minHeight: '100vh', padding: '64px 72px', background: 'var(--bg-0)', color: 'var(--text-2)', font: 'var(--fs-sm) var(--font-ui)' }}>
      <h1 style={{ margin: '0 0 40px', color: 'var(--text-1)', font: '600 var(--fs-xl) var(--font-ui)' }}>Mode toolbar · states</h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
        {STATES.map(([name, target, cls, pill, note]) => {
          const active = name === 'Selected' ? 'ask' : name === 'Hover on selected' ? 'select' : null;   // only the selected cards show the white circle
          return (
            <section key={name} style={{ display: 'grid', gap: 6, padding: 20, borderRadius: 'var(--r-xl)', background: 'var(--bg-1)', border: '1px solid var(--border-2)' }}>
              <div style={{ position: 'relative', height: 150 }}>
                <div className={`modebar ${pill}`} role="toolbar" aria-label={name}>
                  {MODES.map(([id, Icon, label, k]) => (
                    <button key={id} tabIndex={-1} className={`mb-btn ${id === target ? cls : ''}`} aria-pressed={id === active}>
                      <Icon /><span className="mb-tip" aria-hidden="true">{label}<kbd>{k}</kbd></span>
                    </button>
                  ))}
                </div>
              </div>
              <b style={{ color: 'var(--text-1)', fontWeight: 500 }}>{name}</b>
              <span style={{ color: 'var(--text-3)' }}>{note}</span>
            </section>
          );
        })}
      </div>
    </div>
  );
}
