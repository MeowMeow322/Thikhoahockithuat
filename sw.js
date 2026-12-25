const CACHE = 'mindart-v119';
const CORE = ['./', './index.html', './wasm_status.js', './lanterns_sheet_data.js', './lanterns-sheet.jpg', './bg-calm-dark.jpg', './bg-calm-light.jpg', './manifest.webmanifest', './favicon.png', './icon-192.png', './icon-512.png'];
const SKIP = /youtube\.com|youtu\.be|googlevideo\.com|ytimg\.com|cloudfront\.net|\/sounds\/|\.(mp3|mp4)(\?|$)|mandalas_data\.js(\?|$)/;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k !== 'mindart-sounds').map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith('http') || SKIP.test(r.url)) return;
  if (r.mode === 'navigate') {
    e.respondWith(fetch(r).then((res) => {
      if (res && res.ok) caches.open(CACHE).then((c) => c.put(r, res.clone())).catch(() => {});
      return res;
    }).catch(() => caches.open(CACHE).then(async (c) => (await c.match(r, { ignoreSearch: true })) || c.match('./index.html'))));
    return;
  }
  e.respondWith(caches.open(CACHE).then(async (cache) => {
    const hit = await cache.match(r);
    const net = fetch(r).then((res) => {
      if (res && (res.ok || res.type === 'opaque') && res.status !== 206) cache.put(r, res.clone()).catch(() => {});
      return res;
    }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    return (await net) || Response.error();
  }));
});
