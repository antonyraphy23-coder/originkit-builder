// Lab · Framed cards where a published project shows its site link instead of a badge; drafts keep the Draft badge.
// Route: /lab/projects-framed-link. Same card frame as /lab/projects-framed.
import HomeProjectsPage from '../../home-projects/HomeProjectsPage.jsx';
import '../projects-framed/framed.css';
import '../_shared/card-footer-link.css';

export default function ProjectsFramedLinkLab() {
  return <div className="lab-framed cf-link"><HomeProjectsPage /></div>;
}
