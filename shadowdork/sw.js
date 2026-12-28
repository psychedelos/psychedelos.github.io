/* ShadowDork offline copy. Everything is served from the phone first; a new version installs whole in the background and is used at the next open.
   Only caches named shadowdork-* are ever touched: other apps share this site. */
const CACHE = 'shadowdork-v10';
const FILES = ['./', './index.html', './app.bin', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('shadowdork-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || (e.request.mode === 'navigate' ? caches.open(CACHE).then(c => c.match('./index.html')) : null)).then(r => r || fetch(e.request)));
});
