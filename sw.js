// Kağaner bildirim sitesi · service worker: sayfa çevrim dışıyken de açılsın diye kabuğu saklar (giriş ve gönderimler her zaman ağdan)
const K = 'kaganer-1u0w5ul';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(K).then(c => c.addAll(['./', './manifest.webmanifest', './ikon-192.png', './ikon-512.png'])).catch(() => {})); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(L => Promise.all(L.filter(k => k !== K).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r).then(y => { if (y.ok) { const c = y.clone(); caches.open(K).then(x => x.put(r, c)).catch(() => {}); } return y; }).catch(() => caches.match(r).then(m => m || caches.match('./'))));
});
