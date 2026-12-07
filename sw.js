const CACHE='lua-xanh-mobile-23-1';
const ASSETS=['./','./index.html','./manifest.json','./icon192.png','./icon512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('lua-xanh-mobile-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
 e.respondWith(caches.open(CACHE).then(async c=>{
 const hit=await c.match(e.request);
 if(hit)return hit;
 try{return await fetch(e.request)}catch(err){if(e.request.mode==='navigate')return await c.match('./index.html');throw err}
 }));
});