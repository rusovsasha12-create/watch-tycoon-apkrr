/* WATCH TYCOON service worker — cache refresh after Premium 150M update. */
const CACHE_NAME = 'watch-tycoon-premium-v8';
const APP_SHELL = [
  './',
  './index.html',
  './drip-shop.js',
  './premium-case-update.js',
  './assets/premium-case.webp',
  './assets/premium-watches/premium-01.webp',
  './assets/premium-watches/premium-02.webp',
  './assets/premium-watches/premium-03.webp',
  './assets/premium-watches/premium-04.webp',
  './assets/premium-watches/premium-05.webp',
  './assets/premium-watches/premium-06.webp',
  './assets/premium-watches/premium-07.webp',
  './assets/premium-watches/premium-08.webp',
  './assets/premium-watches/premium-09.webp',
  './assets/premium-watches/premium-10.webp',
  './assets/premium-watches/premium-11.webp',
  './assets/premium-watches/premium-12.webp',
  './assets/premium-watches/premium-13.webp',
  './assets/premium-watches/premium-14.webp',
  './assets/premium-watches/premium-15.webp',
  './assets/premium-watches/premium-16.webp',
  './assets/premium-watches/premium-17.webp',
  './assets/premium-watches/premium-18.webp',
  './assets/premium-watches/premium-19.webp',
  './assets/premium-watches/premium-20.webp',
  './manifest.webmanifest',
  './favicon.ico',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(APP_SHELL.map(path => cache.add(path).catch(() => null)));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('watch-tycoon-') && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          cache.put('./index.html', response.clone()).catch(() => {});
        }
        return response;
      } catch (error) {
        return (await caches.match('./index.html')) || Response.error();
      }
    })());
    return;
  }
  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    const response = await fetch(request);
    if (response && response.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response.clone()).catch(() => {});
    }
    return response;
  })());
});
