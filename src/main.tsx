import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App.tsx';
import './index.css';

const googleFontsLink = document.getElementById('mm-google-fonts');
if (googleFontsLink instanceof HTMLLinkElement && googleFontsLink.media !== 'all') {
  if (googleFontsLink.sheet) {
    googleFontsLink.media = 'all';
  } else {
    googleFontsLink.addEventListener(
      'load',
      () => {
        googleFontsLink.media = 'all';
      },
      { once: true },
    );
  }
}

const isAdminPath =
  typeof window !== 'undefined' &&
  /^\/admin(\/|$|\.html$)/i.test(window.location.pathname);

if (typeof window !== 'undefined' && 'serviceWorker' in navigator && !isAdminPath) {
  const updateSW = registerSW({
    immediate: true,
    onNeedRefresh() {
      // Apply newly deployed public-site bundles immediately so visitors do not
      // keep seeing a previous cached version after refreshing the page.
      void updateSW(true);
    },
    onRegisteredSW(_swUrl, registration) {
      if (!registration) return;
      const checkForUpdate = () => {
        if (navigator.onLine) {
          void registration.update().catch(() => {
            // Ignore transient network errors while checking for updates.
          });
        }
      };
      // Check for newly deployed versions periodically and when returning to the app.
      window.setInterval(checkForUpdate, 60 * 60 * 1000);
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
          checkForUpdate();
        }
      });
    },
  });
}

createRoot(document.getElementById('root')!).render(<App />);
