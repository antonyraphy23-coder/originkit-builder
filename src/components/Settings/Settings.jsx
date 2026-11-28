// Settings window (Account · Usage · Appearance) + agent usage:
//   <SettingsHost />  render once per page; opens on emit('settings:open', 'account'|'usage'|'appearance')
//   <HelpButton />    the ? icon button with the Help & feedback menu (sits in the account row .me-row)
//   <UsageChip />     near-limit chip above the prompt when a session is ≥ WARN % used (?usage=85 forces it)
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { X, User, Gauge, Palette, Sun, Moon, ArrowUpRight, CircleHelp, BookOpenText, Sparkles, Keyboard, Bug, MessageCircle } from 'lucide-react';
import { on, emit } from '../../lib/bus.js';
import { isLight, withTheme } from '../../lib/theme.js';
import { AGENTS, WARN } from '../../data/agents.js';
import { LOGOS } from '../../data/logos.js';
import './Settings.css';

const Mark = ({ id }) => LOGOS[id]
  ? <svg className={`su-mark ${id}`} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d={LOGOS[id]} /></svg> : null;
const Bar = ({ pct }) => (
  <span className={`su-bar${pct >= WARN ? ' warn' : ''}`} role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow={pct}><span style={{ width: `${pct}%` }} /></span>
);
const SECTIONS = [['account', User, 'Account'], ['usage', Gauge, 'Usage'], ['appearance', Palette, 'Appearance']];

function Body({ section }) {
  const dark = !isLight();
  if (section === 'account') return <>
    <h2>Account</h2>
    <div className="su-row"><img className="su-av" src="/assets/avatar.png" alt="" /><div><b>My account</b><span>Signed in</span></div><Link className="su-btn" to={withTheme('/login')}>Log out</Link></div>
    <h3>Connected agents</h3>
    {/* ponytail: disconnect is visual only */}
    {AGENTS.map(a => <div className="su-row" key={a.id}><Mark id={a.id} /><div><b>{a.name}</b><span>{a.plan} plan · connected</span></div><button className="su-btn" type="button">Disconnect</button></div>)}
  </>;
  if (section === 'usage') return <>
    <h2>Usage</h2><p className="su-sub">Limits come from each agent's own plan. OriginKit just shows them here.</p>
    {AGENTS.map(a => (
      <section className="su-card" key={a.id}>
        <header><Mark id={a.id} /><b>{a.name}</b><span className="su-plan">{a.plan}</span><a className="su-link" href={a.manage} target="_blank" rel="noopener">Manage plan<ArrowUpRight /></a></header>
        <p className="su-status">{a.session.used >= WARN ? `Close to your session limit. It resets at ${a.session.resets}.` : 'On track. You should reach the next reset with room to spare.'}</p>
        <div className="su-line"><div><b>Current session</b><span>Resets at {a.session.resets}</span></div><Bar pct={a.session.used} /><em>{a.session.used}% used</em></div>
        <div className="su-line"><div><b>This week</b><span>Resets {a.week.resets}</span></div><Bar pct={a.week.used} /><em>{a.week.used}% used</em></div>
        <h3>This week by model</h3>
        {a.models.map(([m, p]) => <div className="su-line small" key={m}><div><b>{m}</b></div><Bar pct={p} /><em>{p}%</em></div>)}
      </section>
    ))}
  </>;
  // The theme is set on <html> before paint (index.html), so switching reloads the page with/without ?theme=light
  const pick = val => {
    if ((val === 'dark') === dark) return;
    const u = new URL(location.href); val === 'dark' ? u.searchParams.delete('theme') : u.searchParams.set('theme', 'light');
    location.assign(u.pathname + u.search + u.hash);
  };
  return <>
    <h2>Appearance</h2>
    <div className="su-theme" role="radiogroup" aria-label="Theme">
      <button role="radio" aria-checked={!dark} onClick={() => pick('light')}><Sun />Light</button>
      <button role="radio" aria-checked={dark} onClick={() => pick('dark')}><Moon />Dark</button>
    </div>
  </>;
}

export function SettingsHost() {
  const [section, setSection] = useState(null);   // null = closed
  const last = useRef('usage'), lastFocus = useRef(null), navRef = useRef(null);
  useEffect(() => on('settings:open', which => {
    if (!navRef.current) lastFocus.current = document.activeElement;
    setSection(last.current = which || last.current);
  }), []);
  const open = !!section;
  useEffect(() => { if (open) navRef.current?.querySelector('[aria-current]')?.focus(); }, [open]);
  const close = () => { setSection(null); lastFocus.current?.focus?.(); };
  if (!open) return null;
  return createPortal(<>
    <div className="su-scrim" onClick={close} />
    <div className="su" role="dialog" aria-modal="true" aria-label="Settings" onKeyDown={e => e.key === 'Escape' && close()}>
      <header className="su-head"><b>Settings</b><button className="su-x" onClick={close} aria-label="Close"><X /></button></header>
      <div className="su-split">
        <nav className="su-nav" ref={navRef}>
          {SECTIONS.map(([k, Icon, t]) => <button key={k} aria-current={k === section ? 'page' : undefined} onClick={() => setSection(last.current = k)}><Icon />{t}</button>)}
        </nav>
        <div className="su-body"><Body section={section} /></div>
      </div>
    </div>
  </>, document.body);
}

export function HelpButton() {
  const [open, setOpen] = useState(false);
  const btn = useRef(null), menu = useRef(null);
  useEffect(() => {
    if (!open) return;
    menu.current?.querySelector('a')?.focus();
    const out = e => { if (!menu.current?.contains(e.target)) setOpen(false); };
    document.addEventListener('click', out);
    return () => document.removeEventListener('click', out);
  }, [open]);
  return <>
    {/* menu sits before the button so `.icon-btn + .icon-btn` (Help → Settings gear) still matches; it's absolutely positioned */}
    {open && (
      // ponytail: placeholder links until docs / changelog / support exist
      <div className="su-help" role="menu" ref={menu} onKeyDown={e => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); } }}>
        <a role="menuitem" href="#"><BookOpenText />Documentation</a><a role="menuitem" href="#"><Sparkles />What’s new</a>
        <a role="menuitem" href="#"><Keyboard />Keyboard shortcuts</a><hr /><a role="menuitem" href="#"><Bug />Report a bug</a><a role="menuitem" href="#"><MessageCircle />Contact support</a>
      </div>
    )}
    <button ref={btn} className="icon-btn" aria-label="Help & feedback" title="Help & feedback" data-help="" aria-haspopup="menu" aria-expanded={open}
      onClick={e => { e.stopPropagation(); setOpen(v => !v); }}><CircleHelp /></button>
  </>;
}

export function UsageChip() {
  const [gone, setGone] = useState(false);
  const hot = AGENTS.find(a => a.session.used >= WARN);
  if (!hot || gone) return null;
  return (
    <div className="su-chip" role="status">
      <Gauge /><span><b>{hot.name} session {hot.session.used}% used</b> · resets {hot.session.resets}</span>
      <button type="button" onClick={() => emit('settings:open', 'usage')}>Details</button>
      <button type="button" className="su-chipx" aria-label="Dismiss" onClick={() => setGone(true)}><X /></button>
    </div>
  );
}
