// Date range picker: a pill ("Nov 1 – Dec 1") that opens presets + two months (Mon-first). Click a start day, then an end day;
// the range shows as one band per week row. Future days are dimmed and can't be picked. Apply commits and closes.
// <DateRangePicker value={[from, to]} onChange={([from, to]) => …} /> — uncontrolled if value is left out (starts at Last 30 days).
import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './DateRangePicker.css';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const day0 = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const add = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const same = (a, b) => a && b && a.getTime() === b.getTime();
const short = d => `${MONTHS[d.getMonth()].slice(0, 3)} ${d.getDate()}`;
export const rangeLabel = ([a, b]) => (same(a, b) ? short(a) : `${short(a)} – ${short(b)}`);

const TODAY = day0(new Date());
export const LAST30 = [add(TODAY, -29), TODAY];   // 30 days counting today; also where the picker starts
const PRESETS = [
  ['Today', () => [TODAY, TODAY]],
  ['Yesterday', () => [add(TODAY, -1), add(TODAY, -1)]],
  ['Last 7 days', () => [add(TODAY, -6), TODAY]],
  ['Last 30 days', () => LAST30],
  ['Month to date', () => [new Date(TODAY.getFullYear(), TODAY.getMonth(), 1), TODAY]],
];

function Month({ year, month, from, to, hover, onPick, onHover, prev, next }) {
  const first = new Date(year, month, 1), lead = (first.getDay() + 6) % 7, count = new Date(year, month + 1, 0).getDate();
  const end = to || (from && hover && hover >= from ? hover : null);   // preview the band while choosing the end
  const cells = [...Array(lead).fill(null), ...Array.from({ length: count }, (_, i) => new Date(year, month, i + 1))];
  return (
    <div className="dr-month">
      <header>
        <button className="dr-nav" aria-label="Previous month" onClick={prev} disabled={!prev}><ChevronLeft /></button>
        <b>{MONTHS[month]} {year}</b>
        <button className="dr-nav" aria-label="Next month" onClick={next} disabled={!next}><ChevronRight /></button>
      </header>
      <div className="dr-grid" role="grid" onPointerLeave={() => onHover(null)}>
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <span key={i} className="dr-dow">{d}</span>)}
        {cells.map((d, i) => {
          if (!d) return <span key={'e' + i} />;
          const col = i % 7, future = d > TODAY;
          const inR = from && end && d >= from && d <= end, isFrom = same(d, from), isTo = same(d, end) || (!end && isFrom);
          const cls = ['dr-day', inR && 'in', (isFrom || (inR && (col === 0 || d.getDate() === 1))) && 'rs', (isTo || (inR && (col === 6 || d.getDate() === count))) && 're',
            (isFrom || isTo) && 'edge', same(d, TODAY) && 'today', future && 'future'].filter(Boolean).join(' ');
          return <button key={i} className={cls} disabled={future} onClick={() => onPick(d)} onPointerEnter={() => onHover(d)} aria-pressed={inR || isFrom}>{d.getDate()}</button>;
        })}
      </div>
    </div>
  );
}

export const presetName = r => PRESETS.find(([, f]) => { const [a, b] = f(); return same(a, r[0]) && same(b, r[1]); })?.[0];
// triggerClass / renderTrigger(label) let a host style its own trigger (e.g. a card's "Last 30 days ▾" pill)
export default function DateRangePicker({ value, onChange, align = 'right', triggerClass = 'dr-trigger', renderTrigger }) {
  const [own, setOwn] = useState(LAST30);
  const applied = value || own;
  const [open, setOpen] = useState(false), [draft, setDraft] = useState(applied), [hover, setHover] = useState(null);
  const [view, setView] = useState(() => new Date(applied[1].getFullYear(), applied[1].getMonth() - 1, 1));   // left month
  const wrap = useRef(null);
  useEffect(() => { if (open) { setDraft(applied); setView(new Date(applied[1].getFullYear(), applied[1].getMonth() - 1, 1)); } }, [open]);   // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!open) return;
    const away = e => !wrap.current?.contains(e.target) && setOpen(false), esc = e => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', away); addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', away); removeEventListener('keydown', esc); };
  }, [open]);
  const [from, to] = draft;
  const pick = d => (from && !to && d >= from ? setDraft([from, d]) : setDraft([d, null]));
  const changed = to && !(same(from, applied[0]) && same(to, applied[1]));
  const apply = () => { if (!to) return; value ? onChange?.([from, to]) : setOwn([from, to]); onChange && !value && onChange([from, to]); setOpen(false); };
  const right = new Date(view.getFullYear(), view.getMonth() + 1, 1), canNext = new Date(right.getFullYear(), right.getMonth() + 1, 1) <= new Date(TODAY.getFullYear(), TODAY.getMonth() + 1, 1);
  const preset = PRESETS.find(([, f]) => { const [a, b] = f(); return same(a, from) && same(b, to); })?.[0];
  return (
    <div className="dr" ref={wrap}>
      <button className={`${triggerClass}${open ? ' on' : ''}`} aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(o => !o)}>{renderTrigger ? renderTrigger(presetName(applied) || rangeLabel(applied)) : rangeLabel(applied)}</button>
      {open && (
        <div className={`dr-pop ${align}`} role="dialog" aria-label="Date range">
          <div className="dr-body">
            <ul className="dr-presets">{PRESETS.map(([label, f]) => (
              <li key={label}><button aria-pressed={preset === label} onClick={() => { const r = f(); setDraft(r); setView(new Date(r[1].getFullYear(), r[1].getMonth() - 1, 1)); }}>{label}</button></li>
            ))}</ul>
            <Month year={view.getFullYear()} month={view.getMonth()} from={from} to={to} hover={hover} onPick={pick} onHover={setHover}
              prev={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))} />
            <Month year={right.getFullYear()} month={right.getMonth()} from={from} to={to} hover={hover} onPick={pick} onHover={setHover}
              next={canNext ? () => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1)) : null} />
          </div>
          <footer>
            <span className="dr-sum">{to ? rangeLabel([from, to]) : from ? `${short(from)} – pick an end day` : 'Pick a start day'}</span>
            <button className="dr-apply" disabled={!changed} onClick={apply}>Apply</button>
          </footer>
        </div>
      )}
    </div>
  );
}
