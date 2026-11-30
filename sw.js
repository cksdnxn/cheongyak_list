// 청약 요약 서비스워커: 화면은 캐시 우선(오프라인), 공고 목록은 네트워크 우선
const V = 'cheongyak-v2';
const CORE = ['./', './index.html', './notices.json', './manifest.webmanifest',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png',
  './notices/lh-20261119-seoul/'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const fresh = u.pathname.endsWith('notices.json') || u.pathname.endsWith('processed.json') || e.request.mode === 'navigate';
  if (fresh) {
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); return r; })
      .catch(() => caches.match(e.request, {ignoreSearch: true})));
  } else {
    e.respondWith(caches.match(e.request).then(m => m || fetch(e.request).then(r => {
      if (r.ok && u.origin === location.origin) { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); }
      return r;
    })));
  }
});
