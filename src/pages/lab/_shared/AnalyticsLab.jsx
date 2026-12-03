// Analytics explorations (/lab/analytics-overview | -map | -bento): the /draft/analytics editor shell around one of the
// Explore layouts (./Explore.jsx). Chat suggestions prefill the composer, like the real page.
import { useState } from 'react';
import { Upload, ExternalLink, RotateCw, Sparkles } from 'lucide-react';
import TabBar from '../../../components/TabBar/TabBar.jsx';
import { EditorRail, ChatPanel } from '../../../components/Editor/Editor.jsx';
import StatusBar from '../../../components/StatusBar/StatusBar.jsx';
import { SettingsHost } from '../../../components/Settings/Settings.jsx';
import GitHubPush from '../../../components/GitHubPush/GitHubPush.jsx';
import SharePopover from '../../../components/SharePopover/SharePopover.jsx';
import PublishPopover from '../../../components/PublishPopover/PublishPopover.jsx';
import { PROJECTS } from '../../../data/projects.js';
import Explore from './Explore.jsx';
import ExploreClassic from './ExploreClassic.jsx';
import DateRangePicker from '../../../components/DateRangePicker/DateRangePicker.jsx';
import '../../draft/DraftPage.css';
import '../../draft-analytics/DraftAnalyticsPage.css';
import './explore.css';

const ask = q => { const t = document.querySelector('.chat .composer textarea'); if (!t) return; t.value = q; t.dispatchEvent(new Event('input', { bubbles: true })); t.focus(); t.setSelectionRange(q.length, q.length); };
const SUGGEST = ['Why do most visitors leave from Home?', 'When should I post my link?', 'What changed after I published?'];

export default function AnalyticsLab({ children, classic }) {   // classic: 'overview' | 'map' | 'bento' — the pre-gauges versions (ExploreClassic)
  const [range, setRange] = useState(null);   // the top-bar date range (null = the picker's default, Last 30 days)
  const p = PROJECTS.find(x => x.name === 'Glimmer Vale') || PROJECTS[0];
  const site = `${p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.originkit.site`;
  return (
    <div className="page page-draft has-tabs is-analytics">
      <TabBar
        current={{ name: p.name, href: location.pathname, thumb: p.thumb, edited: `Edited ${p.edited}` }}
        actions={
          <div className="tb-actions">
            <GitHubPush name={p.name} />
            <button className="btn btn-outline"><Upload />Export</button>
            <SharePopover />
            <PublishPopover name={p.name} published />
          </div>
        }
      />
      <EditorRail view="analytics" />
      <main className="workspace an">
        <section className="an-pane">
          <header className="an-head">
            <h1>Analytics</h1>
            <a className="an-site" href={`https://${site}`} target="_blank" rel="noopener" data-tip="Open the live site">{site}<ExternalLink /></a>
            {classic && <span className="an-online ex-live"><span className="dot" />1 online</span>}
            <span className="st-fill" />
            {classic === 'overview' || classic?.startsWith('cards') ? <DateRangePicker onChange={setRange} /> : <span className="ex-unit">{classic ? 'Last 30 days' : 'Last 7 days'}</span>}
            <button className="icon-btn" aria-label="Refresh" data-tip="Refresh"><RotateCw /></button>
          </header>
          <div className={`an-body ex-body${classic ? ` ex-${classic}` : ''}`}>{classic ? <ExploreClassic variant={classic} range={range} /> : children ?? <Explore />}</div>
        </section>
        <ChatPanel tab="New chat" placeholder="Ask about your traffic, or describe a change" label="Ask about your traffic">
          <div className="an-suggest">
            <span className="an-sk"><Sparkles />Ask about your traffic</span>
            {SUGGEST.map(q => <button key={q} type="button" className="an-q" onClick={() => ask(q)}>{q}</button>)}
          </div>
        </ChatPanel>
      </main>
      <StatusBar draft published={site} />
      <SettingsHost />
    </div>
  );
}
