// Naikkan angka versi setiap kali mengubah file game.
const VERSI = 'edy-vertigo-v1';
const FILE = [
  './', 'index.html', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png', 'icons/favicon-32.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI).then(c => c.addAll(FILE)).then(() => self.skipWaiting()));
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

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (req.mode === 'navigate') {
    // halaman: coba internet dulu biar update cepat masuk, offline pakai cache
    e.respondWith(
      fetch(req).then(r => simpan(req, r))
        .catch(async () => (await caches.match(req)) || caches.match('index.html'))
    );
    return;
  }
  // lainnya (ikon, font): cache dulu
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => simpan(req, r))));
});
