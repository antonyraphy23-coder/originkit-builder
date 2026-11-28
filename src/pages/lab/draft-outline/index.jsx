// Lab · Draft editor with a Layers panel (rail → Pages) and an Assets window (rail → Assets) for adding images.
// Route: /lab/draft-outline (?p=<project> like /draft). Built from the real editor pieces (Layers panel now lives in components/Layers); the Assets window is still lab-only.
import { useEffect, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { Upload, RefreshCw, Check, Copy, Layers, ChevronDown } from 'lucide-react';
import TabBar from '../../../components/TabBar/TabBar.jsx';
import { SettingsHost } from '../../../components/Settings/Settings.jsx';
import { EditorRail, CanvasBar, ChatPanel } from '../../../components/Editor/Editor.jsx';
import StatusBar from '../../../components/StatusBar/StatusBar.jsx';
import { PROJECTS } from '../../../data/projects.js';
import LayersPanel from '../../../components/Layers/Layers.jsx';
import AssetsModal from './AssetsModal.jsx';
import '../../draft/DraftPage.css';
import './assets.css';

export default function DraftOutlineLab() {
  const { pathname, search } = useLocation();
  const [params] = useSearchParams();
  const p = PROJECTS.find(x => x.name === params.get('p')) || PROJECTS[0];
  const [outline, setOutline] = useState(true);
  const [assets, setAssets] = useState(new URLSearchParams(location.search).has('assets') ? 'auto' : null);   // the Assets button (or 'auto' for ?assets review)
  useEffect(() => { document.title = `${p.name} — OriginKit`; }, [p.name]);

  return (
    <div className="page page-draft has-tabs">
      <TabBar
        current={{ name: p.name, href: pathname + search, thumb: p.thumb, edited: `Edited ${p.edited}` }}
        actions={
          <div className="tb-actions">
            <button className="btn btn-outline"><Upload />Export</button>
            <button className="btn btn-outline"><RefreshCw />Up to date</button>
            <button className="btn btn-outline"><img className="av" src="/assets/avatar.png" alt="" />Share</button>
            <button className="btn primary"><span className="dot"></span>Publish</button>
          </div>
        }
      />

      <EditorRail pagesOpen={outline} onPages={() => setOutline(o => !o)} onAssets={btn => setAssets(a => (a ? null : btn))} assetsOpen={!!assets} />

      <main className={`workspace${outline ? ' with-outline' : ''}`}>
        {outline && <LayersPanel addOpen={params.has('add')} site={`${p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.originkit.site`} />}
        <section className="canvas">
          <CanvasBar />
          <div className="preview" style={{ backgroundImage: p.thumb ? `url("${p.thumb}")` : 'none' }} />
        </section>

        <ChatPanel tab="create this footer" placeholder="Describe a change to the page" label="Describe a change">
          <span className="thought">Thought for 1s<ChevronDown /></span>
          <div className="answer"><p>You’ve selected the Work section. What would you like to change: the text, the card, the landscapes, or how it looks on phones?</p></div>
          <div className="meta-row">
            <button className="icon-btn" aria-label="Copy"><Copy /></button>
            <button className="icon-btn" aria-label="Show changes"><Layers /></button>
            <span className="t">Opus 5.5 · 4.0s</span>
          </div>
          <div className="done"><Check />Ready</div>
        </ChatPanel>
      </main>

      <StatusBar draft published="this-footer-section.originkit.site" />
      <AssetsModal anchor={assets} onClose={() => setAssets(null)} />
      <SettingsHost />
    </div>
  );
}
