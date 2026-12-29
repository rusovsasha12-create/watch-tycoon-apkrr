/* WATCH TYCOON service worker — refresh for framed PNG watch photos and Galaxy case art. */
const CACHE_NAME = 'watch-tycoon-img-v18';
const APP_SHELL = [
  './',
  './index.html',
  './drip-shop.js',
  './premium-case-update.js',
  './galaxy-case-update.js',
  './galaxy-assets/watches/galaxy-watch-01.webp',
  './galaxy-assets/watches/galaxy-watch-02.webp',
  './galaxy-assets/watches/galaxy-watch-03.webp',
  './galaxy-assets/watches/galaxy-watch-04.webp',
  './galaxy-assets/watches/galaxy-watch-05.webp',
  './galaxy-assets/watches/galaxy-watch-06.webp',
  './galaxy-assets/watches/galaxy-watch-07.webp',
  './galaxy-assets/watches/galaxy-watch-08.webp',
  './galaxy-assets/watches/galaxy-watch-09.webp',
  './galaxy-assets/watches/galaxy-watch-10.webp',
  './galaxy-assets/watches/galaxy-watch-11.webp',
  './galaxy-assets/watches/galaxy-watch-12.webp',
  './galaxy-assets/watches/galaxy-watch-13.webp',
  './galaxy-assets/watches/galaxy-watch-14.webp',
  './galaxy-assets/watches/galaxy-watch-15.webp',
  './galaxy-assets/watches/galaxy-watch-16.webp',
  './galaxy-assets/watches/galaxy-watch-17.webp',
  './galaxy-assets/watches/galaxy-watch-18.webp',
  './galaxy-assets/watches/galaxy-watch-19.webp',
  './galaxy-assets/watches/galaxy-watch-20.webp',
  './galaxy-assets/galaxy-case.webp',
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
