const CACHE_NAME = 'lumiar-digital-v1';

const FILES = [
  './icon-192.png',
  './icon-512.png',
  './manifest.json',
  './privacidade.html',
  './termos.html'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(FILES))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  if (!FILES.some(file =>
    new URL(file, self.registration.scope).href
    === event.request.url
  )) return;

  event.respondWith(
    fetch(event.request).catch(() =>
      caches.match(event.request)
    )
  );
});
