const scope = self.registration.scope;
const C = 'manabi-network-first-v278:' + scope;
const index = new URL('index.html', scope).href;
self.addEventListener('install', e => e.waitUntil((async()=>{const c=await caches.open(C);await c.addAll(["assets/ribbon-magic-cheer.webp", "assets/ribbon-magic-excited.webp", "assets/ribbon-magic-hug.webp", "assets/ribbon-magic-joy.webp", "assets/ribbon-magic-resolve.webp", "assets/ribbon-magic-sad.webp", "assets/ribbon-magic-sad-strong.webp", "assets/ribbon-magic-shy.webp", "assets/ribbon-magic-smile.webp", "assets/ribbon-magic-surprise.webp", "assets/ribbon-magic-surprise-strong.webp", "assets/ribbon-magic-think.webp", "assets/ribbon-magic-wink.webp", "assets/ribbon-magic-worried.webp"].concat(["engine/hm-hide.js","engine/hm-mity-life.js","assets/mity-normal.webp","assets/mity-sleep.webp","assets/mity-wink.webp","assets/mity-excited.webp","assets/mity-magic.webp","assets/mity-determined.webp","engine/hm-ribbon-expression.js","engine/hm-music.js","assets/mity-worried.webp","assets/mity-sad.webp","assets/mity-surprised.webp","assets/mity-happy.webp","assets/bg-castle-night.webp","engine/hm-audio.js","engine/hm-room-guests.js","assets/ch-flare-smile.webp","assets/ch-flare-normal.webp","assets/ch-eclipse.webp","assets/ch-flora-normal.webp","engine/hm-display.js","engine/hm-keepsakes.js","engine/hm-letters.js","engine/hm-visits.js","engine/hm-routine.js","assets/bg-ball.webp", "assets/cg-flare-magic.webp", "assets/cg-flora-magic.webp", "assets/ch-flare.webp", "assets/ch-flora.webp", "assets/cg-eclipse.webp", "assets/bg-forest.webp"]) .concat(["engine/hm-map.js","engine/hm-friend-story.js","assets/ch-ribbon-magic.webp", "assets/ch-ribbon-casual.webp", "assets/ch-aqua.webp", "assets/ch-ribbon-casual-pose.webp", "assets/ch-aqua-magic.webp","data/adventures.js","engine/hm-adventure.js","engine/hm-adventure-ui.js","engine/hm-home.js", "engine/hm-home-ui.js", "data/campaign.js", "data/kingdom.js", "engine/hm-kingdom.js", "engine/hm-kingdom-ui.js", "engine/hm-life.js", "engine/hm-core.js", "engine/hm-ui.js", "engine/hm.css", "assets/art-2961c42b290963fe.webp", "assets/art-73d5ae88db8fec13.webp", "assets/art-767713cb429aa6ab.jpg", "assets/art-97017aabefde476d.webp", "assets/art-a34ce84d5428dfae.jpg", "assets/art-ce789cfdde43a078.webp", "assets/art-d89a105ccf65a107.webp", "assets/art-e09316c4efec9c84.webp", "assets/art-f1de612993bda6ed.jpg", "assets/art-f681ffbdc0cfa96e.jpg", "assets/magic-library.webp", "assets/ribbon-room.webp", "assets/royal-garden.webp", "engine/garden-system.js", "engine/bouquet-system.js", "engine/companion-system.js", "engine/exploration-system.js", "engine/part-00.js", "engine/part-01.js", "engine/part-02.js", "engine/part-03.js", "engine/part-04.js", "engine/part-05.js", "engine/part-06.js", "engine/part-07.js", "engine/part-08.js", "engine/part-09.js", "engine/part-10.js", "engine/part-11.js", "engine/part-12.js", "engine/part-13.js", "engine/part-14.js", "engine/part-15.js", "engine/part-16.js", "engine/part-17.js", "engine/part-18.js", "engine/part-19.js", "engine/part-20.js", "engine/scene-system.js", "icon.svg", "index.html", "manifest.webmanifest"]).map(x=>new Request(new URL(x,scope),{cache:'reload'})));await self.skipWaiting();})()));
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
