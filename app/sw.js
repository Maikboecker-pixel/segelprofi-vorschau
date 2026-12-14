/* Offline: App-Hülle, Wissen und PDFs aus dem Cache. Wetter, Karten und Webcams brauchen Netz. */
const C = 'segelprofi-app-v12';
const DATEIEN = ['./', 'index.html', 'css/app.css', 'js/app.js', 'js/wissen.js', 'js/lichter.js', 'js/piktos.js', 'js/funk.js', 'img/funk.webp', 'js/revier.js', 'js/planer.js', 'js/charter-adapter.js', 'js/restaurants.js', 'js/google-places.js', 'js/gutschein.js', 'img/segelprofi-logo.png', 'icon.svg', 'img/icons/apple-touch-icon.png', 'img/icons/icon-192.png', 'img/icons/icon-512.png', 'manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(DATEIEN)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => {
    if (r.ok && r.status === 200) { const k = r.clone(); caches.open(C).then(c => c.put(e.request, k)).catch(() => {}); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
