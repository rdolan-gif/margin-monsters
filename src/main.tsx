import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/permanent-marker';
import '@fontsource/patrick-hand';
import '@fontsource/lilita-one';
import '@fontsource/nunito/700.css';
import '@fontsource/nunito/900.css';
import './index.css';
import App from './App';
import { Gallery } from './Gallery';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {location.hash.startsWith('#gallery') ? <Gallery /> : <App />}
  </StrictMode>,
);
