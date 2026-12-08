// Log in with opening — the tagline plays in tracked capitals, the logo lands, glides to the top,
// then the welcome and the Log in button surface near the bottom (about 11s in all).
// Route: /login-opening (?theme=light for light). Reduced motion: straight to the finished screen.
import { Link } from 'react-router-dom';
import FlameBackground from '../../components/FlameBackground/FlameBackground.jsx';
import { withTheme } from '../../lib/theme.js';
import './login-opening.css';

export default function LoginOpeningPage() {
  return (
    <main className="page page-login-opening">
      <div className="lo-fire"><FlameBackground /></div>
      <p className="lo-tagline">
        <span className="lo-line-1"><span className="lo-quiet">If you can</span> imagine it,</span>{' '}
        <span className="lo-line-2"><span className="lo-quiet">you can</span> build it.</span>
      </p>
      <div className="lo-brand">
        <img src="/assets/logo.svg" alt="" width={48} height={48} />
        <span className="lo-word">OriginKit</span>
      </div>
      <div className="lo-foot">
        <div className="lo-about">
          <h1>Welcome to OriginKit</h1>
          <p>Log in, describe your idea and start creating.</p>
        </div>
        <Link className="lo-btn" to={withTheme('/login-split')}>Log in</Link>
      </div>
    </main>
  );
}
