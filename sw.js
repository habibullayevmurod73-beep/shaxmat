// Internet bo‘lsa yangi versiyani oladi, bo‘lmasa saqlangan nusxani ochadi
const NAME = 'shaxmat-ustozi-2', FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'], ENGINE = ['stockfish-19-lite-single.js', 'stockfish-19-lite-single.wasm'];
self.addEventListener('install', e => { e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('shaxmat-ustozi-') && x !== NAME).map(x => caches.delete(x)))).then(() => self.clients.claim()).then(() => { caches.open(NAME).then(c => c.addAll(ENGINE)).catch(() => {}); })); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const save = r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(NAME).then(x => x.put(e.request, c))); } return r; };
  if (ENGINE.some(f => e.request.url.endsWith(f))) { e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(save))); return; } // dvigatel nomi versiyali: saqlangani yetarli
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(save).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
