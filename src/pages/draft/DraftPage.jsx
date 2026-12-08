// /draft — the editor with a thread and live preview. ?p=<project name> opens that sample project; ?assets opens the Assets popover;
// ?page=404 opens the site's 404 page.
import { useEffect, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { Upload } from 'lucide-react';
import TabBar from '../../components/TabBar/TabBar.jsx';
import { SettingsHost } from '../../components/Settings/Settings.jsx';
import { EditorRail, CanvasBar, ChatPanel } from '../../components/Editor/Editor.jsx';
import StatusBar from '../../components/StatusBar/StatusBar.jsx';
import GitHubPush from '../../components/GitHubPush/GitHubPush.jsx';
import SharePopover from '../../components/SharePopover/SharePopover.jsx';
import PublishPopover from '../../components/PublishPopover/PublishPopover.jsx';
import LayersPanel from '../../components/Layers/Layers.jsx';
import { useMoving } from '../../lib/motion.js';
import Assets from '../../components/Assets/Assets.jsx';
import { PROJECTS } from '../../data/projects.js';
import { useVersions, all, lookOf } from '../../components/VersionHistory/versions.js';
import { NotFound } from '../not-found/NotFoundPage.jsx';
import { emit, on } from '../../lib/bus.js';
import './DraftPage.css';

export default function DraftPage() {
  const { pathname, search } = useLocation();
  const [params] = useSearchParams();
  // ponytail: unknown or missing ?p= shows the first sample project ("This footer section"), as the spec page does
  const p = PROJECTS.find(x => x.name === params.get('p')) || PROJECTS[0];

  const [layers, setLayers] = useState(() => !params.has('assets'));   // rail → Pages toggles the Layers panel; arriving for Assets (from Data / Analytics) opens just the assets window
  const moving = useMoving(layers);   // clip the panel only while it slides
  const [assets, setAssets] = useState(params.has('assets') ? 'auto' : null);   // rail → Assets: the button it opens beside ('auto' = ?assets review)

  const start = params.get('page') === '404' ? '404' : 'Home', [page, setPage] = useState(start);   // the page in the preview
  useEffect(() => { const off = [on('pages:open', setPage), on('pages:added', setPage)]; return () => off.forEach(f => f()); }, []);

  const { V, CURRENT } = useVersions(), shownLook = lookOf(all(V).find(v => v.id === CURRENT)?.look ?? 0);   // the preview shows the current version (a restore changes it)
  useEffect(() => { document.title = `${p.name} — OriginKit`; }, [p.name]);

  return (
    <div className="page page-draft has-tabs">
      <TabBar
        current={{ name: p.name, href: pathname + search, thumb: p.thumb, edited: `Edited ${p.edited}` }}
        actions={
          <div className="tb-actions">
            <GitHubPush name={p.name} />
            <button className="btn btn-outline"><Upload />Export</button>
            <SharePopover />
            <PublishPopover name={p.name} published={p.status === 'Published'} />
          </div>
        }
      />

      <EditorRail pagesOpen={layers} onPages={() => setLayers(o => !o)} onAssets={btn => setAssets(a => (a ? null : btn))} assetsOpen={!!assets} />

      <main className={`workspace has-layers${layers ? ' with-outline' : ''}${moving ? ' is-moving' : ''}`}>
        <LayersPanel start={start} site={`${p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.originkit.site`} shown={layers} onClose={() => setLayers(false)} />   {/* always mounted so it can glide open and shut */}
        <section className="canvas">
          <CanvasBar start={start} pages={['Home', 'Work', 'About', 'Contact', ...(start === '404' ? ['404'] : [])]} site={`${p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.originkit.site`} />
          {page === '404' ? <div className="preview"><NotFound onHome={() => emit('pages:open', 'Home')} /></div>
            : <div className="preview" style={{ backgroundImage: p.thumb ? `url("${p.thumb}")` : 'none', ...shownLook, transition: 'filter .4s ease' }} />}
        </section>

        {/* thread left empty for now; the real one streams from the agent */}
        <ChatPanel tab="create this footer" placeholder="Describe a change to the page" label="Describe a change" defaultValue={params.get('ask') || ''} autoFocus={params.has('ask')} />   {/* ?ask= prefills the chat (e.g. Data → Add a form) */}
      </main>

      <StatusBar draft published="this-footer-section.originkit.site" />

      <Assets anchor={assets} onClose={() => setAssets(null)} />
      <SettingsHost />
    </div>
  );
}
