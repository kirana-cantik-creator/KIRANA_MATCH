const V='kirana-v2',F=['./','index.html','manifest.json','config.js','extra.js','icon-192.png','icon-512.png','assets/images/home.jpg','assets/images/icon-art.jpg'];
self.oninstall=e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F)));
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=V).map(x=>caches.delete(x)))));
self.onfetch=e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
