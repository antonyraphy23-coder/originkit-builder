// What the blank draft's canvas shows instead of the illustration — review options (?blank=a|b|c):
//   a · Starters   — "Start from" + four layout tiles; a tile writes a starter prompt into the chat
//   b · Drop zone  — a big dashed area: drop / upload / paste a screenshot or design to start from
//   c · Prompts    — type only: "What are we making?" + example prompts that fill the chat
// ponytail: the chat isn't wired to an agent yet, so picks only fill the composer; files are held for this session.
import { useRef, useState } from 'react';
import { ImagePlus, Upload, ClipboardPaste, ArrowUpRight, Sparkles } from 'lucide-react';

// put text into the chat composer (it's uncontrolled) and focus it
function ask(text) {
  const t = document.querySelector('.chat textarea'); if (!t) return;
  Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set.call(t, text);
  t.dispatchEvent(new Event('input', { bubbles: true })); t.focus(); t.setSelectionRange(text.length, text.length);
}

// tiny layout sketches: [kind, x, y, w, h] in % · h heading · t text · b button · m media
const SKETCH = {
  landing: [['h', 18, 22, 64, 9], ['t', 28, 36, 44, 5], ['b', 40, 47, 20, 8], ['m', 10, 64, 80, 26]],
  portfolio: [['h', 10, 12, 40, 7], ['m', 10, 26, 38, 30], ['m', 52, 26, 38, 30], ['m', 10, 60, 38, 30], ['m', 52, 60, 38, 30]],
  blog: [['h', 10, 12, 50, 8], ['m', 10, 26, 80, 30], ['t', 10, 62, 74, 5], ['t', 10, 71, 66, 5], ['t', 10, 80, 54, 5]],
  links: [['m', 42, 10, 16, 16], ['t', 32, 31, 36, 5], ['b', 22, 44, 56, 9], ['b', 22, 57, 56, 9], ['b', 22, 70, 56, 9]],
};
const STARTERS = [
  ['landing', 'Landing page', 'A landing page for a product: a bold hero with one call to action, three features and a sign-up'],
  ['portfolio', 'Portfolio', 'A portfolio for a photographer: a project grid, an about section and a contact form'],
  ['blog', 'Blog', 'A blog with a featured post on top, then a list of recent posts with dates and tags'],
  ['links', 'Link in bio', 'A link-in-bio page: avatar, short bio and five stacked link buttons'],
];
const Sketch = ({ k }) => <span className="bs-sketch" aria-hidden="true">{SKETCH[k].map(([c, x, y, w, h], i) => <i key={i} className={c} style={{ left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` }} />)}</span>;

function Starters() {
  return (
    <div className="bs bs-a">
      <b>Start from a layout</b>
      <span>Pick one to fill the chat, then make it yours.</span>
      <ul className="bs-tiles">{STARTERS.map(([k, label, prompt]) => (
        <li key={k}><button onClick={() => ask(prompt)}><Sketch k={k} /><em>{label}</em></button></li>
      ))}</ul>
      <p className="bs-or">Or paste an image to use as a reference · <kbd>⌘V</kbd></p>
    </div>
  );
}

function DropZone() {
  const [over, setOver] = useState(false), [file, setFile] = useState(null), input = useRef(null);
  const take = f => { if (f && f.type.startsWith('image/')) { setFile({ name: f.name, src: URL.createObjectURL(f) }); ask(`Build this page from the reference I added (${f.name}).`); } };
  return (
    <div className={`bs bs-b${over ? ' over' : ''}${file ? ' has' : ''}`}
      onDragOver={e => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)}
      onDrop={e => { e.preventDefault(); setOver(false); take(e.dataTransfer.files?.[0]); }}>
      {file ? (
        <>
          <span className="bs-ref" style={{ backgroundImage: `url("${file.src}")` }} />
          <b>{file.name}</b><span>Added as a reference. Tell Claude what to keep or change.</span>
          <button className="bs-btn" onClick={() => setFile(null)}>Use a different image</button>
        </>
      ) : (
        <>
          <span className="bs-icon"><ImagePlus /></span>
          <b>Drop a screenshot or design to start from</b>
          <span>A site you like, a sketch, a Figma export. Or just describe it in chat.</span>
          <div className="bs-acts">
            <button className="bs-btn primary" onClick={() => input.current?.click()}><Upload />Upload</button>
            <button className="bs-btn" onClick={async () => { try { const items = await navigator.clipboard.read(); for (const it of items) { const ty = it.types.find(x => x.startsWith('image/')); if (ty) return take(new File([await it.getType(ty)], 'pasted-image.png', { type: ty })); } } catch {} }}><ClipboardPaste />Paste <kbd>⌘V</kbd></button>
          </div>
        </>
      )}
      <input ref={input} type="file" accept="image/*" hidden onChange={e => { take(e.target.files?.[0]); e.target.value = ''; }} />
    </div>
  );
}

const PROMPTS = ['A portfolio for a photographer', 'A landing page for a sleep app', 'A menu for a small bakery', 'A launch waitlist with an email sign-up', 'A wedding page with RSVP'];
function Prompts() {
  return (
    <div className="bs bs-c">
      <b className="bs-big">What are we making?</b>
      <span>Describe it in the chat, or start with one of these.</span>
      <ul className="bs-chips">{PROMPTS.map(p => <li key={p}><button onClick={() => ask(p)}><Sparkles />{p}<ArrowUpRight className="go" /></button></li>)}</ul>
      <p className="bs-or">Have a reference? Paste an image · <kbd>⌘V</kbd></p>
    </div>
  );
}

export default function BlankStart({ variant }) {
  return variant === 'a' ? <Starters /> : variant === 'b' ? <DropZone /> : variant === 'c' ? <Prompts /> : null;
}
