// Panel motion helpers. Timing lives in tokens.css (--dur-panel, --ease-panel).
import { useEffect, useRef, useState } from 'react';

export const PANEL_MS = 320;   // keep in step with --dur-panel

// true for one panel transition after `open` changes (not on first render): lets CSS clip a panel only while it moves
export function useMoving(open, ms = PANEL_MS) {
  const [moving, setMoving] = useState(false);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    setMoving(true);
    const t = setTimeout(() => setMoving(false), ms);
    return () => clearTimeout(t);
  }, [open, ms]);
  return moving;
}
