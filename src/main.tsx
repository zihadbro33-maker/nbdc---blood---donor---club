import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Inside the Capacitor Android APK, web assets are already bundled locally.
// Unregister any old Workbox service worker so APK updates never serve stale cached JS/CSS.
const isNativeCapacitor = Boolean(
  (window as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor?.isNativePlatform?.()
);

if ('serviceWorker' in navigator && isNativeCapacitor) {
  navigator.serviceWorker
    .getRegistrations()
    .then((registrations) => {
      for (const reg of registrations) {
        const scriptUrl = reg.active?.scriptURL || reg.installing?.scriptURL || reg.waiting?.scriptURL || '';
        if (!scriptUrl.includes('firebase-messaging-sw.js')) {
          reg.unregister().catch(() => {});
        }
      }
    })
    .catch(() => {});

  if ('caches' in window) {
    caches
      .keys()
      .then((keys) => {
        for (const key of keys) {
          if (key.includes('workbox') || key.includes('precache')) {
            caches.delete(key).catch(() => {});
          }
        }
      })
      .catch(() => {});
  }
}

createRoot(document.getElementById('root')!).render(<App />);
