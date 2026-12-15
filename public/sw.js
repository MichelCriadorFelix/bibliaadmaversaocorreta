// Service Worker Vercel Friendly - v15 (iOS No-Store Navigation & Definitive Audio Fix)
const CACHE_NAME = 'adma-bible-v15';

// Assets estáticos seguros para fallback offline
const PRECACHE_ASSETS = [
  '/icon.svg',
  '/icon-192.png',
  '/icon-512.png',
  '/manifest.json'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(
        PRECACHE_ASSETS.map(asset => cache.add(asset).catch(err => console.warn(`Failed to cache ${asset}:`, err)))
      );
    })
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keyList) => {
      return Promise.all(keyList.map((key) => {
        if (key !== CACHE_NAME) {
          return caches.delete(key);
        }
      }));
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // 1. APIs dinâmicas nunca passam pelo cache do SW
  if (url.pathname.startsWith('/api/') || url.hostname.includes('googleapis')) {
    return;
  }

  // 2. Fontes e Scripts Externos (Stale-While-Revalidate)
  if (url.hostname.includes('fonts') || url.hostname.includes('cdn.tailwindcss') || url.hostname.includes('esm.sh')) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cachedResponse = await cache.match(event.request);
        const fetchPromise = fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.ok) {
            cache.put(event.request, networkResponse.clone());
          }
          return networkResponse;
        }).catch(() => cachedResponse);

        return cachedResponse || fetchPromise;
      })
    );
    return;
  }

  // 3. Navegação (HTML) e Assets locais: ignora HTTP disk cache do iOS para sempre puxar versão nova
  if (event.request.mode === 'navigate' || url.origin === self.location.origin) {
    const isHtmlNavigation = event.request.mode === 'navigate' || url.pathname === '/' || url.pathname.endsWith('.html');
    const networkRequest = isHtmlNavigation
      ? new Request(event.request.url, { cache: 'no-store', credentials: 'same-origin' })
      : event.request;

    event.respondWith(
      fetch(networkRequest)
        .then(response => {
          if (response && response.status === 200 && response.type === 'basic' && !isHtmlNavigation) {
            const responseToCache = response.clone();
            caches.open(CACHE_NAME).then(cache => {
              cache.put(event.request, responseToCache);
            });
          }
          return response;
        })
        .catch(() => {
          return caches.match(event.request, { ignoreSearch: true }).then(response => {
            if (response) return response;
            if (event.request.mode === 'navigate') return caches.match('/index.html');
            return null;
          });
        })
    );
    return;
  }
});
