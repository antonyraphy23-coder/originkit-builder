// Share popover — every state, rendered by the real component (src/components/SharePopover), so this always matches the Draft pages.
import { Upload } from 'lucide-react';
import SharePopover from '../../../components/SharePopover/SharePopover.jsx';
import { GitHubMark } from '../../../components/GitHubImport/GitHubImport.jsx';
import '../../draft/DraftPage.css';
import '../github-push/github-push.css';
import './share-states.css';

const STATES = [
  ['default', 'Default', 'You and three people; How you work together in its own card; link access and Copy link in the footer.'],
  ['solo', 'Just you', 'Nobody invited yet: only your row.'],
  ['inviting', 'Inviting', 'Valid emails typed (comma separated): Invite turns white.'],
  ['menu', 'Role menu open', 'Open picker raised (bg-5 + border-4); list with Editor / Viewer and Remove access.'],
  ['copied', 'Link copied', 'Copy link confirms in place with a green check.'],
];

export default function ShareStates() {
  return (
    <div className="page page-draft lab-tp sh-states">
      <h1>Share · all states</h1>
      <p>Rendered by the real popover, so this always matches the Draft pages.</p>
      <div className="tp-grid">
        {STATES.map(([state, name, note]) => (
          <div className="cell" key={state}>
            <div className="tp-stage">
              <div className="tb-actions">
                <button className="icon-btn ghp-trigger" aria-label="GitHub"><GitHubMark className="ghp-mark" /></button>
                <button className="btn btn-outline"><Upload />Export</button>
                <SharePopover state={state} freeze />
                <button className="btn primary"><span className="dot"></span>Publish</button>
              </div>
            </div>
            <b>{name}</b><span>{note}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
