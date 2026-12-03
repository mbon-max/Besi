// Service Worker der Besichtigungs-App.
// Legt die App beim ersten Laden vollständig im Cache ab; danach startet sie ohne Internet.
// WICHTIG: Bei jeder neuen Version die Zeile CACHE hochzählen, sonst bekommt die
// installierte App das Update nicht. Die Fotos liegen NICHT im Cache, sondern in der
// Datenbank der App – ein Update lässt sie unberührt.
const CACHE = 'besichtigung-test-v2.0.1';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  // cache:'reload' umgeht den Browser-Cache, damit wirklich die neuen Dateien geladen werden
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ASSETS.map(u => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  // eigene alte Versionen löschen; andere Seiten unter mbon-max.github.io nicht anfassen
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('besichtigung-test-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Nur im EIGENEN Cache suchen – nie in Caches älterer Versionen
const fromCache = req => caches.open(CACHE).then(c => c.match(req, { ignoreSearch: true }));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;
  // Seitenaufrufe immer aus dem Cache bedienen (schneller Start, auch im Keller ohne Netz)
  if (req.mode === 'navigate') {
    e.respondWith(
      fromCache('./index.html')
        .then(hit => hit || fetch(req))
        .catch(() => fromCache('./index.html'))
    );
    return;
  }
  e.respondWith(
    fromCache(req).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        if (res.ok && ASSETS.some(a => url.pathname.endsWith(a.replace('./', '/')))) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy));
        }
        return res;
      });
    })
  );
});
