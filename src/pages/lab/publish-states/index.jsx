// Publish popover — every state, rendered by the real component (src/components/PublishPopover).
import { Upload } from 'lucide-react';
import PublishPopover from '../../../components/PublishPopover/PublishPopover.jsx';
import { GitHubMark } from '../../../components/GitHubImport/GitHubImport.jsx';
import '../../draft/DraftPage.css';
import '../github-push/github-push.css';
import './publish-states.css';

const STATES = [
  ['first', 'First publish', 'Reference look at the previous size: 360 wide, 12px corners, 36px URL rows (8px corners), 36px Publish, inset line, 48px Optimize row.'],
  ['publishing', 'Publishing', 'Centred status: logo, address to copy, a thin bar with a striped remainder and the current step; the top-bar button says Publishing….'],
  ['live', 'Live', 'Green Live badge, address to copy, Visit site; quiet Unpublish under it.'],
  ['changes', 'Changes to publish', '"3 changes since you last published" and Update site.'],
  ['confirm', 'Unpublish?', 'Says what goes offline and what stays; Cancel focused, red Unpublish.'],
];

export default function PublishStates() {
  return (
    <div className="page page-draft lab-tp pb-board">
      <h1>Publish · all states</h1>
      <p>Rendered by the real popover, on the same shell as GitHub and Share.</p>
      <div className="tp-grid">
        {STATES.map(([state, name, note]) => (
          <div className="cell" key={name}>
            <div className="tp-stage">
              <div className="tb-actions">
                <button className="icon-btn ghp-trigger" aria-label="GitHub"><GitHubMark className="ghp-mark" /></button>
                <button className="btn btn-outline"><Upload />Export</button>
                <button className="btn btn-outline"><img className="av" src="/assets/avatar.png" alt="" />Share</button>
                <PublishPopover name="Glimmer Vale" state={state} freeze />
              </div>
            </div>
            <b>{name}</b><span>{note}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
