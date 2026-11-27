const C='tijarati-v10';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','./manifest.json','./apple-touch-icon.png','./icon-192.png','./icon-512.png'])));self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const url=new URL(e.request.url);
  if(url.searchParams.has('check'))return; // فحص التحديث يروح للنت مباشرة
  const isPage=e.request.mode==='navigate';
  e.respondWith(
    fetch(e.request,{cache:'no-store'}).then(r=>{
      if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(isPage?'./':e.request,cp));}
      return r;
    }).catch(()=>caches.match(isPage?'./':e.request).then(r=>r||caches.match('./')))
  );
});
