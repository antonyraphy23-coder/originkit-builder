// Theme switch. Pages are light by default; add ?theme=dark to get the dark variant.
// Load in <head> before styles paint. Internal links keep the theme.
(() => {
  const dark = new URLSearchParams(location.search).get('theme') === 'dark';
  if (!dark) return;
  document.documentElement.dataset.theme = 'dark';
  addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a[href^="/"]').forEach(a => {
      const u = new URL(a.href); u.searchParams.set('theme', 'dark'); a.href = u.pathname + u.search + u.hash;
    });
  });
})();
