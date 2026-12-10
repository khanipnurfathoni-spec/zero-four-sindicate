const C='z4-v1',F=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png'];
const PDF='https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(async c=>{await c.addAll(F);await c.add(new Request(PDF,{mode:'no-cors'})).catch(()=>{});self.skipWaiting()})));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET')return;
 e.respondWith(fetch(e.request).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
