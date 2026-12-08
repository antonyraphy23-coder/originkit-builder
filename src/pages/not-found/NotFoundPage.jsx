// 404: a canvas of empty frames, one open in front, and the flame standing in for the zero. Shown full screen for any address the
// app doesn't know, and inside the draft preview as a site's 404 page (/draft?page=404): it sizes itself to whatever box it's in.
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './not-found.css';

const FLAME = 'M187.31 30.6239C187.351 30.6175 187.392 30.6164 187.433 30.6207L187.466 30.6241C187.656 30.6443 187.81 30.7889 187.841 30.9778C187.865 31.1217 187.817 31.2644 187.711 31.3646C185.093 33.8411 178.627 42.392 177.321 44.2929C169.415 55.8003 163.137 68.0403 159.563 81.5171C158.405 85.884 157.768 90.7752 157.142 95.5489C156.597 99.7108 159.476 103.675 163.642 104.191C210.339 109.977 255.292 83.4879 278.034 43.2976C280.083 39.6761 281.574 35.8677 283.923 32.2861C284.064 32.0698 284.296 31.9297 284.553 31.9002C284.722 31.8808 284.895 31.9073 285.037 31.9996C287.314 33.4709 290.63 40.4901 291.966 43.05C294.739 48.6016 298.454 54.3996 300.891 60.0827C314.998 92.9825 321.81 127.078 311.721 162.163C301.318 198.335 280.105 231.15 250.712 254.844C243.524 260.639 236.96 265.93 228.946 270.554C224.529 273.874 218.437 276.849 213.46 279.367C193.07 289.685 169.746 296.866 146.775 297.357C135.907 297.59 124.643 297.452 113.951 295.551C111.782 295.075 109.628 294.45 107.468 293.951C90.9589 290.133 73.2359 281.881 60.3525 270.828C43.4975 256.403 31.3502 237.26 25.4775 215.866C13.9296 173.174 32.4606 127.319 59.9288 94.6806C85.312 64.5482 119.835 43.5221 158.255 34.7944C163.631 33.5627 169.069 32.6162 174.545 31.9591C178.808 31.4797 183.087 31.2915 187.31 30.6239ZM99.838 230.347C101.006 231.281 107.627 235.647 108.84 236.147C118.803 241.498 132.526 243.612 143.337 240.393C156.065 236.664 166.745 227.946 172.949 216.222C177.49 207.767 176.403 196.128 174.419 187.146L173.997 186.677L173.352 186.657L119.577 218.436C112.55 222.664 106.752 225.037 100.009 230.214L99.838 230.347ZM80.0263 233.863C81.8296 232.748 83.5963 230.829 84.9813 229.228L47.8177 196.116C42.9259 209.002 49.1399 231.389 63.1087 236.549C67.2981 238.137 71.9481 237.984 76.0239 236.124C77.4481 235.46 78.7474 234.487 80.0263 233.863Z';   // the mark's outline, from public/assets/logo.svg (340 × 328)
const FOUR = 'M133 18H192V154H220V190H192V236H149V190H39V154ZM149 61V154H84Z';   // Inter's bold 4 as one outline: the font's overlapping strokes would show in the dashes

export default function NotFoundPage() {
  useEffect(() => { document.title = 'Page not found — OriginKit'; }, []);
  return <main className="page page-404"><NotFound /></main>;
}

export function NotFound({ onHome }) {   // onHome: in the preview, the button opens the site's Home page instead of leaving the editor
  return (
    <div className="nf">
      <div className="nf-frames" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
      <div className="nf-window">
        <div className="nf-bar" aria-hidden="true"><img src="/assets/logo.svg" alt="" /><i /><i /><i /><i /></div>
        <svg className="nf-num" viewBox="0 0 720 260" role="img" aria-label="404">
          <defs><linearGradient id="nf-fade" x1="0" y1="0" x2="0" y2="1"><stop offset=".3" stopColor="#fff" /><stop offset=".93" stopColor="#fff" stopOpacity="0" /></linearGradient>
            <mask id="nf-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="720" height="260"><rect width="720" height="260" fill="url(#nf-fade)" /></mask></defs>
          <g mask="url(#nf-mask)"><path d={FOUR} /><path className="flame" d={FLAME} transform="translate(221 -8) scale(.82)" /><path d={FOUR} transform="translate(460)" /></g>
        </svg>
        <h1>This page has gone out</h1>
        <p>The link may be wrong, or the page has moved. Head home to pick up where you left off.</p>
        <Link className="nf-home" to="/home-projects" onClick={onHome && (e => { e.preventDefault(); onHome(); })}>Back to Home</Link>
      </div>
    </div>
  );
}
