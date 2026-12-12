const CACHE = 'hikayat-v2';
const ASSETS = ['./', './index.html', './s1a.b64', './s1b.b64', './s2a.b64', './s2b.b64', './s2c.b64', './s3a.b64', './s3b.b64', './t4a.b64', './t4b.b64', './t5a.b64', './t5b.b64', './t6a.b64', './t6b.b64', './t7a.b64', './t7b.b64', './t8a.b64', './t8b.b64', './t9a.b64', './t9b.b64', './t10a.b64', './t10b.b64', './art4.b64', './art5.b64', './art6.b64', './art7.b64', './art8.b64', './art9.b64', './art10.b64'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(ASSETS);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  let url;
  try { url = new URL(req.url); } catch (_) { return; }
  if (url.origin !== location.origin) return;

  e.respondWith((async () => {
    const cached = await caches.match(req, { ignoreSearch: true });
    if (cached) {
      fetch(req).then(r => { if (r && r.ok) caches.open(CACHE).then(c => c.put(req, r.clone())); }).catch(() => {});
      return cached;
    }
    try {
      const r = await fetch(req);
      if (r && r.ok) caches.open(CACHE).then(c => c.put(req, r.clone()));
      return r;
    } catch (_) {
      const shell = await caches.match('./index.html');
      return shell || Response.error();
    }
  })());
});
