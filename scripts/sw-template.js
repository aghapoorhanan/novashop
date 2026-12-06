const prefix = 'novashop-' + self.registration.scope + '-'
const cacheName = prefix + 'BUILD_VERSION'
const files = PRECACHE_ENTRIES

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(files)).then(() => self.skipWaiting()))
})
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key)))).then(() => self.clients.claim()))
})
self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(() => caches.open(cacheName).then(cache => cache.match('./index.html'))))
    return
  }
  event.respondWith(caches.open(cacheName).then(async cache => (await cache.match(request, { ignoreVary: true })) || fetch(request)))
})
