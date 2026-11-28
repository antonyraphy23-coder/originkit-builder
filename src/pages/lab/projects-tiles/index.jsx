// Lab · Projects home with solid project tiles (preview well + footer, 4 per row).
// Route: /lab/projects-tiles. Same page as /home-projects; only the card look changes (tiles.css).
import HomeProjectsPage from '../../home-projects/HomeProjectsPage.jsx';
import './tiles.css';
import '../_shared/card-footer-link.css';

export default function ProjectsTilesLab() {
  return <div className="lab-tiles cf-link"><HomeProjectsPage /></div>;
}
