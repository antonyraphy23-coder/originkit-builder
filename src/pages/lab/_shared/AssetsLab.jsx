// Asset window explorations (/lab/assets-a|b|c?assets), after Magnific's library: category nav, images grouped by
// when / where they're used, caption bars under each image, and a separate drop area with several ways in.
//   A  Library: big centred window (nav · grid · upload column)
//   B  Popover+: today's popover, wider, with its own category nav
//   C  Drawer: full-height panel docked to the rail, upload tray at the bottom
// ponytail: sample images (the project posters); uploads are object URLs for this session only.
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { X, Upload, Search, ImagePlus, Images, Clock, Sparkles, Image as ImageIcon, Shapes, Box, Layers, Clipboard, Link2,
  LayoutGrid, Rows3, ListFilter, Heart, File, Plus } from 'lucide-react';
import DraftNewPage from '../../draft-new/DraftNewPage.jsx';
import { PROJECTS } from '../../../data/projects.js';
import './assets-lab.css';

const META = [['3D', 'Home', 'Upload', 'used'], ['3D', null, 'Generated', 'week'], ['Background', 'Home', 'Upload', 'used'], ['Logo', null, 'Upload', 'week'],
  ['3D', null, 'Generated', 'week'], ['Background', 'About', 'Upload', 'used'], ['3D', null, 'Generated', 'earlier'], ['Background', null, 'Upload', 'earlier']];
const SAMPLE = PROJECTS.filter(p => p.thumb).map((p, i) => {
  const [kind, used, source, when] = META[i % META.length];
  return { name: p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.jpg', src: p.thumb, kind, used, source, when };
});
const WHEN = [['used', 'Used on this site'], ['fresh', 'Just added'], ['week', 'This week'], ['earlier', 'Earlier']];
const NAV = [['all', Images, 'All assets'], ['Upload', Upload, 'Uploads'], ['Generated', Sparkles, 'Generated']];
const KINDS = [['Photo', ImageIcon, 'Photos'], ['3D', Box, '3D renders'], ['Background', Layers, 'Backgrounds'], ['Logo', Shapes, 'Logos & icons']];

// shared state + behaviour: Esc / outside click close, upload, drop, filter
function useAssets(anchor, onClose) {
  const [images, setImages] = useState(SAMPLE);
  const [q, setQ] = useState(''), [cat, setCat] = useState('all'), [over, setOver] = useState(false), [sel, setSel] = useState(null);
  const box = useRef(null), input = useRef(null);
  const close = useRef(onClose); close.current = onClose;
  useEffect(() => {
    if (!anchor) return;
    const esc = e => { if (e.key === 'Escape') close.current(); };
    const away = e => { if (!box.current?.contains(e.target) && !e.target.closest?.('.rail [aria-label="Assets"]')) close.current(); };
    addEventListener('keydown', esc); addEventListener('pointerdown', away);
    return () => { removeEventListener('keydown', esc); removeEventListener('pointerdown', away); };
  }, [anchor]);
  const add = files => {
    const imgs = [...files].filter(f => f.type.startsWith('image/')).map(f => ({ name: f.name, src: URL.createObjectURL(f), kind: 'Photo', source: 'Upload', when: 'fresh', fresh: true }));
    if (imgs.length) setImages(l => [...imgs, ...l]);
  };
  const shown = images.filter(i => i.name.includes(q.toLowerCase()) && (cat === 'all' || i.source === cat || i.kind === cat));
  const drop = {
    onDragOver: e => { e.preventDefault(); setOver(true); },
    onDragLeave: e => { if (!box.current.contains(e.relatedTarget)) setOver(false); },
    onDrop: e => { e.preventDefault(); setOver(false); add(e.dataTransfer.files); },
  };
  const picker = <input ref={input} type="file" accept="image/*" multiple hidden onChange={e => { add(e.target.files); e.target.value = ''; }} />;
  return { images, shown, q, setQ, cat, setCat, over, sel, setSel, box, pick: () => input.current.click(), picker, drop };
}

// where the rail is, for anchoring (measured after layout)
function useRail(anchor) {
  const [r, setR] = useState(null);
  useLayoutEffect(() => {
    if (!anchor) return setR(null);
    const m = () => { const b = document.querySelector('.rail [aria-label="Assets"]'), rail = document.querySelector('.rail'); if (b && rail) setR({ btn: b.getBoundingClientRect(), rail: rail.getBoundingClientRect() }); };
    m(); const id = requestAnimationFrame(m); return () => cancelAnimationFrame(id);
  }, [anchor]);
  return r;
}

const count = (images, k) => images.filter(i => k === 'all' || i.source === k || i.kind === k).length;
function Nav({ s, compact }) {
  const row = ([k, Icon, t]) => (
    <button key={k} className={`ax-nav-i${s.cat === k ? ' on' : ''}`} aria-pressed={s.cat === k} onClick={() => s.setCat(k)}>
      <Icon /><span>{t}</span>{!compact && <em>{count(s.images, k)}</em>}
    </button>
  );
  return <nav className="ax-nav" aria-label="Asset types">{NAV.map(row)}<span className="ax-navk">By type</span>{KINDS.map(row)}</nav>;
}

function Card({ img, s, caption = true }) {
  return (
    <li className={`ax-card${s.sel === img.src ? ' sel' : ''}`} tabIndex={0} title={img.name} draggable onClick={() => s.setSel(img.src)}
      onKeyDown={e => e.key === 'Enter' && s.setSel(img.src)}>
      <div className="ax-img" style={{ backgroundImage: `url("${img.src}")` }}>
        {img.fresh && <span className="as-new">New</span>}
        <span className="ax-hover"><button type="button" tabIndex={-1}>Add to page</button><button type="button" tabIndex={-1} aria-label="Favourite"><Heart /></button></span>
      </div>
      {caption && <div className="ax-cap">{img.used ? <File /> : img.source === 'Generated' ? <Sparkles /> : <Clock />}<span>{img.name}</span>{img.used && <em>{img.used}</em>}</div>}
    </li>
  );
}

function Groups({ s, cols, lead }) {
  const groups = WHEN.map(([k, t]) => [t, s.shown.filter(i => i.when === k)]).filter(g => g[1].length);
  if (!s.shown.length) return <p className="as-empty">No images {s.q ? `match “${s.q}”` : 'here yet'}.</p>;
  return groups.map(([t, list], gi) => (
    <section key={t} className="ax-group">
      <h3>{t}<em>{list.length}</em></h3>
      <ul className="ax-grid" style={{ '--cols': cols }}>{gi === 0 && lead}{list.map((img, i) => <Card key={img.src + i} img={img} s={s} />)}</ul>
    </section>
  ));
}

const SearchBox = ({ s }) => <label className="ax-search"><Search /><input type="search" placeholder="Search images" aria-label="Search images" value={s.q} onChange={e => s.setQ(e.target.value)} /></label>;

// A · Library
function AssetsA({ anchor, onClose }) {
  const s = useAssets(anchor, onClose);
  const [layout, setLayout] = useState('grid');
  if (!anchor) return null;
  return <>
    <div className="ax-scrim" />
    <div className={`ax ax-a${s.over ? ' over' : ''}`} ref={s.box} role="dialog" aria-label="Assets" data-surface="overlay" {...s.drop}>
      <aside className="ax-side"><b className="ax-title">Assets</b><Nav s={s} /></aside>
      <main className="ax-main">
        <header className="ax-head">
          <h2>{[...NAV, ...KINDS].find(n => n[0] === s.cat)[2]}<em>{s.shown.length}</em></h2>
          <SearchBox s={s} />
          <div className="seg ax-seg" role="group" aria-label="Layout">
            <button className={layout === 'grid' ? 'on' : undefined} aria-pressed={layout === 'grid'} aria-label="Large" data-tip="Large" onClick={() => setLayout('grid')}><LayoutGrid /></button>
            <button className={layout === 'dense' ? 'on' : undefined} aria-pressed={layout === 'dense'} aria-label="Compact" data-tip="Compact" onClick={() => setLayout('dense')}><Rows3 /></button>
          </div>
          <button className="ax-ghost" type="button"><ListFilter />Filters</button>
        </header>
        <div className="ax-scroll"><Groups s={s} cols={layout === 'grid' ? 3 : 5} /></div>
      </main>
      <aside className="ax-dropcol">
        <ImagePlus className="ax-big" />
        <b>Drop or upload images</b><span>PNG, JPG, SVG, WebP up to 20 MB</span>
        <button className="ax-primary" onClick={s.pick}><Upload />Upload images</button>
        <button className="ax-outline" type="button"><Clipboard />Paste from clipboard</button>
        <button className="ax-quiet" type="button"><Link2 />Import from a link</button>
        {s.picker}
      </aside>
      <button className="ax-x ax-x-a" aria-label="Close" onClick={onClose}><X /></button>
    </div>
  </>;
}

// B · Popover+
function AssetsB({ anchor, onClose }) {
  const s = useAssets(anchor, onClose), r = useRail(anchor);
  if (!anchor || !r) return null;
  const top = Math.max(8, r.btn.top - 6);
  return (
    <div className={`ax ax-b${s.over ? ' over' : ''}`} ref={s.box} style={{ left: r.btn.right + 10, top, maxHeight: `calc(100vh - ${top + 12}px)` }} role="dialog" aria-label="Assets" data-surface="overlay" {...s.drop}>
      <aside className="ax-side"><b className="ax-title">Assets</b><Nav s={s} compact /></aside>
      <main className="ax-main">
        <header className="ax-head"><SearchBox s={s} /><button className="ax-primary sm" onClick={s.pick}><Upload />Upload</button><button className="ax-x" aria-label="Close" onClick={onClose}><X /></button>{s.picker}</header>
        <div className="ax-scroll">
          <Groups s={s} cols={3} lead={<li className="ax-tile"><button onClick={s.pick}><Plus /><b>Add images</b><span>Drop, paste or click</span></button></li>} />
        </div>
      </main>
      {s.over && <div className="ax-overlay"><ImagePlus /><b>Drop to add to this site</b></div>}
    </div>
  );
}

// C · Drawer
function AssetsC({ anchor, onClose }) {
  const s = useAssets(anchor, onClose), r = useRail(anchor);
  if (!anchor || !r) return null;
  const tabs = [['all', 'All'], ['Upload', 'Uploads'], ['Generated', 'Generated']];
  return (
    <div className={`ax ax-c${s.over ? ' over' : ''}`} ref={s.box} style={{ left: r.rail.right, top: r.rail.top, height: r.rail.height }} role="dialog" aria-label="Assets" data-surface="overlay" {...s.drop}>
      <header className="ax-head"><b className="ax-title">Assets</b><em className="ax-n">{s.images.length}</em><button className="ax-x" aria-label="Close" onClick={onClose}><X /></button></header>
      <div className="ax-tools">
        <SearchBox s={s} />
        <div className="ax-tabs" role="tablist">{tabs.map(([k, t]) => <button key={k} role="tab" aria-selected={s.cat === k} className={s.cat === k ? 'on' : undefined} onClick={() => s.setCat(k)}>{t}</button>)}</div>
      </div>
      <div className="ax-scroll"><Groups s={s} cols={2} /></div>
      <footer className="ax-tray">
        <span className="ax-hint">Drag an image onto the page, or into chat as a reference</span>
        <div className={`ax-dz${s.over ? ' over' : ''}`}>
          <button className="ax-primary" onClick={s.pick}><Upload />Upload</button>
          <button className="ax-outline" type="button" aria-label="Paste from clipboard" data-tip="Paste from clipboard" data-tip-side="top"><Clipboard /></button>
          <button className="ax-outline" type="button" aria-label="Import from a link" data-tip="Import from a link" data-tip-side="top"><Link2 /></button>
        </div>
        {s.picker}
      </footer>
    </div>
  );
}

const UI = { a: AssetsA, b: AssetsB, c: AssetsC };
export default function AssetsLab({ variant }) {
  return <DraftNewPage AssetsUI={UI[variant]} />;
}
