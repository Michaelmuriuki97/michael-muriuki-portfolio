/// <reference lib="webworker" />
import { CacheableResponsePlugin } from 'workbox-cacheable-response';
import { clientsClaim } from 'workbox-core';
import { ExpirationPlugin } from 'workbox-expiration';
import { cleanupOutdatedCaches, matchPrecache, precacheAndRoute } from 'workbox-precaching';
import { registerRoute } from 'workbox-routing';
import { CacheFirst, NetworkFirst, NetworkOnly, StaleWhileRevalidate } from 'workbox-strategies';

declare const self: ServiceWorkerGlobalScope & {
  __WB_MANIFEST: Array<{ url: string; revision: string | null }>;
};

const OFFLINE_URL = '/offline.html';

// Never cache private admin routes, admin JS chunk, drafts, API routes, or Firebase/Google Auth endpoints.
const NEVER_CACHE_HOSTS = new Set([
  'firestore.googleapis.com',
  'identitytoolkit.googleapis.com',
  'securetoken.googleapis.com',
  'firebaseinstallations.googleapis.com',
  'www.googleapis.com',
  'apis.google.com',
  'accounts.google.com',
]);

function isSensitiveRequest(url: URL): boolean {
  if (NEVER_CACHE_HOSTS.has(url.hostname)) return true;
  if (url.origin !== self.location.origin) return false;
  const pathname = url.pathname;
  return (
    pathname === '/admin' ||
    pathname.startsWith('/admin/') ||
    pathname === '/admin.html' ||
    pathname.startsWith('/api/') ||
    /\/UpdatesAdminPage-/.test(pathname)
  );
}

// Allow the client app to trigger immediate activation of a newly deployed worker.
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    void self.skipWaiting();
  }
});

// Clean up outdated precaches from earlier deployments and claim open tabs once activated.
cleanupOutdatedCaches();
clientsClaim();

// Precache app shell, compiled JS/CSS bundles (excluding admin/404), icons, manifest, and offline fallback.
precacheAndRoute(self.__WB_MANIFEST);

// 1. Strict NetworkOnly rule for private admin views, API routes, and live Firebase/Auth requests.
registerRoute(({ url }) => isSensitiveRequest(url), new NetworkOnly());

// 2. HTML page navigations: always try the network first so deployments appear immediately,
//    falling back to a cached copy of the page or the branded offline fallback.
registerRoute(
  ({ request, url }) => request.mode === 'navigate' && !isSensitiveRequest(url),
  async ({ event, request }) => {
    const strategy = new NetworkFirst({
      cacheName: 'mm-pages-v1',
      networkTimeoutSeconds: 4,
      plugins: [
        new CacheableResponsePlugin({ statuses: [200] }),
        new ExpirationPlugin({ maxEntries: 16, maxAgeSeconds: 60 * 60 * 24 * 7 }),
      ],
    });

    try {
      const response = await strategy.handle({ event, request });
      if (response) return response;
    } catch {
      // Network and runtime cache both unavailable — fall through to offline fallback.
    }

    const offlinePage = await matchPrecache(OFFLINE_URL);
    if (offlinePage) return offlinePage;

    const cachedRoot = await matchPrecache('/index.html');
    if (cachedRoot) return cachedRoot;

    return new Response(
      '<!doctype html><meta charset="utf-8"><title>Offline</title><body style="font-family:system-ui;background:#000;color:#fff;padding:24px"><h1>You are offline</h1><p>Please reconnect and try again.</p></body>',
      { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
    );
  },
);

// 3. Portfolio images (same-origin public photos/assets): serve fast and refresh in background.
registerRoute(
  ({ request, url }) =>
    request.destination === 'image' &&
    url.origin === self.location.origin &&
    !isSensitiveRequest(url),
  new StaleWhileRevalidate({
    cacheName: 'mm-images-v1',
    plugins: [
      new CacheableResponsePlugin({ statuses: [200] }),
      new ExpirationPlugin({ maxEntries: 64, maxAgeSeconds: 60 * 60 * 24 * 30 }),
    ],
  }),
);

// 4. Google Fonts stylesheets & font files.
registerRoute(
  ({ url }) => url.origin === 'https://fonts.googleapis.com',
  new StaleWhileRevalidate({
    cacheName: 'mm-google-fonts-styles-v1',
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({ maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 }),
    ],
  }),
);

registerRoute(
  ({ url }) => url.origin === 'https://fonts.gstatic.com',
  new CacheFirst({
    cacheName: 'mm-google-fonts-files-v1',
    plugins: [
      new CacheableResponsePlugin({ statuses: [0, 200] }),
      new ExpirationPlugin({ maxEntries: 24, maxAgeSeconds: 60 * 60 * 24 * 365 }),
    ],
  }),
);
