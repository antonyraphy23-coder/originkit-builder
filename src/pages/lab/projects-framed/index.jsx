// Lab · Projects home with framed project cards (outer frame + bordered preview well, name and time on one row).
// Route: /lab/projects-framed. Same page as /home-projects; only the card look changes (framed.css).
import HomeProjectsPage from '../../home-projects/HomeProjectsPage.jsx';
import './framed.css';
import '../_shared/card-footer-link.css';

export default function ProjectsFramedLab() {
  return <div className="lab-framed cf-link"><HomeProjectsPage /></div>;
}
