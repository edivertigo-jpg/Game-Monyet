// Naikkan angka versi setiap kali mengubah file game.
const VERSI = 'edy-vertigo-v6';
const FILE = [
  './', 'index.html', 'manifest.webmanifest',
  'icon-192.png', 'icon-512.png', 'icon-maskable-512.png',
  'apple-touch-icon.png', 'favicon-32.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI).then(c => c.addAll(FILE.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(k => Promise.all(k.filter(n => n.startsWith('edy-vertigo-') && n !== VERSI).map(n => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

async function simpan(req, res) {
  if (res.ok || res.type === 'opaque') {
    const c = await caches.open(VERSI);
    await c.put(req, res.clone());
  }
  return res;
}

// Selalu ambil versi terbaru dari internet. Cache hanya dipakai saat offline.
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const lokal = new URL(req.url).origin === self.location.origin;
  e.respondWith(
    fetch(lokal ? new Request(req.url, { cache: 'no-store' }) : req)
      .then(r => simpan(req, r))
      .catch(async () =>
        (await caches.match(req, { ignoreSearch: true })) ||
        (req.mode === 'navigate' ? caches.match('index.html') : Response.error()))
  );
});
