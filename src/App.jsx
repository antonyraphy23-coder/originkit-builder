import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/login/LoginPage.jsx';
import LoginSplitPage from './pages/login-split/LoginSplitPage.jsx';
import HomePage from './pages/home/HomePage.jsx';
import HomeProjectsPage from './pages/home-projects/HomeProjectsPage.jsx';
import DraftNewPage from './pages/draft-new/DraftNewPage.jsx';
import DraftPage from './pages/draft/DraftPage.jsx';

// One route per screen. Each page lives in its own folder under src/pages/.
export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/login-split" element={<LoginSplitPage />} />
      <Route path="/" element={<HomePage />} />
      <Route path="/home-projects" element={<HomeProjectsPage />} />
      <Route path="/draft/new" element={<DraftNewPage />} />
      <Route path="/draft" element={<DraftPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
