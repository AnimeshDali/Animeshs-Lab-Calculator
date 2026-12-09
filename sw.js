/* Service worker: makes the calculator work with no connection, and lets a
   phone install it to the home screen.

   Bump VERSION whenever index.html changes. Old caches are deleted on
   activate, so a stale page cannot survive an update.

   Two strategies, chosen by what goes wrong when each is stale:

     navigation  network first. The page is the whole app, so serving a cached
                 copy when the network is fine would pin people to an old
                 version until the cache happened to be cleared. Falls back to
                 the cache when offline, which is the point of the worker.
     everything  cache first. Icons, the manifest and the Google Fonts files
       else      are immutable in practice and fetching them again only costs
                 time. New ones are added to the runtime cache as they appear.

   Font files come from a different origin and answer opaquely, so their status
   is 0 and cannot be inspected. They are cached anyway: an opaque response is
   still replayable, and the page is readable without them regardless. */

const VERSION = 'labcalc-v1';
const SHELL = VERSION + '-shell';
const RUNTIME = VERSION + '-runtime';

const SHELL_FILES = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-32.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(SHELL)
      // addAll fails the whole install if any single file 404s, which would
      // leave no worker at all. Each file is added on its own instead.
      .then(cache => Promise.all(
        SHELL_FILES.map(url => cache.add(url).catch(() => null))
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(names => Promise.all(
        names.filter(n => n !== SHELL && n !== RUNTIME).map(n => caches.delete(n))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then(response => {
          const copy = response.clone();
          caches.open(SHELL).then(cache => cache.put('./index.html', copy));
          return response;
        })
        .catch(() => caches.match('./index.html', { ignoreSearch: true })
          .then(hit => hit || caches.match('./')))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(hit => {
      if (hit) return hit;
      return fetch(request).then(response => {
        // response.ok is false for an opaque cross-origin reply; cache those
        // too, since that is how the web fonts arrive.
        if (response && (response.ok || response.type === 'opaque')) {
          const copy = response.clone();
          caches.open(RUNTIME).then(cache => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});
