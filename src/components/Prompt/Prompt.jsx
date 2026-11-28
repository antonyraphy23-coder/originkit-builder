// <Prompt /> — the home prompt box: textarea, attached chips, and the bar
// (Attach with + menu, Components, model button + picker, Voice, Send). Root: <div className="prompt" id="prompt">.
// The page provides placement (the .prompt-tray wrapper on the homes).
import { useState } from 'react';
import { ArrowUp, LayoutGrid, Mic } from 'lucide-react';
import AttachMenu, { AttachChips } from '../AttachMenu/AttachMenu.jsx';
import ModelPicker from '../ModelPicker/ModelPicker.jsx';
import './Prompt.css';

export default function Prompt() {
  const [attached, setAttached] = useState([]);   // { kind: 'file'|'github'|'figma'|'skill'|'plugin', label }
  return (
    <div className="prompt" id="prompt">
      <textarea id="prompt-input" aria-label="Describe what to build" placeholder="Ask OriginKit to build a landing page for…" />
      <AttachChips attached={attached} onRemove={i => setAttached(attached.filter((_, k) => k !== i))} />
      <div className="bar">
        <AttachMenu attached={attached} onAdd={a => setAttached(list => [...list, a])} />
        <button className="btn icon" aria-label="Components"><LayoutGrid /></button>
        <span className="spacer" />
        <ModelPicker />
        <button className="btn icon" aria-label="Voice"><Mic /></button>
        {/* ponytail: Send and Voice are visual only until the agent connection exists */}
        <button className="btn icon send" aria-label="Send"><ArrowUp /></button>
      </div>
    </div>
  );
}
