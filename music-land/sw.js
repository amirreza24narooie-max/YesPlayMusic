const CACHE = 'ml-shell-v16';
const ASSETS = ['./', 'index.html', 'style.css?v=16', 'app.js?v=16', 'data.js?v=16', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    // network-first for pages: always fresh HTML, cache only as offline fallback
    e.respondWith(
      fetch(e.request).then(res => {
        const cp = res.clone();
        caches.open(CACHE).then(c => c.put('index.html', cp));
        return res;
      }).catch(() => caches.match('index.html'))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request.url).then(hit => hit || fetch(e.request.url).then(res => {
      const cp = res.clone();
      caches.open(CACHE).then(c => c.put(e.request.url, cp));
      return res;
    }).catch(() => caches.match('index.html')))
  );
});
