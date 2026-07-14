/* Informe Diario de Obra — offline */
const CACHE = "idc-v1";
const ASSETS = ["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png",
  "./vendor/xlsx.full.min.js","./vendor/jspdf.umd.min.js"];
self.addEventListener("install", e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting()));
});
self.addEventListener("activate", e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener("fetch", e=>{
  if(e.request.method!=="GET") return;
  e.respondWith(
    caches.match(e.request).then(r=> r || fetch(e.request).then(resp=>{
      const copy=resp.clone();
      caches.open(CACHE).then(c=>{ try{ c.put(e.request, copy); }catch(err){} });
      return resp;
    }).catch(()=>caches.match("./index.html")))
  );
});