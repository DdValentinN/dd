/* Hors ligne : tout est gardé sur le téléphone ; changer V à chaque mise à jour. */
const V='seche-11',F=['./','index.html','style.css','hanken.woff2','icons.js','plan.js','app.js','pwa.js','manifest.webmanifest','build-180.png','build-192.png','fond.jpg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>Promise.all(F.map(f=>fetch(f+'?v='+V,{cache:'reload'}).then(r=>{if(!r.ok)throw f;return c.put(f,r)})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('seche-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
