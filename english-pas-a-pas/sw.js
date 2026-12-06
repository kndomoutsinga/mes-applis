const CACHE="english-v7";
const FILES=["./","./index.html","./manifest.webmanifest","./icon-192.png","./icon-512.png","./icon-180.png","./audio-map.json"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&!k.startsWith("audio-")).map(k=>caches.delete(k)))));self.clients.claim()});
const put=(r,res)=>{if(res&&(res.ok||res.type==="opaque")){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res};
self.addEventListener("fetch",e=>{if(e.request.method!=="GET")return;
  if(e.request.mode==="navigate"){e.respondWith(Promise.race([fetch(e.request).then(res=>put(e.request,res)),new Promise((_,rej)=>setTimeout(rej,3500))]).catch(()=>caches.match(e.request).then(h=>h||caches.match("./index.html"))));return}
  e.respondWith(caches.match(e.request).then(hit=>{const net=fetch(e.request).then(res=>{if(res&&(res.ok||res.type==="opaque")){const cp=res.clone();caches.open(CACHE).then(c=>c.put(e.request,cp))}return res}).catch(()=>hit);return hit||net}))});
