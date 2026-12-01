const CACHE_NAME = 'lumiar-digital-v2';

const FILES = [
  './',
  './index.html',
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
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key =>
          key.startsWith('lumiar-digital-') &&
          key !== CACHE_NAME
        ).map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  if (FILES.some(file =>
    new URL(file, self.registration.scope).href
    === event.request.url
  )) {
    event.respondWith(
      fetch(event.request).catch(() =>
        caches.match(event.request)
          .then(response => response || Response.error())
      )
    );
  }
});
