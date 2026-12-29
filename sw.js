const APP='darbi-v3',MAP='darbi-map-v3';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(APP).then(c=>c.addAll(['./','index.html'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==APP&&k!==MAP).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{
 const tile=e.request.url.startsWith('https://tile.openstreetmap.org/')||e.request.url.startsWith('https://server.arcgisonline.com/');
 e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{
  if(r.ok||r.type==='opaque'){const copy=r.clone();caches.open(tile?MAP:APP).then(c=>c.put(e.request,copy))}
  return r})));
});
