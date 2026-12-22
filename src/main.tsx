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

// Offline app updates. Home Screen apps are often resumed rather than reloaded, so also check for a
// new version every time the app comes back to the front, and every 20 minutes while it's open.
// When one is found it installs and the page reloads itself (registerType: 'autoUpdate').
if (import.meta.env.PROD && !location.hash.startsWith('#gallery') && 'serviceWorker' in navigator && location.protocol !== 'file:') {
  import('virtual:pwa-register')
    .then(({ registerSW }) =>
      registerSW({
        immediate: true,
        onRegisteredSW(_url, reg) {
          if (!reg) return;
          const check = () => navigator.onLine && reg.update().catch(() => {});
          setInterval(check, 20 * 60 * 1000);
          document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && check());
        },
      }),
    )
    .catch(() => {});
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {location.hash.startsWith('#gallery') ? <Gallery /> : <App />}
  </StrictMode>,
);
