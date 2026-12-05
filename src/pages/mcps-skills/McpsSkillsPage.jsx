// Home with projects, with the MCPs & skills library open over it. Here the sidebar row and the prompt's + menu
// open this library instead of the full page; every other screen keeps the Plugins & skills page.
import { useCallback, useEffect, useRef, useState } from 'react';
import Library from '../../components/McpsSkills/Library.jsx';
import HomeProjectsPage from '../home-projects/HomeProjectsPage.jsx';
import '../../components/McpsSkills/sidebar.css';

const ATTRS = ['aria-label', 'title', 'placeholder'];
const reword = s => s.replace(/plugin/gi, 'MCP');

// The shared Home still says "plugin": reword it on this page only
function rewordIn(root) {
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  for (let n = root; n; n = walk.nextNode()) {
    if (n instanceof Element) {
      for (const a of ATTRS) {
        const v = n.getAttribute(a);
        if (v && reword(v) !== v) n.setAttribute(a, reword(v));
      }
    } else if (n.nodeValue && n.parentElement?.tagName !== 'TEXTAREA' && reword(n.nodeValue) !== n.nodeValue) {
      n.nodeValue = reword(n.nodeValue);
    }
  }
}

export default function McpsSkillsPage() {
  const [open, setOpen] = useState(true);
  const [tab, setTab] = useState('mcp');
  const home = useRef(null), opened = useRef(false);

  useEffect(() => {
    const el = home.current;
    rewordIn(el);
    const seen = new MutationObserver(list => list.forEach(m => (m.type === 'childList' ? m.addedNodes.forEach(rewordIn) : rewordIn(m.target))));
    seen.observe(el, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    return () => seen.disconnect();
  }, []);

  // Closing hands the cursor back to the sidebar row
  useEffect(() => {
    if (!open && opened.current) home.current.querySelector('.ext-trigger')?.focus({ preventScroll: true });
    opened.current = open;
  }, [open]);

  const close = useCallback(() => setOpen(false), []);
  const catchOpen = e => {
    const hit = e.target.closest('.ext-trigger, .am-foot, .am-opt.off:has(.am-connect)');
    if (!hit) return;
    e.preventDefault();
    e.stopPropagation();
    const menu = hit.closest('.am-sub');
    if (menu) setTab(menu.getAttribute('aria-label') === 'Skills' ? 'skill' : 'mcp');
    setOpen(true);
  };

  return (
    <>
      <div ref={home} className="mcn-home" inert={open} onClickCapture={catchOpen} onKeyDownCapture={e => { if (e.key === 'Enter' || e.key === ' ') catchOpen(e); }}>
        <HomeProjectsPage />
      </div>
      <Library open={open} tab={tab} setTab={setTab} onClose={close} />
    </>
  );
}
