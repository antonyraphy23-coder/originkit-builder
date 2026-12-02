// Agent status as a small pixel glyph (after Hoplite's tab indicator): a grid of rounded cells, some lit.
//   working · cells light in turn · neutral      attention · needs your approval · amber
//   done · finished, not seen yet · green ✓      failed · error · red ×
// <PixelStatus status="working" /> — renders nothing for a missing / unknown status.
// Review options: ?pix=3 (bold 3×3) · 5 (fine 5×5) · eq (4×4, no grid, equalizer) — default 4×4.
//                 ?mark=dot | icon | pill swaps the pixel glyph for other styles. ponytail: pick one, delete the rest.
import { LoaderCircle, Hand, Check, X } from 'lucide-react';
import './PixelStatus.css';

const q = new URLSearchParams(location.search);
const MARK = q.get('mark'), PIX = q.get('pix') || '4';
// each set: n × n grid, glyph rows top → bottom ('1' = lit), the working path ([col, row] in order), grid = faint unlit cells
const SETS = {
  4: { n: 4, size: 10, grid: true, glyphs: { attention: ['0110', '1001', '1001', '0111'], done: ['0001', '1010', '0100', '0000'], failed: ['1001', '0110', '0110', '1001'] },
    path: [[1, 0], [2, 0], [3, 1], [3, 2], [2, 3], [1, 3], [0, 2], [0, 1]] },
  3: { n: 3, size: 10, grid: true, glyphs: { attention: ['111', '101', '111'], done: ['001', '101', '010'], failed: ['101', '010', '101'] },
    path: [[0, 0], [1, 0], [2, 0], [2, 1], [2, 2], [1, 2], [0, 2], [0, 1]] },
  5: { n: 5, size: 11, grid: true, glyphs: { attention: ['00100', '00100', '00100', '00000', '00100'], done: ['00000', '00001', '10010', '01100', '00000'], failed: ['10001', '01010', '00100', '01010', '10001'] },
    path: [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [4, 1], [4, 2], [4, 3], [4, 4], [3, 4], [2, 4], [1, 4], [0, 4], [0, 3], [0, 2], [0, 1]] },
  eq: { n: 4, size: 10, grid: false, eq: true, glyphs: { attention: ['0110', '0110', '0000', '0110'], done: ['0001', '1010', '0100', '0000'], failed: ['1001', '0110', '0110', '1001'] } },
};
const ICONS = { working: LoaderCircle, attention: Hand, done: Check, failed: X };
const PILL = { attention: 'Approve', done: 'Done', failed: 'Error' };
export const STATUS_TEXT = { working: 'Agent working', attention: 'Needs your approval', done: 'Done', failed: 'Something went wrong' };

export default function PixelStatus({ status, mark = MARK, pix = PIX }) {
  if (!STATUS_TEXT[status]) return null;
  if (mark === 'dot') return <span className={`st-mark st-dot px-${status}`} role="img" aria-label={STATUS_TEXT[status]}><i /></span>;
  if (mark === 'icon') { const Icon = ICONS[status]; return <span className={`st-mark st-icon px-${status}`} role="img" aria-label={STATUS_TEXT[status]}><Icon aria-hidden="true" /></span>; }
  if (mark === 'pill') return status === 'working'
    ? <span className="st-mark st-bar px-working" role="img" aria-label={STATUS_TEXT[status]}><i /></span>
    : <span className={`st-mark st-pill px-${status}`} role="img" aria-label={STATUS_TEXT[status]}>{PILL[status]}</span>;

  const set = SETS[pix] || SETS[4], { n } = set, span = n * 4 - 1, cells = [];
  const tick = Math.round(880 / (set.path?.length || 8));
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    let lit, style;
    if (status === 'working' && set.eq) { lit = true; style = { animationDelay: `${x * 140 + (n - 1 - y) * 70 - 1200}ms` }; }   // columns rise and fall
    else if (status === 'working') { const i = set.path.findIndex(([cx, cy]) => cx === x && cy === y); lit = i >= 0; if (lit) style = { animationDelay: `${i * tick - 880}ms` }; }
    else lit = set.glyphs[status][y][x] === '1';
    if (!lit && !set.grid) continue;
    cells.push(<rect key={`${x}${y}`} x={x * 4} y={y * 4} width="3" height="3" rx={n === 3 ? 1 : 1.125} className={lit ? 'lit' : undefined} style={style} />);
  }
  return (
    <span className={`px-status px-${status} px-set-${pix}`} role="img" aria-label={STATUS_TEXT[status]}>
      <svg viewBox={`0 0 ${span} ${span}`} width={set.size} height={set.size} aria-hidden="true">{cells}</svg>
    </span>
  );
}
