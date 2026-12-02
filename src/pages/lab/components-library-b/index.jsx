// Components library review (/lab/components-library-b): the Draft editor with the shared window opened on load.
import { useEffect } from 'react';
import { emit } from '../../../lib/bus.js';
import DraftPage from '../../draft/DraftPage.jsx';
export default function ComponentsLibraryB() {
  useEffect(() => { setTimeout(() => emit('components:open'), 0); }, []);
  return <DraftPage />;
}
