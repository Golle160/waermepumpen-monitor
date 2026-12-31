const CACHE='wp-monitor-v4-15';
const FILES=['./','./index.html','./manifest.webmanifest','./assets/zauberwald.jpg','./assets/sonnenwald.jpg','./assets/regenwald.jpg','./assets/wuestensonne.jpg','./assets/duenengewitter.jpg','./assets/nebelwald.jpg','./assets/lavendelfeld.jpg','./assets/meereswelle.jpg','./icons/icon-192.png','./icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('wp-monitor-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request)))});
