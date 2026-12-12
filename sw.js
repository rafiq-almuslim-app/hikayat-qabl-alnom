const CACHE = 'hikayat-v3';
const ASSETS = ['./', './index.html', './s1a.b64', './s1b.b64', './s2a.b64', './s2b.b64', './s2c.b64', './s3a.b64', './s3b.b64', './art4.b64', './t4a.b64', './t4b.b64', './art5.b64', './t5a.b64', './t5b.b64', './art6.b64', './t6a.b64', './t6b.b64', './art7.b64', './t7a.b64', './t7b.b64', './art8.b64', './t8a.b64', './t8b.b64', './art9.b64', './t9a.b64', './t9b.b64', './art10.b64', './t10a.b64', './t10b.b64', './art11.b64', './t11a.b64', './t11b.b64', './art12.b64', './t12a.b64', './t12b.b64', './art13.b64', './t13a.b64', './t13b.b64', './art14.b64', './t14a.b64', './t14b.b64', './art15.b64', './t15a.b64', './t15b.b64', './art16.b64', './t16a.b64', './t16b.b64', './art17.b64', './t17a.b64', './t17b.b64', './art18.b64', './t18a.b64', './t18b.b64', './art19.b64', './t19a.b64', './t19b.b64', './art20.b64', './t20a.b64', './t20b.b64', './art21.b64', './t21a.b64', './t21b.b64', './art22.b64', './t22a.b64', './t22b.b64', './art23.b64', './t23a.b64', './t23b.b64', './art24.b64', './t24a.b64', './art25.b64', './t25a.b64', './t25b.b64', './art26.b64', './t26a.b64', './t26b.b64', './art27.b64', './t27a.b64', './t27b.b64', './art28.b64', './t28a.b64', './t28b.b64', './art29.b64', './t29a.b64', './t29b.b64', './art30.b64', './t30a.b64', './t30b.b64'];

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
