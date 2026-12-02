// Dark is the default; ?theme=light gives the light theme, ?theme=framer / ?theme=inflight the dark theme in that app's colours
// (set on <html data-theme / data-palette> in index.html before paint).
// The active theme: an explicit ?theme= in the address, else the one saved from Settings → Appearance.
export const theme = () => new URLSearchParams(location.search).get('theme') || (() => { try { return localStorage.getItem('ok-theme'); } catch { return null; } })();
export const isLight = () => theme() === 'light';

// Internal links keep the current theme variant: withTheme('/draft/new?t=Landing')
export function withTheme(path) {
  const t = new URLSearchParams(location.search).get('theme');   // only carry a theme that came from the address; a saved one applies by itself
  if (!['light', 'framer', 'inflight'].includes(t)) return path;
  const u = new URL(path, location.origin); u.searchParams.set('theme', t);
  return u.pathname + u.search + u.hash;
}
