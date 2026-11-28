// Theme switch. Pages are dark by default; add ?theme=light to get the light variant.
// Load in <head> before styles paint. Internal links keep the theme.
(() => {
  const light = new URLSearchParams(location.search).get('theme') === 'light';
  if (!light) { document.documentElement.dataset.theme = 'dark'; return; }
  addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a[href^="/"]').forEach(a => {
      const u = new URL(a.href); u.searchParams.set('theme', 'light'); a.href = u.pathname + u.search + u.hash;
    });
  });
})();
