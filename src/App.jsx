import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import SplashPage from './pages/splash/SplashPage.jsx';
import LoginPage from './pages/login/LoginPage.jsx';
import LoginSplitPage from './pages/login-split/LoginSplitPage.jsx';
import LoginOpeningPage from './pages/login-opening/LoginOpeningPage.jsx';
import DefaultLoaderPage from './pages/default-loader/DefaultLoaderPage.jsx';
import HomePage from './pages/home/HomePage.jsx';
import HomeProjectsPage from './pages/home-projects/HomeProjectsPage.jsx';
import DraftNewPage from './pages/draft-new/DraftNewPage.jsx';
import DraftPage from './pages/draft/DraftPage.jsx';
import McpsSkillsPage from './pages/mcps-skills/McpsSkillsPage.jsx';
import SettingsPage from './pages/settings/SettingsPage.jsx';
import DraftCanvasPage from './pages/draft-canvas/DraftCanvasPage.jsx';
import SignedInPage from './pages/signed-in/SignedInPage.jsx';
import NotFoundPage from './pages/not-found/NotFoundPage.jsx';
import DraftAnalyticsPage from './pages/draft-analytics/DraftAnalyticsPage.jsx';
import DraftDataPage from './pages/draft-data/DraftDataPage.jsx';

const StatesPage = lazy(() => import('./pages/states/StatesPage.jsx'));   // developer handoff boards, loaded on demand

// Design experiments: every src/pages/lab/<name>/index.jsx becomes /lab/<name> automatically.
// Labs are explorations shown on the Playground canvas, not screens to build.
const LABS = Object.entries(import.meta.glob('./pages/lab/*/index.jsx', { eager: true, import: 'default' }))
  .map(([file, Page]) => [file.split('/').at(-2), Page]);

// One route per screen. Each page lives in its own folder under src/pages/.
export default function App() {
  return (
    <Routes>
      <Route path="/splash" element={<SplashPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/login-split" element={<LoginSplitPage />} />
      <Route path="/login-opening" element={<LoginOpeningPage />} />
      <Route path="/signed-in" element={<SignedInPage />} />
      <Route path="/default-loader" element={<DefaultLoaderPage />} />
      <Route path="/" element={<HomePage />} />
      <Route path="/home-projects" element={<HomeProjectsPage />} />
      <Route path="/draft/new" element={<DraftNewPage />} />
      <Route path="/draft" element={<DraftPage />} />
      <Route path="/draft/analytics" element={<DraftAnalyticsPage />} />
      <Route path="/draft/data" element={<DraftDataPage />} />
      <Route path="/draft/canvas" element={<DraftCanvasPage />} />
      <Route path="/mcps-skills" element={<McpsSkillsPage />} />
      <Route path="/settings/:section?" element={<SettingsPage />} />
      <Route path="/states/:board?" element={<Suspense fallback={null}><StatesPage /></Suspense>} />
      {LABS.map(([name, Page]) => <Route key={name} path={`/lab/${name}`} element={<Page />} />)}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
