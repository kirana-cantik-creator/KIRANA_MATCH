const V='kirana-v4';
self.oninstall=e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(['./','index.html'])))};
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('kirana')&&x!=V).map(x=>caches.delete(x)))).then(()=>clients.claim()));
// Jaringan dulu agar pembaruan langsung masuk, cache saat offline
self.onfetch=e=>{if(e.request.method!='GET'||!e.request.url.startsWith(location.origin))return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request)))};
