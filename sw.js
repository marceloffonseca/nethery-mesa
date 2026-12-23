/* Nethery — cache para uso offline. Busca primeiro na rede (pega as atualizações) e usa o cache sem internet. */
const CACHE = 'nethery-v45';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png', './icon-32.png', './icon-64.png', './brand-128.webp'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url); if (u.origin !== location.origin) return;
  if (/\/(figs(4k)?|livro)\//.test(u.pathname)) { // modelos em alta resolução: do cache primeiro (não mudam), guardados para usar sem internet
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(x => { if (x && x.ok) { const cp = x.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); } return x; }))); return;
  }
  e.respondWith(fetch(e.request).then(r => { if (r && r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); } return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
