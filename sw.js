// Keeps the app opening without internet. Bump CACHE when fonts, icons or the Python engine change.
const CACHE = 'python-lessons-v3';
const FILES = ['./', './lessons.js', './app.js', './traces.js', './extras.js', './extras.css', './skulpt.min.js', './skulpt-stdlib.js', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png', './fonts/familjen.woff2'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))); });
// Only clear this app's old caches. The other apps on github.io share the same storage.
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('python-lessons-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url);
  if (q.method !== 'GET' || u.origin !== location.origin) return; // GitHub calls are never cached
  const key = q.mode === 'navigate' ? './' : q;
  const saved = () => caches.open(CACHE).then(c => c.match(key, { ignoreSearch: true }));
  const net = () => fetch(q.mode === 'navigate' ? q.url : q, { cache: 'no-cache' }).then(async r => { if (r.ok && !r.redirected) await (await caches.open(CACHE)).put(key, r.clone()); return r; });
  if (/(woff2|png|skulpt[^/]*\.js)$/.test(u.pathname)) return e.respondWith(saved().then(r => r || net()));
  // Newest version first, saved copy if the connection is slow or gone
  const n = net(); e.waitUntil(n.catch(() => {}));
  e.respondWith(Promise.race([n.catch(() => null), new Promise(r => setTimeout(r, 3000, null))]).then(async r => r || await saved() || n));
});
