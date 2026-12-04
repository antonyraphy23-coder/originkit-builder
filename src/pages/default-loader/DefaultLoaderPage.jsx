// Default loader — the mark and the two-line tagline over the fire, shown while OriginKit loads.
// Route: /default-loader (?theme=light for light).
// ponytail: it stays on screen; in the app, startup decides when to leave it.
import FlameBackground from '../../components/FlameBackground/FlameBackground.jsx';
import './default-loader.css';

const LINES = ['If you can imagine it,', 'you can build it.'];
const FIRST = LINES[0].split(' ').length;

export default function DefaultLoaderPage() {
  return (
    <div className="page page-default-loader" role="status" aria-label="OriginKit is loading">
      <div className="dl-fire"><FlameBackground /></div>
      <img className="dl-mark" src="/assets/logo.svg" alt="" width={84} height={84} />
      <p className="dl-tagline">
        {LINES.map((line, l) => (
          <span key={line} className="dl-line">
            {line.split(' ').map((word, i) => (
              <span key={i}><span className="dl-word" style={{ '--i': l * FIRST + i }}>{word}</span>{' '}</span>
            ))}
          </span>
        ))}
      </p>
    </div>
  );
}
