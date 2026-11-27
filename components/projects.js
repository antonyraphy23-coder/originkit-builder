// Recent projects — one shared list for pages that can't see the projects sheet (drafts, editor).
// A new user is marked with ?new in the address (set by links on the new-user home).
window.RECENT_PROJECTS = [
  { name: 'This footer section', thumb: 'https://cdn.originkit.dev/components/vector-wordmark-poster.jpg', edited: '20h ago', status: 'Published' },
  { name: 'Single Glass Keyboard', thumb: 'https://cdn.originkit.dev/components/single-glass-keyboard-gallery-poster.jpg', edited: '20h ago', status: 'Published' },
  { name: 'mm', thumb: '', edited: '20h ago', status: 'Draft' },
  { name: 'Glimmer Vale', thumb: 'https://cdn.originkit.dev/components/glimmer-vale-poster.jpg', edited: '20h ago', status: 'Draft' },
  { name: 'Crumb & Co', thumb: 'https://cdn.originkit.dev/components/plush-tile-poster.jpg', edited: '21h ago', status: 'Published' },
  { name: 'Analyse this website', thumb: 'https://cdn.originkit.dev/components/corolla-gleam-poster.jpg', edited: '2d ago', status: 'Draft' },
  { name: 'Foil Balloons', thumb: 'https://cdn.originkit.dev/components/cloud-sky-poster.jpg', edited: '2d ago', status: 'Draft' },
  { name: 'Liquid Glass Carousel', thumb: 'https://cdn.originkit.dev/components/velour-bolster-poster.jpg', edited: '3d ago', status: 'Published' },
  { name: 'Hero section', thumb: 'https://cdn.originkit.dev/components/tornado-gallery-poster.jpg', edited: '4d ago', status: 'Draft' },
];
window.IS_NEW_USER = new URLSearchParams(location.search).has('new');
// Published projects live at <slug>.originkit.site
window.projectSite = p => p.status === 'Published' ? p.name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.originkit.site' : '';
// The editor shows the project named in ?p= (Open here from the project switcher)
window.PROJECT_PARAM = new URLSearchParams(location.search).get('p');
// On the editor: name the current tab, preview and title after ?p=
if (window.PROJECT_PARAM) addEventListener('DOMContentLoaded', () => {
  const p = window.RECENT_PROJECTS.find(x => x.name === window.PROJECT_PARAM); if (!p) return;
  const tab = document.querySelector('.tabbar .tab[data-current]'); if (!tab) return;
  (tab.querySelector('.tab-label') || tab).textContent = p.name;
  tab.dataset.edited = `Edited ${p.edited}`; tab.dataset.thumb = p.thumb ? `url("${p.thumb}")` : '';
  document.title = `${p.name} — OriginKit`;
  const prev = document.querySelector('.preview'); if (prev && !prev.classList.contains('blank')) prev.style.backgroundImage = p.thumb ? `url("${p.thumb}")` : 'none';
});
