// Shared editor pieces for /draft and /draft/new: left rail, canvas bar, chat panel.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Layers, Component, Frame, LayoutPanelTop, ChartLine, Plug, Settings, File, ChevronDown, Monitor, Tablet, Smartphone,
  ScanEye, Columns2, Maximize2, RotateCw, ExternalLink, Plus, History, Paperclip, LayoutGrid, Asterisk, Mic,
  CircleX, TriangleAlert, Check, LoaderCircle,
} from 'lucide-react';
import { emit } from '../../lib/bus.js';
import { withTheme } from '../../lib/theme.js';
import { isNewUser } from '../../data/projects.js';
import './Editor.css';

export function EditorRail() {
  return (
    <nav className="rail" aria-label="Editor tools">
      <Link to={withTheme(isNewUser() ? '/?new' : '/')} aria-label="Home"><img className="logo" src="/assets/logo.svg" alt="OriginKit" /></Link>
      <button className="icon-btn on" aria-label="Pages"><Layers /></button>
      <button className="icon-btn" aria-label="Components"><Component /></button>
      <button className="icon-btn" aria-label="Frames"><Frame /></button>
      <button className="icon-btn" aria-label="Layout"><LayoutPanelTop /></button>
      {/* ponytail: a link to /draft/analytics in the spec; that page isn't ported yet, so a plain button for now */}
      <button className="icon-btn" aria-label="Analytics" title="Analytics"><ChartLine /></button>
      <button className="icon-btn bottom" aria-label="Integrations"><Plug /></button>
      <hr className="rail-sep" />
      <button className="icon-btn" aria-label="Settings" onClick={() => emit('settings:open')}><Settings /></button>
    </nav>
  );
}

const DEVICES = [['Desktop', Monitor], ['Tablet', Tablet], ['Mobile', Smartphone]];

export function CanvasBar() {
  const [device, setDevice] = useState('Desktop');
  return (
    <div className="canvas-bar">
      <div className="left">
        <button className="btn ghost"><File />Home<ChevronDown /></button>
      </div>
      <div className="seg" role="tablist" aria-label="Viewport">
        {DEVICES.map(([id, Icon]) => (
          <button key={id} className={device === id ? 'on' : undefined} role="tab" aria-selected={device === id}
            aria-label={id} title={id} onClick={() => setDevice(id)}><Icon /></button>
        ))}
      </div>
      <div className="right">
        <div className="mode">
          <button className="btn ghost"><ScanEye />Ask</button>
          <button className="btn ghost" aria-label="Change mode"><ChevronDown /></button>
        </div>
        <button className="icon-btn" aria-label="Split view"><Columns2 /></button>
        <button className="icon-btn" aria-label="Full screen"><Maximize2 /></button>
        <button className="icon-btn" aria-label="Reload preview"><RotateCw /></button>
        <button className="icon-btn" aria-label="Open in new tab"><ExternalLink /></button>
      </div>
    </div>
  );
}

// children = thread contents; blank = the empty-thread state
export function ChatPanel({ tab, blank, children, placeholder, label, defaultValue, autoFocus }) {
  return (
    <aside className="chat" aria-label="Chat">
      <div className="chat-bar">
        <button className="chat-tab">{tab}</button>
        <button className="icon-btn" aria-label="New chat"><Plus /></button>
        <span className="spacer"></span>
        <button className="icon-btn" aria-label="Chat history"><History /></button>
      </div>

      <div className={blank ? 'thread blank' : 'thread'}>{children}</div>

      <div className="composer">
        <textarea placeholder={placeholder} aria-label={label} defaultValue={defaultValue} autoFocus={autoFocus}></textarea>
        <div className="row">
          <button className="icon-btn" aria-label="Attach"><Paperclip /></button>
          <button className="icon-btn" aria-label="Components"><LayoutGrid /></button>
          <span className="spacer"></span>
          <button className="btn ghost"><Asterisk />Opus 5.5<ChevronDown /></button>
          <button className="send" aria-label="Voice"><Mic /></button>
        </div>
      </div>
    </aside>
  );
}

// Bottom status bar for both draft pages: preview, problems, sync · connected services, update.
// ponytail: static sample state; real values come from the preview server, the agent connections and the updater.
const SERVICES = [['OriginKit'], ['Claude Code', 'Max'], ['Figma'], ['ChatGPT'], ['GitHub']];
export function StatusBar({ published }) {
  return (
    <footer className="statusbar">
      <span className="on"><span className="dot"></span>Preview live</span>
      <span title="0 errors, 0 warnings"><CircleX />0 <TriangleAlert />0</span>
      <span className="ok"><Check />Synced</span>
      <span className="spacer"></span>
      {SERVICES.map(([name, plan]) => (
        <span key={name} className="on"><span className="dot"></span>{name}{plan && <span className="plan">{plan}</span>}</span>
      ))}
      <span className="on">Plugins</span>
      {published && <span className="on"><span className="dot"></span>Published <span className="url">{published}</span></span>}
      <span className="updating"><LoaderCircle />Updating v0.2.25</span>
    </footer>
  );
}
