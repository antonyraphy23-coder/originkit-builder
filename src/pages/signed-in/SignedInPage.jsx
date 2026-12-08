import { useEffect } from 'react';
import './signed-in.css';

// Signed in: what the browser shows once sign-in finishes, handing back to the desktop app. No card, no wordmark:
// a macOS-style app icon carries the brand, a tick badge says it worked, and the copy says where to go next.
export default function SignedInPage() {
  useEffect(() => { document.title = 'Signed in — OriginKit'; }, []);
  return (
    <main className="page page-signed-in sai">
      <div className="sai__col">
        <div className="sai__iconwrap">
          <div className="sai__icon" role="img" aria-label="OriginKit">
            <svg className="sai__logo" viewBox="14 22 310 286" width={60} height={56} aria-hidden="true">
              <defs>
                <linearGradient id="sai-metal" x1="169.259" y1="30.6142" x2="169.259" y2="297.442" gradientUnits="userSpaceOnUse">
                  <stop offset="0" stopColor="#FFAD2F" />
                  <stop offset="0.937833" stopColor="#FD3801" />
                </linearGradient>
                <filter id="sai-bevel" x="-10%" y="-10%" width="120%" height="120%">
                  <feGaussianBlur in="SourceAlpha" stdDeviation="3.5" result="b" />
                  <feOffset in="b" dy="6" result="down" />
                  <feComposite in="SourceAlpha" in2="down" operator="out" result="top" />
                  <feFlood floodColor="#FFE3B0" floodOpacity="0.7" />
                  <feComposite in2="top" operator="in" result="hl" />
                  <feOffset in="b" dy="-6" result="up" />
                  <feComposite in="SourceAlpha" in2="up" operator="out" result="bottom" />
                  <feFlood floodColor="#8A1E00" floodOpacity="0.45" />
                  <feComposite in2="bottom" operator="in" result="sh" />
                  <feMerge><feMergeNode in="SourceGraphic" /><feMergeNode in="hl" /><feMergeNode in="sh" /></feMerge>
                </filter>
              </defs>
              <path d="M187.31 30.6239C187.351 30.6175 187.392 30.6164 187.433 30.6207L187.466 30.6241C187.656 30.6443 187.81 30.7889 187.841 30.9778C187.865 31.1217 187.817 31.2644 187.711 31.3646C185.093 33.8411 178.627 42.392 177.321 44.2929C169.415 55.8003 163.137 68.0403 159.563 81.5171C158.405 85.884 157.768 90.7752 157.142 95.5489C156.597 99.7108 159.476 103.675 163.642 104.191C210.339 109.977 255.292 83.4879 278.034 43.2976C280.083 39.6761 281.574 35.8677 283.923 32.2861C284.064 32.0698 284.296 31.9297 284.553 31.9002C284.722 31.8808 284.895 31.9073 285.037 31.9996C287.314 33.4709 290.63 40.4901 291.966 43.05C294.739 48.6016 298.454 54.3996 300.891 60.0827C314.998 92.9825 321.81 127.078 311.721 162.163C301.318 198.335 280.105 231.15 250.712 254.844C243.524 260.639 236.96 265.93 228.946 270.554C224.529 273.874 218.437 276.849 213.46 279.367C193.07 289.685 169.746 296.866 146.775 297.357C135.907 297.59 124.643 297.452 113.951 295.551C111.782 295.075 109.628 294.45 107.468 293.951C90.9589 290.133 73.2359 281.881 60.3525 270.828C43.4975 256.403 31.3502 237.26 25.4775 215.866C13.9296 173.174 32.4606 127.319 59.9288 94.6806C85.312 64.5482 119.835 43.5221 158.255 34.7944C163.631 33.5627 169.069 32.6162 174.545 31.9591C178.808 31.4797 183.087 31.2915 187.31 30.6239ZM99.838 230.347C101.006 231.281 107.627 235.647 108.84 236.147C118.803 241.498 132.526 243.612 143.337 240.393C156.065 236.664 166.745 227.946 172.949 216.222C177.49 207.767 176.403 196.128 174.419 187.146L173.997 186.677L173.352 186.657L119.577 218.436C112.55 222.664 106.752 225.037 100.009 230.214L99.838 230.347ZM80.0263 233.863C81.8296 232.748 83.5963 230.829 84.9813 229.228L47.8177 196.116C42.9259 209.002 49.1399 231.389 63.1087 236.549C67.2981 238.137 71.9481 237.984 76.0239 236.124C77.4481 235.46 78.7474 234.487 80.0263 233.863Z" fill="url(#sai-metal)" filter="url(#sai-bevel)" />
            </svg>
          </div>
          <span className="sai__badge" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--bg-inset)" strokeWidth="3.25" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
        </div>

        <h1 className="sai__title">You’re signed in</h1>
        <p className="sai__lead">Go back to the OriginKit app and start building.</p>
      </div>

      <p className="sai__note">You can close this tab.</p>
    </main>
  );
}
