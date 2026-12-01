self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => {
  e.waitUntil(self.registration.unregister()
    .then(() => caches.keys())
    .then(ks => Promise.all(ks.map(k => caches.delete(k)))));
});
