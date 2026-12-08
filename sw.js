// Calque V1 — service worker : fonctionnement hors ligne + réception des fichiers partagés
const CACHE = 'calque-38686e7690';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png'];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k !== 'calque-share').map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method === 'POST' && u.pathname.endsWith('/share-target')) {
    e.respondWith((async () => {
      try {
        const fd = await e.request.formData();
        const f = fd.get('file');
        if (f && f.size) {
          const c = await caches.open('calque-share');
          await c.put(new URL('./shared-file', self.registration.scope).href, new Response(f, {
            headers: { 'X-Name': encodeURIComponent(f.name || 'Document'), 'Content-Type': f.type || 'application/octet-stream' }
          }));
        }
      } catch (err) { /* on ouvre l'app quand même */ }
      return Response.redirect(new URL('./?shared=1', self.registration.scope).href, 303);
    })());
    return;
  }
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  // Page de l'application : réseau d'abord (toujours la dernière version en ligne), cache hors ligne
  const scopePath = new URL(self.registration.scope).pathname;
  if (e.request.mode === 'navigate' || u.pathname === scopePath || u.pathname.endsWith('/index.html')) {
    const key = new URL('./index.html', self.registration.scope).href;
    e.respondWith(
      fetch(new Request(key, { cache: 'no-cache', credentials: 'same-origin' })).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(key, copy)); }
        return res;
      }).catch(() => caches.match(key).then((hit) => hit || caches.match(new URL('./', self.registration.scope).href)))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((hit) => hit || fetch(e.request).then((res) => {
      if (res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match(new URL('./index.html', self.registration.scope).href)))
  );
});
