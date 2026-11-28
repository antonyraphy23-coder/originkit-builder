// Lab · Framed project cards, four per row (same card as /lab/projects-framed, denser grid).
// Route: /lab/projects-framed-4.
import HomeProjectsPage from '../../home-projects/HomeProjectsPage.jsx';
import '../projects-framed/framed.css';
import './framed-4.css';
import '../_shared/card-footer-link.css';

export default function ProjectsFramed4Lab() {
  return <div className="lab-framed lab-framed-4 cf-link"><HomeProjectsPage /></div>;
}
