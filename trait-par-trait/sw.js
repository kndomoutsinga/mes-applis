const CACHE="trait-par-trait-v3";
const FILES=["./","./index.html","./manifest.webmanifest","./icon-180.png","./icon-192.png","./icon-512.png","./fonts/fraunces-latin-600-normal.woff2","./fonts/fraunces-latin-400-italic.woff2","./fonts/caveat-latin-600-normal.woff2","./fonts/nunito-latin-500-normal.woff2","./fonts/nunito-latin-700-normal.woff2"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))));self.clients.claim()});
const put=(r,res)=>{if(res&&res.ok){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res};
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
  if(e.request.mode==="navigate"){e.respondWith(Promise.race([fetch(e.request).then(res=>put(e.request,res)),new Promise((_,rej)=>setTimeout(rej,3500))]).catch(()=>caches.match(e.request).then(h=>h||caches.match("./index.html"))));return}
  e.respondWith(caches.match(e.request).then(hit=>{const net=fetch(e.request).then(res=>put(e.request,res)).catch(()=>hit);return hit||net}))});
