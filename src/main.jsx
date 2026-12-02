import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import './styles/tailwind.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/theme-dark.css';
import './styles/palette-framer.css';
import './styles/palette-inflight.css';
import './styles/palette-pages.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
