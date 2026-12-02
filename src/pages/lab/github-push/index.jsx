// GitHub push popover — every state, rendered by the real component (src/components/GitHubPush), so this frame
// always matches the Draft pages. Each card opens one copy pinned to its state.
import { Upload } from 'lucide-react';
import GitHubPush from '../../../components/GitHubPush/GitHubPush.jsx';
import '../../draft/DraftPage.css';
import './github-push.css';

const STATES = [
  ['connect', 'Not connected', 'First click: one job, connect.'],
  ['form', 'New repository', 'Labelled name: grey owner / white repo name, a quiet grey "Disconnect GitHub" under Create and push; who can see it; push.'],
  ['taken', 'Name taken', 'Red field edge, the message under the name with a one-click fix; push waits.'],
  ['pushing', 'Pushing', 'One line and a bar; it keeps going if you close it.'],
  ['pushed', 'Pushed', 'A repo card: owner / repo with Private, branch · files · time, address to copy; Open on GitHub.'],
  ['changes', 'Changes to push', 'Linked repo; "3 changes to push" opens the list; quiet "Disconnect GitHub" under the button; Push 3 changes.'],
  ['behind', 'New commits on GitHub', 'Someone pushed to the repo (a dev, an agent): see the commits, Pull them in.'],
  ['both', 'Pull, then push', 'Both sides changed: pull theirs first so yours lands on top, then push.'],
  ['confirm', 'Disconnect?', 'Disconnect swaps the popover for a confirm; Cancel goes back.'],
];

export default function GitHubPushStates() {
  return (
    <div className="page page-draft lab-tp gp2">
      <h1>GitHub push · all states</h1>
      <p>Rendered by the real popover, so this always matches the Draft pages.</p>
      <div className="tp-grid">
        {STATES.map(([state, name, note]) => (
          <div className="cell" key={state}>
            <div className="tp-stage">
              <div className="tb-actions">
                <GitHubPush name="fot" state={state} freeze />
                <button className="btn btn-outline"><Upload />Export</button>
                <button className="btn btn-outline"><img className="av" src="/assets/avatar.png" alt="" />Share</button>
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
