// Ways to move between many chats (10+) in the editor's chat column — Playground options, picked with ?chats=a|b|c.
//   a  Tabs + overflow: open chats as scrolling tabs; the list button shows every chat (search, grouped by day)
//   b  Switcher: the bar shows the current chat ▾; a searchable list drops from it
//   c  History panel: a full-height list slides over the thread (search, last line, time)
//   e  Tabs in a field: A's fading tab strip inside D's field ▾ + square New chat; ▾ opens D's grouped list
//   d  Select: the title in a field ▾ + a square New chat; the list drops under the field (search, pinned, grouped by day)
// ponytail: sample chats; New chat adds a local one. Real chats come with the agent connection.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Plus, Search, ChevronDown, X, List, History, ArrowLeft, Pin } from 'lucide-react';
import './ChatSwitcher.css';

const AGES = ['2m', '18m', '1h', '3h', '1d', '1d', '1d', '4d', '4d', '5d', '9d', '9d', '10d', '11d'];
const SAMPLE = [
  ['Make the hero bigger', 'Today', '2m', 'Bumped the heading to 96px and tightened the kicker.', 'running'],
  ['Footer with socials', 'Today', '18m', 'Added Instagram and email links under the copyright.', 'unread'],
  ['Work grid on mobile', 'Today', '1h', 'Switched to one column under 640px.'],
  ['Contact form', 'Today', '3h', 'Form posts to Data → Contact.'],
  ['Dark mode colours', 'Yesterday', '', 'Swapped the paper tone for #F4EFE6.'],
  ['About page copy', 'Yesterday', '', 'Rewrote the intro in first person.'],
  ['SEO title + description', 'Yesterday', '', 'Every page has a title and a 150-char description.'],
  ['Image compression', 'This week', 'Mon', 'Converted gallery images to WebP.'],
  ['Nocturne case study', 'This week', 'Mon', 'New page at /work/nocturne.'],
  ['Navigation sticky', 'This week', 'Sun', 'Header sticks after 80px of scroll.'],
  ['Favicon', 'Earlier', 'Nov 26', 'Amber circle favicon added.'],
  ['First draft', 'Earlier', 'Nov 26', 'Home, Work, About and Contact scaffolded.'],
  ['Typography pass', 'Earlier', 'Nov 25', 'Inter for UI, Fraunces for headings.'],
  ['Launch checklist', 'Earlier', 'Nov 24', 'Domain, analytics and sitemap to do.'],
].map(([title, day, time, last, state], i) => ({ id: i + 1, title, day, time, last, state, pinned: i === 3, age: AGES[i] }));
const DAYS = ['Today', 'Yesterday', 'This week', 'Earlier'];

function useChats() {
  const [chats, setChats] = useState(SAMPLE);
  const [cur, setCur] = useState(1);
  const add = () => { const id = Math.max(...chats.map(c => c.id)) + 1; setChats(c => [{ id, title: 'New chat', day: 'Today', time: 'now', age: 'now', last: 'No messages yet' }, ...c]); setCur(id); return id; };
  return { chats, cur, setCur, add, current: chats.find(c => c.id === cur) };
}
function useAway(open, close, ref) {
  useEffect(() => {
    if (!open) return;
    const away = e => { if (!ref.current?.contains(e.target)) close(); };
    const esc = e => e.key === 'Escape' && close();
    addEventListener('pointerdown', away); addEventListener('keydown', esc);
    return () => { removeEventListener('pointerdown', away); removeEventListener('keydown', esc); };
  }, [open]);   // eslint-disable-line react-hooks/exhaustive-deps
}

// searchable, day-grouped list used by A and B (C has its own roomier rows)
function ChatList({ chats, cur, pick, onNew, autoFocus = true }) {   // onNew omitted = no + in the list (the bar has one)
  const [q, setQ] = useState('');
  const list = chats.filter(c => !q || `${c.title} ${c.last}`.toLowerCase().includes(q.toLowerCase()));
  const pinned = list.filter(c => c.pinned);
  return (
    <>
      <div className="cs-search"><label className="cs-field"><Search /><input autoFocus={autoFocus} placeholder={`Search ${chats.length} chats`} value={q} onChange={e => setQ(e.target.value)} aria-label="Search chats" /></label>
        {onNew && <button className="cs-new" onClick={onNew} aria-label="New chat" data-tip="New chat"><Plus /></button>}</div>
      <div className="cs-scroll">
        {pinned.length > 0 && !q && <Group title="Pinned" items={pinned} cur={cur} pick={pick} pinned />}
        {DAYS.map(d => <Group key={d} title={d} items={list.filter(c => c.day === d && (q || !c.pinned))} cur={cur} pick={pick} />)}
        {!list.length && <p className="cs-none">No chats match “{q}”.</p>}
      </div>
    </>
  );
}
function Group({ title, items, cur, pick, pinned = false }) {
  if (!items.length) return null;
  return (
    <section className={`cs-group${pinned ? ' pinned' : ''}`}><h4>{pinned && <Pin />}<span>{title}</span><em>{items.length}</em></h4>
      {items.map(c => (
        <button key={c.id} className={`cs-row${c.id === cur ? ' on' : ''}`} onClick={() => pick(c.id)}>
          <span className="cs-title">{c.title}</span><em>{c.time}</em>
        </button>
      ))}
    </section>
  );
}

export default function ChatSwitcher({ variant, onHistory }) {
  const s = useChats();
  if (variant === 'a') return <Tabs s={s} />;
  if (variant === 'b') return <Switcher s={s} />;
  if (variant === 'd') return <Compact s={s} />;
  if (variant === 'e') return <TabField s={s} />;
  return <Panel s={s} />;
}

// A · scrolling tabs of the open chats + a list button for all of them
function Tabs({ s }) {
  const [open, setOpen] = useState([1, 2, 3]);   // open tabs
  const [list, setList] = useState(false);
  const wrap = useRef(null), strip = useRef(null);
  useAway(list, () => setList(false), wrap);
  const show = id => { setOpen(o => (o.includes(id) ? o : [...o, id])); s.setCur(id); setList(false); };
  useEffect(() => { strip.current?.querySelector('.cs-tab.on')?.scrollIntoView({ inline: 'nearest', block: 'nearest' }); }, [s.cur]);
  return (
    <div className="cs-bar cs-a" ref={wrap}>
      <div className="cs-strip" ref={strip}>
        {open.map(id => { const c = s.chats.find(x => x.id === id); return c && (
          <div key={id} className={`cs-tab${id === s.cur ? ' on' : ''}`} onClick={() => s.setCur(id)} role="tab" aria-selected={id === s.cur} tabIndex={0}>
            <span>{c.title}</span>
            <button aria-label={`Close ${c.title}`} onClick={e => { e.stopPropagation(); setOpen(o => { const n = o.filter(x => x !== id); if (id === s.cur && n.length) s.setCur(n[n.length - 1]); return n; }); }}><X /></button>
          </div>
        ); })}
      </div>
      <button className="icon-btn" aria-label="New chat" data-tip="New chat" onClick={() => show(s.add())}><Plus /></button>
      <button className={`icon-btn cs-all${list ? ' on' : ''}`} aria-label="All chats" data-tip={list ? undefined : `All chats (${s.chats.length})`} onClick={() => setList(v => !v)}><List /><b>{s.chats.length}</b></button>
      {list && <div className="cs-pop" role="dialog" aria-label="All chats"><ChatList chats={s.chats} cur={s.cur} pick={show} onNew={() => show(s.add())} /></div>}
    </div>
  );
}

// B · the current chat's title is the switcher
function Switcher({ s }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef(null);
  useAway(open, () => setOpen(false), wrap);
  return (
    <div className="cs-bar cs-b" ref={wrap}>
      <button className={`cs-current${open ? ' on' : ''}`} aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(v => !v)}>
        <span>{s.current?.title}</span><ChevronDown />
      </button>
      <span className="cs-fill" />
      <button className="icon-btn" aria-label="New chat" data-tip="New chat" onClick={() => s.add()}><Plus /></button>
      {open && <div className="cs-pop wide" role="dialog" aria-label="Chats"><ChatList chats={s.chats} cur={s.cur} pick={id => { s.setCur(id); setOpen(false); }} onNew={() => { s.add(); setOpen(false); }} /></div>}
    </div>
  );
}

// C · history slides over the thread, full height, roomier rows with the last line
function Panel({ s }) {
  const [open, setOpen] = useState(false), [q, setQ] = useState('');
  const list = useMemo(() => s.chats.filter(c => !q || `${c.title} ${c.last}`.toLowerCase().includes(q.toLowerCase())), [s.chats, q]);
  useEffect(() => { if (!open) return; const esc = e => e.key === 'Escape' && setOpen(false); addEventListener('keydown', esc); return () => removeEventListener('keydown', esc); }, [open]);
  return (
    <>
      <div className="cs-bar cs-c">
        <button className={`icon-btn${open ? ' on' : ''}`} aria-label="Chat history" aria-expanded={open} data-tip="All chats" onClick={() => setOpen(v => !v)}><History /></button>
        <span className="cs-ctitle">{s.current?.title}</span>
        <span className="cs-fill" />
        <button className="icon-btn" aria-label="New chat" data-tip="New chat" onClick={() => { s.add(); setOpen(false); }}><Plus /></button>
      </div>
      {open && (
        <div className="cs-panel" role="dialog" aria-label="All chats">
          <header><button className="icon-btn" aria-label="Back to chat" onClick={() => setOpen(false)}><ArrowLeft /></button><b>All chats</b><em>{s.chats.length}</em></header>
          <div className="cs-search"><label className="cs-field"><Search /><input autoFocus placeholder="Search titles and messages" value={q} onChange={e => setQ(e.target.value)} aria-label="Search chats" /></label></div>
          <div className="cs-scroll">
            {DAYS.map(d => { const items = list.filter(c => c.day === d); return items.length ? (
              <section key={d} className="cs-group"><h4>{d}</h4>
                {items.map(c => (
                  <button key={c.id} className={`cs-row tall${c.id === s.cur ? ' on' : ''}`} onClick={() => { s.setCur(c.id); setOpen(false); }}>
                    <span className="cs-top"><span className="cs-title">{c.title}</span><em>{c.time || d}</em></span>
                    <span className="cs-last">{c.last}</span>
                  </button>
                ))}
              </section>
            ) : null; })}
            {!list.length && <p className="cs-none">No chats match “{q}”.</p>}
          </div>
        </div>
      )}
    </>
  );
}

// D · compact select (as in the reference): field with the title ▾ + square New chat; plain list, title + age
function Compact({ s }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef(null);
  useAway(open, () => setOpen(false), wrap);
  return (
    <div className="cs-bar cs-d" ref={wrap}>
      <button className={`cs-select${open ? ' on' : ''}`} aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(v => !v)}>
        <span>{s.current?.title}</span><ChevronDown />
      </button>
      <button className="cs-sq" aria-label="New chat" data-tip="New chat" onClick={() => { s.add(); setOpen(false); }}><Plus /></button>
      {open && (
        <div className="cs-pop cs-under" role="dialog" aria-label="Chats">
          <ChatList chats={s.chats} cur={s.cur} pick={id => { s.setCur(id); setOpen(false); }} />
        </div>
      )}
    </div>
  );
}

// E · A's tabs inside D's field: fading strip + ▾ for the full list, square New chat beside it
function TabField({ s }) {
  const [open, setOpen] = useState([1, 2, 3, 4]);
  const [list, setList] = useState(false);
  const wrap = useRef(null), strip = useRef(null);
  useAway(list, () => setList(false), wrap);
  const show = id => { setOpen(o => (o.includes(id) ? o : [...o, id])); s.setCur(id); setList(false); };
  useEffect(() => { strip.current?.querySelector('.cs-tab.on')?.scrollIntoView({ inline: 'nearest', block: 'nearest' }); }, [s.cur]);
  return (
    <div className="cs-bar cs-e" ref={wrap}>
      <div className={`cs-tabfield${list ? ' on' : ''}`}>
        <div className="cs-strip" ref={strip}>
          {open.map(id => { const c = s.chats.find(x => x.id === id); return c && (
            <div key={id} className={`cs-tab${id === s.cur ? ' on' : ''}`} onClick={() => s.setCur(id)} role="tab" aria-selected={id === s.cur} tabIndex={0}>
              <span>{c.title}</span>
              <button aria-label={`Close ${c.title}`} onClick={e => { e.stopPropagation(); setOpen(o => { const n = o.filter(x => x !== id); if (id === s.cur && n.length) s.setCur(n[n.length - 1]); return n; }); }}><X /></button>
            </div>
          ); })}
        </div>
        <button className="cs-more" aria-label="All chats" aria-haspopup="dialog" aria-expanded={list} data-tip={list ? undefined : 'All chats'} onClick={() => setList(v => !v)}><ChevronDown /></button>
      </div>
      <button className="cs-sq" aria-label="New chat" data-tip="New chat" onClick={() => show(s.add())}><Plus /></button>
      {list && <div className="cs-pop cs-under" role="dialog" aria-label="All chats"><ChatList chats={s.chats} cur={s.cur} pick={show} /></div>}
    </div>
  );
}
