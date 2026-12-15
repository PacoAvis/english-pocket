// Bump VERSION whenever any published asset changes.
const VERSION = '3.1.0';
const PREFIX = 'english-pocket:' + self.registration.scope + ':';
const CACHE = PREFIX + VERSION;
const ASSETS = ['index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','english_pocket_100_tarjetas.json','english_pocket_80_viajes.json'].map(p=>new URL(p,self.registration.scope).href);
const INDEX = ASSETS[0];
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys()) if(name.startsWith(PREFIX)&&name!==CACHE) await caches.delete(name);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 const url=new URL(event.request.url), scope=new URL(self.registration.scope);
 if(url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 if(event.request.mode==='navigate'&&(url.pathname===scope.pathname||url.pathname===new URL(INDEX).pathname)){
  event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(INDEX))||fetch(event.request)})());return;
 }
 if(!ASSETS.includes(url.href))return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(event.request))||fetch(event.request)})());
});
