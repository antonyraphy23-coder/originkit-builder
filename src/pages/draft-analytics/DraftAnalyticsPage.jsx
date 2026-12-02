// /draft/analytics — analytics for the site being built (rail → Analytics). ?p=<project name> like /draft.
// Only the "no visitors yet" state is here: the charts are still being designed, so don't build them yet.
import { useEffect } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { Upload, ExternalLink, ChartNoAxesCombined, Send, Link2 } from 'lucide-react';
import EmptyState from '../../components/EmptyState/EmptyState.jsx';
import TabBar from '../../components/TabBar/TabBar.jsx';
import { SettingsHost } from '../../components/Settings/Settings.jsx';
import { EditorRail, ChatPanel } from '../../components/Editor/Editor.jsx';
import StatusBar from '../../components/StatusBar/StatusBar.jsx';
import GitHubPush from '../../components/GitHubPush/GitHubPush.jsx';
import SharePopover from '../../components/SharePopover/SharePopover.jsx';
import PublishPopover from '../../components/PublishPopover/PublishPopover.jsx';
import { PROJECTS } from '../../data/projects.js';
import '../draft/DraftPage.css';
import './DraftAnalyticsPage.css';

export default function DraftAnalyticsPage() {
  const { pathname, search } = useLocation();
  const [params] = useSearchParams();
  const p = PROJECTS.find(x => x.name === params.get('p')) || PROJECTS[0];
  const site = `${p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.originkit.site`;
  useEffect(() => { document.title = `Analytics · ${p.name} — OriginKit`; }, [p.name]);

  return (
    <div className="page page-draft has-tabs is-analytics">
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
      <EditorRail view="analytics" />

      <main className="workspace an">
        <section className="an-pane">
          <header className="an-head">
            <h1>Analytics</h1>
            <a className="an-site" href={`https://${site}`} target="_blank" rel="noopener" data-tip="Open the live site">{site}<ExternalLink /></a>
          </header>
          <div className="an-none">
            <EmptyState icon={ChartNoAxesCombined} title="No visitors yet"
              text="Analytics starts counting once your site is published and someone opens it. Share your link to get the first visits."
              actions={[{ icon: Send, label: 'Publish', primary: true, onClick: () => document.querySelector('.pb-trigger')?.click() }, { icon: Link2, label: 'Copy link', onClick: () => navigator.clipboard?.writeText(`https://${site}`) }]} />
          </div>
        </section>
        <ChatPanel tab="create this footer" placeholder="Describe a change to the page" label="Describe a change" />
      </main>

      <StatusBar draft published={site} />
      <SettingsHost />
    </div>
  );
}
