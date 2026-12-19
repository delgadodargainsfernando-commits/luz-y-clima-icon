
const CACHE_NAME = 'luz-y-clima-v1';

self.addEventListener('install', function(event) {
  self.skipWaiting();
});

self.addEventListener('activate', function(event) {
  event.waitUntil(
    clients.claim()
  );
});
