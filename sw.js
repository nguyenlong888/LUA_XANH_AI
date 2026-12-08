const CACHE='lua-xanh-mobile-negative-gate-20261208-v5';
const ASSETS=['./','./index.html','./manifest.json','./icon192.png','./icon512.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await c.addAll(ASSETS.map(a=>new Request(a,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys()) if(k.startsWith('lua-xanh-mobile-')&&k!==CACHE) await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const r=e.request;
 if(r.method!=='GET'||new URL(r.url).origin!==self.location.origin)return;
 if(r.mode!=='navigate'&&!ASSETS.some(a=>new URL(a,self.registration.scope).href===r.url))return;
 e.respondWith((async()=>{
 const c=await caches.open(CACHE);
 try{
 const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),3500);
 let res;try{res=await fetch(r,{cache:'no-cache',signal:controller.signal});}finally{clearTimeout(timer);}
 if(res.ok){await c.put(r,res.clone());return res;}
 }catch(err){}
 const hit=await c.match(r);
 if(hit)return hit;
 if(r.mode==='navigate'){const fallback=await c.match('./index.html');if(fallback)return fallback;}
 return new Response('Offline',{status:503});
 })());
});
