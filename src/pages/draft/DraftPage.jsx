// /draft — the editor with a thread and live preview. ?p=<project name> opens that sample project.
import { useEffect } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { Upload, RefreshCw, Check, Copy, Code, Layers, ChevronDown, CircleX, TriangleAlert } from 'lucide-react';
import TabBar from '../../components/TabBar/TabBar.jsx';
import { SettingsHost } from '../../components/Settings/Settings.jsx';
import { EditorRail, CanvasBar, ChatPanel } from '../../components/Editor/Editor.jsx';
import { PROJECTS } from '../../data/projects.js';
import './DraftPage.css';

export default function DraftPage() {
  const { pathname, search } = useLocation();
  const [params] = useSearchParams();
  // ponytail: unknown or missing ?p= shows the first sample project ("This footer section"), as the spec page does
  const p = PROJECTS.find(x => x.name === params.get('p')) || PROJECTS[0];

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

      <EditorRail />

      <main className="workspace">
        <section className="canvas">
          <CanvasBar />
          <div className="preview" style={{ backgroundImage: p.thumb ? `url("${p.thumb}")` : 'none' }}>
            <span className="preview-tag"><span className="dot"></span>Live preview</span>
          </div>
        </section>

        {/* ponytail: canned sample thread; the real one streams from the agent */}
        <ChatPanel tab="create this footer" placeholder="Describe a change to the page" label="Describe a change">
          <div>
            <div className="done"><Check />Edited the Footer section</div>
            <div className="meta-row">
              <button className="icon-btn" aria-label="Copy"><Copy /></button>
              <button className="icon-btn" aria-label="View code"><Code /></button>
              <button className="icon-btn" aria-label="Show changes"><Layers /></button>
              <span className="t">Opus 5.5 · 7.2s</span>
            </div>
          </div>

          <div className="bubble">Make the wordmark fade into the dotted pattern at the bottom</div>

          <span className="thought">Thought for 1s<ChevronDown /></span>
          <div className="answer">
            <p>Done. The wordmark now dissolves into the dot pattern along its lower edge.</p>
            <ul>
              <li><b>Fade:</b> the letters blend from solid to dotted over the bottom third.</li>
              <li><b>Pattern:</b> the dots use the same spacing as the guide line above.</li>
            </ul>
            <p>The rest of the footer is unchanged.</p>
          </div>
          <div className="meta-row">
            <button className="icon-btn" aria-label="Copy"><Copy /></button>
            <span className="t">1 change · Opus 5.5 · 5.5s</span>
          </div>
        </ChatPanel>
      </main>

      <footer className="statusbar">
        <span className="on"><span className="dot"></span>Preview live</span>
        <span><CircleX />0 <TriangleAlert />0</span>
        <span className="ok"><Check />Synced</span>
        <span className="spacer"></span>
        <span className="on"><span className="dot"></span>OriginKit</span>
        <span className="on"><span className="dot"></span>Claude Code</span>
        <span className="on"><span className="dot"></span>Figma</span>
        <span className="on"><span className="dot"></span>ChatGPT</span>
        <span><span className="dot muted"></span>GitHub</span>
        <span>Plugins</span>
        <span className="on"><span className="dot"></span>Published <span className="url">this-footer-section.originkit.site</span></span>
        <span>v0.2.22</span>
      </footer>

      <SettingsHost />
    </div>
  );
}
