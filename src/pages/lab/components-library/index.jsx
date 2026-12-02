// Components library (/lab/components-library), after a shader browser: one big window over the Draft editor.
// Search across the top (Featured / Newest, Esc), categories with counts on the left, a grid of cards. Each card shows a
// wireframe preview; hovering it cycles through that component's variants (dots), and Add drops it onto the page.
// The composer's "Add a component" button reopens it. ponytail: sample catalogue, previews are CSS wireframes.
import { useEffect, useRef, useState } from 'react';
import { Search, LayoutGrid, PanelTop, Rows3, Sparkles, CreditCard, Quote, Megaphone, CircleHelp, PanelBottom, Images, Mail,
  BarChart3, Newspaper, RectangleHorizontal, TextCursorInput, SquareStack, Bookmark, Plus, CircleCheck } from 'lucide-react';
import DraftNewPage from '../../draft-new/DraftNewPage.jsx';
import './components-library.css';

// wireframes: [kind, x, y, w, h] in % of the preview. h heading · t text · b button · m media · c card · o field outline
const WIRE = {
  heroSplit: [['h', 8, 24, 40, 6], ['h', 8, 34, 30, 6], ['t', 8, 47, 36, 3], ['t', 8, 53, 28, 3], ['b', 8, 64, 16, 7], ['m', 54, 14, 38, 72]],
  heroCenter: [['h', 22, 26, 56, 7], ['h', 32, 36, 36, 7], ['t', 30, 50, 40, 3], ['b', 37, 61, 12, 7], ['c', 51, 61, 12, 7]],
  nav: [['c', 5, 8, 90, 14], ['h', 9, 13, 10, 4], ['t', 46, 14, 7, 2.5], ['t', 56, 14, 7, 2.5], ['t', 66, 14, 7, 2.5], ['b', 80, 11.5, 11, 7], ['m', 5, 30, 90, 62]],
  features: [['h', 30, 12, 40, 6], ['t', 34, 22, 32, 3], ['c', 6, 34, 27, 54], ['c', 36.5, 34, 27, 54], ['c', 67, 34, 27, 54], ['m', 10, 40, 8, 12], ['m', 40.5, 40, 8, 12], ['m', 71, 40, 8, 12]],
  pricing: [['h', 32, 9, 36, 6], ['c', 8, 24, 26, 66], ['c', 37, 20, 26, 74], ['c', 66, 24, 26, 66], ['h', 12, 32, 12, 5], ['h', 41, 28, 12, 5], ['h', 70, 32, 12, 5], ['b', 12, 78, 18, 6], ['b', 41, 82, 18, 6], ['b', 70, 78, 18, 6]],
  testimonials: [['c', 7, 18, 41, 64], ['c', 52, 18, 41, 64], ['t', 12, 28, 31, 3], ['t', 12, 35, 26, 3], ['t', 57, 28, 31, 3], ['t', 57, 35, 24, 3], ['m', 12, 64, 8, 12], ['m', 57, 64, 8, 12]],
  cta: [['c', 8, 26, 84, 48], ['h', 15, 40, 40, 7], ['t', 15, 52, 30, 3], ['b', 68, 43, 17, 9]],
  faq: [['h', 8, 12, 32, 6], ['o', 8, 26, 84, 11], ['o', 8, 41, 84, 11], ['o', 8, 56, 84, 11], ['o', 8, 71, 84, 11]],
  footer: [['m', 0, 0, 100, 46], ['h', 8, 58, 12, 5], ['t', 40, 58, 10, 3], ['t', 40, 65, 8, 3], ['t', 58, 58, 10, 3], ['t', 58, 65, 9, 3], ['t', 76, 58, 10, 3], ['t', 76, 65, 7, 3], ['t', 8, 86, 30, 2.5]],
  gallery: [['m', 6, 10, 28, 38], ['m', 36, 10, 28, 38], ['m', 66, 10, 28, 38], ['m', 6, 52, 28, 38], ['m', 36, 52, 28, 38], ['m', 66, 52, 28, 38]],
  contact: [['h', 8, 18, 32, 6], ['t', 8, 29, 34, 3], ['t', 8, 35, 26, 3], ['o', 52, 14, 40, 11], ['o', 52, 29, 40, 11], ['o', 52, 44, 40, 24], ['b', 52, 74, 15, 8]],
  logos: [['t', 32, 26, 36, 3], ['m', 9, 46, 13, 10], ['m', 26, 46, 13, 10], ['m', 43, 46, 13, 10], ['m', 60, 46, 13, 10], ['m', 77, 46, 13, 10]],
  stats: [['h', 8, 34, 16, 12], ['h', 31, 34, 16, 12], ['h', 54, 34, 16, 12], ['h', 77, 34, 16, 12], ['t', 8, 52, 14, 3], ['t', 31, 52, 12, 3], ['t', 54, 52, 15, 3], ['t', 77, 52, 11, 3]],
  blog: [['c', 6, 12, 28, 76], ['c', 36, 12, 28, 76], ['c', 66, 12, 28, 76], ['m', 8, 15, 24, 36], ['m', 38, 15, 24, 36], ['m', 68, 15, 24, 36], ['h', 8, 58, 20, 4], ['h', 38, 58, 18, 4], ['h', 68, 58, 21, 4]],
  buttons: [['b', 12, 30, 22, 10], ['c', 39, 30, 22, 10], ['o', 66, 30, 22, 10], ['b', 12, 56, 10, 10], ['c', 26, 56, 10, 10], ['t', 44, 60, 16, 3]],
  forms: [['t', 20, 16, 14, 3], ['o', 20, 22, 60, 11], ['t', 20, 40, 14, 3], ['o', 20, 46, 60, 11], ['b', 20, 66, 60, 11]],
  cards: [['c', 14, 14, 34, 72], ['m', 17, 18, 28, 32], ['h', 17, 56, 22, 4], ['t', 17, 64, 26, 3], ['c', 52, 14, 34, 72], ['h', 56, 22, 18, 4], ['t', 56, 30, 24, 3], ['b', 56, 72, 14, 7]],
};
// variant n of a wireframe: odd → mirrored, every 3rd → narrower and centred (enough for the dots to show a change)
const variant = (wire, n) => wire.map(([k, x, y, w, h]) => {
  if (n % 2) x = 100 - x - w;
  if (n % 3 === 2) { x = 50 + (x - 50) * .86; w *= .86; }
  return [k, x, y, w, h];
});

// [name, wireframe, category, variants, featured, new]
const ITEMS = [
  ['Split hero', 'heroSplit', 'heroes', 6, 1, 0], ['Centred hero', 'heroCenter', 'heroes', 5, 1, 1], ['Top bar', 'nav', 'nav', 4, 1, 0],
  ['Feature grid', 'features', 'features', 8, 1, 0], ['Pricing tiers', 'pricing', 'pricing', 5, 1, 1], ['Quotes', 'testimonials', 'testimonials', 6, 0, 1],
  ['Banner CTA', 'cta', 'cta', 5, 1, 0], ['Questions', 'faq', 'faq', 3, 0, 0], ['Big footer', 'footer', 'footers', 6, 1, 0],
  ['Image grid', 'gallery', 'gallery', 4, 0, 1], ['Contact form', 'contact', 'contact', 4, 1, 0], ['Logo row', 'logos', 'logos', 3, 0, 1],
  ['Numbers', 'stats', 'stats', 3, 0, 1], ['Post cards', 'blog', 'blog', 4, 0, 0], ['Button set', 'buttons', 'buttons', 7, 0, 0],
  ['Sign-up form', 'forms', 'forms', 5, 0, 1], ['Card styles', 'cards', 'cards', 6, 1, 0],
  ['Glimmer hero', 'heroSplit', 'saved', 2, 0, 1], ['Glimmer footer', 'footer', 'saved', 1, 0, 1],
];
const NAV = [
  ['Browse', [['all', LayoutGrid, 'All components']]],
  ['Sections', [['heroes', PanelTop, 'Heroes'], ['nav', Rows3, 'Navigation'], ['features', Sparkles, 'Features'], ['pricing', CreditCard, 'Pricing'],
    ['testimonials', Quote, 'Testimonials'], ['cta', Megaphone, 'Call to action'], ['faq', CircleHelp, 'FAQ'], ['footers', PanelBottom, 'Footers'],
    ['gallery', Images, 'Gallery'], ['contact', Mail, 'Contact'], ['logos', SquareStack, 'Logos'], ['stats', BarChart3, 'Stats'], ['blog', Newspaper, 'Blog']]],
  ['Elements', [['buttons', RectangleHorizontal, 'Buttons'], ['forms', TextCursorInput, 'Forms'], ['cards', SquareStack, 'Cards']]],
  ['Yours', [['saved', Bookmark, 'Saved from this site']]],
];
const LABEL = Object.fromEntries(NAV.flatMap(([, rows]) => rows.map(([id, , label]) => [id, label])));
const count = cat => ITEMS.filter(i => cat === 'all' ? i[2] !== 'saved' : i[2] === cat).reduce((a, i) => a + i[3], 0);

function Card({ item, onAdd }) {
  const [name, wire, , n, , fresh] = item;
  const [v, setV] = useState(0), timer = useRef(0);
  const start = () => { clearInterval(timer.current); if (n > 1) timer.current = setInterval(() => setV(x => (x + 1) % n), 900); };
  const stop = () => { clearInterval(timer.current); setV(0); };
  useEffect(() => () => clearInterval(timer.current), []);
  return (
    <div className="cl-card" tabIndex={0} onPointerEnter={start} onPointerLeave={stop} onFocus={start} onBlur={stop}
      onKeyDown={e => e.key === 'Enter' && onAdd(name, v)} aria-label={`${name}, ${n} variant${n > 1 ? 's' : ''}`}>
      <div className="cl-prev" aria-hidden="true">
        {variant(WIRE[wire], v).map(([k, x, y, w, h], i) => <i key={i} className={k} style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }} />)}
        {n > 1 && <span className="cl-dots">{Array.from({ length: n }, (_, i) => <span key={i} className={i === v ? 'on' : undefined} />)}</span>}
      </div>
      <button className="cl-add" onClick={() => onAdd(name, v)}><Plus />Add</button>
      <div className="cl-cap"><b>{name}</b>{fresh ? <i className="cl-tag">New</i> : null}<span>{n} variant{n > 1 ? 's' : ''}</span></div>
    </div>
  );
}

function Library({ onClose, onAdd }) {
  const [q, setQ] = useState(''), [cat, setCat] = useState('all'), [sort, setSort] = useState('featured');
  const input = useRef(null);
  useEffect(() => { input.current?.focus(); const k = e => e.key === 'Escape' && onClose(); addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, [onClose]);
  const needle = q.trim().toLowerCase();
  const list = ITEMS
    .filter(i => (cat === 'all' ? i[2] !== 'saved' : i[2] === cat) && (!needle || `${i[0]} ${LABEL[i[2]]}`.toLowerCase().includes(needle)))
    .sort((a, b) => (sort === 'featured' ? b[4] - a[4] : b[5] - a[5]));
  return (
    <>
      <div className="cl-scrim" onClick={onClose} />
      <div className="cl" role="dialog" aria-modal="true" aria-label="Components">
        <div className="cl-top">
          <Search />
          <input ref={input} value={q} onChange={e => setQ(e.target.value)} placeholder={`Search ${count('all')} components`} aria-label="Search components" />
          <div className="cl-sort">{[['featured', 'Featured'], ['newest', 'Newest']].map(([id, l]) => <button key={id} aria-pressed={sort === id} onClick={() => setSort(id)}>{l}</button>)}</div>
          <button className="cl-esc" onClick={onClose} aria-label="Close">Esc</button>
        </div>
        <div className="cl-body">
          <nav className="cl-nav" aria-label="Categories">
            {NAV.map(([k, rows]) => [<span key={k} className="k">{k}</span>, ...rows.map(([id, Icon, label]) => (
              <button key={id} aria-current={cat === id ? 'true' : undefined} onClick={() => setCat(id)}><Icon />{label}<em>{count(id)}</em></button>
            ))])}
          </nav>
          <main className="cl-main">
            <header><b>{needle ? `Results for “${q.trim()}”` : LABEL[cat]}</b><span>{list.length} component{list.length === 1 ? '' : 's'} · hover to see variants</span></header>
            {list.length ? <div className="cl-grid">{list.map(i => <Card key={i[0]} item={i} onAdd={onAdd} />)}</div>
              : <p className="cl-empty">No components match “{q.trim()}”. Try “hero”, “pricing” or “form”.</p>}
          </main>
        </div>
      </div>
    </>
  );
}

export default function ComponentsLibraryLab() {
  const [open, setOpen] = useState(true), [added, setAdded] = useState(null);
  // the composer's "Add a component" button opens the window
  useEffect(() => {
    const click = e => e.target.closest?.('[aria-label="Add a component"]') && setOpen(true);
    document.addEventListener('click', click); return () => document.removeEventListener('click', click);
  }, []);
  useEffect(() => { if (!added) return; const t = setTimeout(() => setAdded(null), 2600); return () => clearTimeout(t); }, [added]);
  return (
    <>
      <DraftNewPage />
      {open && <Library onClose={() => setOpen(false)} onAdd={(name, v) => { setOpen(false); setAdded(`${name}${v ? ` · variant ${v + 1}` : ''}`); }} />}
      {added && <div className="cl-toast" role="status"><CircleCheck />Added {added} to Home<button onClick={() => { setAdded(null); setOpen(true); }}>Add another</button></div>}
    </>
  );
}
