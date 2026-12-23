// Always try the internet first, so GitHub updates appear; use the saved copy only when offline.
const CACHE='fcc-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;const key=r.mode==='navigate'?'./index.html':r;
e.respondWith(fetch(r).then(res=>{if(res.ok){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(key,copy)))}return res}).catch(async()=>(await caches.match(key))||Response.error()))});
