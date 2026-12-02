// Components library: the window "Add a component" opens (chat composer on the Draft pages, the home prompt).
// Centred over the app with a soft shadow: search · Featured / Newest · Esc; categories with the catalogue's counts; a grid of
// real OriginKit component posters — hover zooms in and shows what it does, Add drops it on the page.
// Open it from anywhere with emit('components:open'). <ComponentsLibraryHost /> is mounted once per page (ChatPanel, Prompt).
// ponytail: a 126-component snapshot of the catalogue (catalogue.js); Add only confirms for now — the agent wires in later.
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Search, Plus, CircleCheck } from 'lucide-react';
import { on } from '../../lib/bus.js';
import { COMPONENTS, CATEGORY_COUNTS, TOTAL } from './catalogue.js';
import './ComponentsLibrary.css';

const LABELS = { 'background-animation': 'Backgrounds', 'interactive-elements': 'Interactive', animation: 'Animation', text: 'Text effects', 'image-gallery': 'Galleries',
  image: 'Image effects', loader: 'Loaders', button: 'Buttons', cursor: 'Cursors' };
const USED = new Set([COMPONENTS[0][0], COMPONENTS.find(c => c[2] === 'text')[0], COMPONENTS.find(c => c[2] === 'image-gallery')[0]]);
// Featured mixes the categories (one of each in turn); Newest is the catalogue order reversed
const FEATURED = (() => { const by = Object.keys(LABELS).map(k => COMPONENTS.filter(c => c[2] === k)); const out = []; for (let i = 0; i < 14; i++) by.forEach(l => l[i] && out.push(l[i])); return out; })();
const poster = name => `https://cdn.originkit.dev/components/${name}-poster.jpg`;

function Library({ onClose, onAdd }) {
  const [q, setQ] = useState(''), [cat, setCat] = useState('all'), [sort, setSort] = useState('featured');
  const input = useRef(null);
  useEffect(() => { input.current?.focus(); const k = e => e.key === 'Escape' && onClose(); addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, [onClose]);
  const needle = q.trim().toLowerCase();
  const base = sort === 'featured' ? FEATURED : [...COMPONENTS].reverse();
  const list = base.filter(c => (cat === 'all' || (cat === 'used' ? USED.has(c[0]) : c[2] === cat)) && (!needle || `${c[1]} ${LABELS[c[2]]} ${c[3]}`.toLowerCase().includes(needle)));
  return (
    <div className="clb clb-center" role="dialog" aria-label="Add a component">
      <div className="clb-top">
        <Search />
        <input ref={input} value={q} onChange={e => setQ(e.target.value)} placeholder={`Search ${TOTAL.toLocaleString()} components`} aria-label="Search components" />
        <div className="clb-sort">{[['featured', 'Featured'], ['newest', 'Newest']].map(([id, l]) => <button key={id} aria-pressed={sort === id} onClick={() => setSort(id)}>{l}</button>)}</div>
        <button className="clb-esc" onClick={onClose} aria-label="Close">Esc</button>
      </div>
      <div className="clb-body">
        <nav className="clb-nav" aria-label="Categories">
          <button aria-current={cat === 'all' ? 'true' : undefined} onClick={() => setCat('all')}>Explore all<em>{TOTAL}</em></button>
          {Object.entries(LABELS).map(([id, label]) => <button key={id} aria-current={cat === id ? 'true' : undefined} onClick={() => setCat(id)}>{label}<em>{CATEGORY_COUNTS[id]}</em></button>)}
          <hr />
          <span className="k">This site</span>
          <button aria-current={cat === 'used' ? 'true' : undefined} onClick={() => setCat('used')}>Used on this site<em>{USED.size}</em></button>
        </nav>
        <main className="clb-main">
          <header><b>{needle ? `Results for “${q.trim()}”` : cat === 'all' ? 'Explore all' : cat === 'used' ? 'Used on this site' : LABELS[cat]}</b>
            <span>{cat === 'all' && !needle ? `Showing ${list.length} of ${TOTAL}` : `${list.length} component${list.length === 1 ? '' : 's'}`}</span></header>
          {list.length ? (
            <div className="clb-grid">
              {list.map(([name, display, c, desc]) => (
                <div key={name} className="clb-card" tabIndex={0} onKeyDown={e => e.key === 'Enter' && onAdd(display)} aria-label={`${display}, ${LABELS[c]}`}>
                  <div className="clb-poster"><img src={poster(name)} alt="" loading="lazy" /><p>{desc}</p></div>
                  <button className="clb-add" onClick={() => onAdd(display)}><Plus />Add</button>
                  <div className="clb-cap"><b>{display}</b>{USED.has(name) && <i>On Home</i>}<span>{LABELS[c]}</span></div>
                </div>
              ))}
            </div>
          ) : <p className="clb-empty">Nothing matches “{q.trim()}”. Try “glass”, “cursor” or “gallery”.</p>}
        </main>
      </div>
    </div>
  );
}


let mounted = 0;   // one window even if two hosts are on a page
export default function ComponentsLibraryHost({ initialOpen = false }) {
  const [open, setOpen] = useState(initialOpen), [added, setAdded] = useState(null), [primary, setPrimary] = useState(false);
  useEffect(() => { const first = mounted++ === 0; setPrimary(first); return () => { mounted--; }; }, []);
  useEffect(() => on('components:open', () => setOpen(true)), []);
  useEffect(() => { if (!added) return; const t = setTimeout(() => setAdded(null), 2600); return () => clearTimeout(t); }, [added]);
  if (!primary) return null;
  return createPortal(   // on <body>, so a transformed parent (e.g. the home prompt) can't trap the fixed window
    <>
      {open && <div className="clb-scrim" onClick={() => setOpen(false)} />}   {/* dims the app so the window stands apart; click to close */}
      {open && <Library onClose={() => setOpen(false)} onAdd={name => { setOpen(false); setAdded(name); }} />}
      {added && (
        <div className="clb-toast" role="status">
          <CircleCheck />Added {added} to the page<button onClick={() => { setAdded(null); setOpen(true); }}>Add another</button>
        </div>
      )}
    </>,
    document.body,
  );
}
