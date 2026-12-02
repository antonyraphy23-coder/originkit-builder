// /draft/new — the blank draft. ?t=Name names the tab, ?ask=… prefills the composer, ?new = new user.
import { useEffect, useRef, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { Upload } from 'lucide-react';
import TabBar from '../../components/TabBar/TabBar.jsx';
import { SettingsHost } from '../../components/Settings/Settings.jsx';
import { EditorRail, CanvasBar, ChatPanel } from '../../components/Editor/Editor.jsx';
import StatusBar from '../../components/StatusBar/StatusBar.jsx';
import GitHubPush from '../../components/GitHubPush/GitHubPush.jsx';
import SharePopover from '../../components/SharePopover/SharePopover.jsx';
import Assets from '../../components/Assets/Assets.jsx';
import LayersPanel from '../../components/Layers/Layers.jsx';
import BlankStart from './BlankStart.jsx';
import { useMoving } from '../../lib/motion.js';
import './DraftNewPage.css';

export default function DraftNewPage({ AssetsUI = Assets }) {   // AssetsUI: labs swap in other asset windows
  const { pathname, search } = useLocation();
  const [params] = useSearchParams();
  const name = params.get('t') || 'Untitled draft';
  const ask = params.get('ask') || '';
  const [layers, setLayers] = useState(false);   // rail → Pages opens the layers panel (a blank draft: one Home page, no sections)
  const moving = useMoving(layers);   // clip the panel only while it slides
  const [assets, setAssets] = useState(params.has('assets') ? 'auto' : null);   // rail → Assets: the button the popover opens beside ('auto' = ?assets review)
  const firstSearch = useRef(search).current;   // a new draft opened while on this page fades in fresh

  useEffect(() => { document.title = `${name} — OriginKit`; }, [name]);

  return (
    <div className="page page-draft-new has-tabs">
      <TabBar
        current={{ name, href: pathname + search, edited: 'Edited just now' }}
        actions={
          <div className="tb-actions">
            <GitHubPush name={name} />
            <button className="btn btn-outline"><Upload />Export</button>
            <SharePopover />
            <button className="btn primary" disabled title="Build something first">Publish</button>
          </div>
        }
      />

      <EditorRail pagesOpen={layers} onPages={() => setLayers(o => !o)} onAssets={btn => setAssets(a => (a ? null : btn))} assetsOpen={!!assets} />

      {/* keyed on the address so a new draft gets a fresh canvas and an empty composer */}
      <main className={`workspace has-layers${layers ? ' with-outline' : ''}${moving ? ' is-moving' : ''}`} key={search}>
        <LayersPanel blank site="untitled-draft.originkit.site" shown={layers} onClose={() => setLayers(false)} />   {/* always mounted so it can glide open and shut */}
        <section className="canvas">
          <CanvasBar site="untitled-draft.originkit.site" />
          <div className={search !== firstSearch ? 'preview blank is-new' : 'preview blank'}>
            {['a', 'b', 'c'].includes(params.get('blank')) ? <BlankStart variant={params.get('blank')} /> : (
            <div className="empty">
              <svg viewBox="0 0 340 200" fill="none" aria-hidden="true">
                <g transform="rotate(-4 95 110)"><rect x="10" y="30" width="170" height="150" rx="8" fill="#2E2E30"/><circle cx="125" cy="72" r="14" fill="#3A3A3C"/><path d="M10 150l50-48 38 34 30-22 52 46v12a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8z" fill="#38383A"/></g>
                <g transform="rotate(4 240 95)"><rect x="150" y="10" width="180" height="170" rx="10" fill="#333335" stroke="#3D3D3F"/><circle cx="166" cy="26" r="4" fill="#4A4A4C"/><rect x="286" y="23" width="16" height="4" rx="2" fill="#4A4A4C"/><rect x="306" y="23" width="12" height="4" rx="2" fill="#4A4A4C"/>
                  <rect x="164" y="46" width="118" height="8" rx="3" fill="#4A4A4C"/><rect x="164" y="60" width="80" height="6" rx="3" fill="#424244"/><rect x="164" y="72" width="98" height="5" rx="2.5" fill="#424244"/>
                  <rect x="164" y="88" width="34" height="9" rx="4.5" fill="#48484A"/><rect x="204" y="88" width="34" height="9" rx="4.5" fill="#48484A"/>
                  <rect x="164" y="124" width="48" height="36" rx="4" fill="#3F3F41"/><rect x="218" y="124" width="48" height="36" rx="4" fill="#3F3F41"/><rect x="272" y="124" width="46" height="36" rx="4" fill="#3F3F41"/></g>
              </svg>
              <b>Paste an image to use as a reference</b>
              <span>Or describe what you want in chat</span>
            </div>
            )}
          </div>
        </section>

        <ChatPanel tab="New chat" blank placeholder="Describe what you want to design…" label="Describe what to design"
          defaultValue={ask} autoFocus={!!ask}>   {/* focus only when prefilled; otherwise the box rests on its normal border */}
          Your conversation shows up here.
        </ChatPanel>
      </main>

      <StatusBar draft />

      <AssetsUI anchor={assets} onClose={() => setAssets(null)} />
      <SettingsHost />
    </div>
  );
}
