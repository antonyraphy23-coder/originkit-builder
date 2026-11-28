// /settings — the Settings window (Usage) open over Home; /settings/account opens it on Account.
// The window itself is the shared <SettingsHost /> (components/Settings); this page only opens it on load.
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import HomeProjectsPage from '../home-projects/HomeProjectsPage.jsx';
import { emit } from '../../lib/bus.js';

export default function SettingsPage() {
  const { section = 'usage' } = useParams();
  useEffect(() => { emit('settings:open', section); }, [section]);   // SettingsHost (inside Home) is already listening
  return <HomeProjectsPage />;
}
