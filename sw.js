/* Offline support. Change VERSION on every update so devices fetch the new files (next time the app is opened). */
const VERSION = 'pma-1.6.2';
const FILES = ['./', 'index.html', 'app.js', 'content.js', 'chars.js', 'pics.js',
  'lib/ts-fsrs.umd.js', 'lib/hanzi-writer.min.js', 'lib/confetti.browser.js',
  'manifest.webmanifest', 'icons/apple-touch-icon.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png'];
const FONTS = 'pma-fonts';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== FONTS).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Lesson files: from the offline copy first
  if (url.origin === location.origin) {
    e.respondWith(caches.open(VERSION).then(async c => (await c.match(req, { ignoreSearch: true }))
      || (req.mode === 'navigate' && await c.match('index.html'))
      || fetch(req)));
    return;
  }
  // Web fonts: keep every piece that has been used, so they also work offline
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(FONTS).then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
  }
  // Everything else (the private sync with GitHub) always goes to the network and is never stored here
});
