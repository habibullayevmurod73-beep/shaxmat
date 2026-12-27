// Internet bo‘lsa yangi versiyani oladi, bo‘lmasa yoki juda sekin bo‘lsa saqlangan nusxani ochadi
const NAME = 'shaxmat-ustozi-2', FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'], ENGINE = ['stockfish-19-lite-single.js', 'stockfish-19-lite-single.wasm'], WAIT = 4000;
self.addEventListener('install', e => { e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('shaxmat-ustozi-') && x !== NAME).map(x => caches.delete(x)))).then(() => self.clients.claim()).then(() => { caches.open(NAME).then(async c => { for (const f of ENGINE) if (!await c.match(f)) await c.add(f); }).catch(() => {}); })); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const key = e.request.url.split(/[?#]/)[0], engine = ENGINE.some(f => key.endsWith(f)), box = caches.open(NAME); // «?v=» qo‘shilgan manzillar bitta nusxada saqlanadi
  const net = () => { const p = fetch(e.request, engine ? undefined : { cache: 'no-cache' }).then(async r => { if (r.ok) { const c = r.clone(); await (await box).put(key, c).catch(() => {}); } return r; }); e.waitUntil(p.then(() => {}, () => {})); return p; };
  if (engine) { e.respondWith(box.then(c => c.match(key)).then(r => r || fetch(e.request).then(x => { if (x.ok) { const c = x.clone(); e.waitUntil(box.then(b => b.put(key, c)).catch(() => {})); } return x; }))); return; } // dvigatel nomi versiyali: saqlangani yetarli
  const p = net();
  e.respondWith((async () => { const c = await box, hit = await c.match(key) || (e.request.mode === 'navigate' ? await c.match('index.html') : null); if (!hit) return p; return Promise.race([p.catch(() => hit), new Promise(r => setTimeout(() => r(hit), WAIT))]); })());
});
