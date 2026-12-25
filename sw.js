// guarda o site no aparelho para abrir sem internet; com internet, busca a versao nova
const N='cozinha-1',F=['./','index.html','three.min.js','manifest.webmanifest','icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(N).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=N).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method!='GET'||!(u.origin==location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type=='opaque'){const c=r.clone();caches.open(N).then(k=>k.put(e.request,c))}return r}).catch(async()=>await caches.match(e.request,{ignoreSearch:true})||(e.request.mode=='navigate'?caches.match('index.html'):Response.error())))});
