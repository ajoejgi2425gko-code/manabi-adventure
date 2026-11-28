const scope = self.registration.scope;
const C = 'manabi-network-first-v1:' + scope;
const index = new URL('index.html', scope).href;
self.addEventListener('install', e => e.waitUntil(self.skipWaiting()));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || !r.url.startsWith(scope)) return;
  e.respondWith((async () => {
    const cache = await caches.open(C);
    try {
      const response = await fetch(r, {cache:'no-cache'});
      if (response.ok && response.type === 'basic') {
        try { await cache.put(r, response.clone());
          if (r.mode === 'navigate' && [scope,index].includes(new URL(r.url).origin + new URL(r.url).pathname)) await cache.put(index,response.clone());
        } catch (_) { /* Network response remains usable. */ }
      }
      if (response.status < 500) return response;
      const fallback = await cache.match(r) || (r.mode === 'navigate' ? await cache.match(index) : undefined);
      return fallback || response;
    } catch (_) {
      return await cache.match(r) || (r.mode === 'navigate' ? await cache.match(index) : undefined) || new Response('オフラインです。オンラインで一度アプリを開いてください。',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}});
    }
  })());
});
