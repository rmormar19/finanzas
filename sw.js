/* Ahorra+: abre sin internet. Los datos viven en el teléfono, nunca acá. */
const V='finanzas-29',BASE=['./','./index.html','./manifest.webmanifest','./ahorra-180.png','./ahorra-192.png','./ahorra-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(BASE.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('finanzas-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;const q=r.mode==='navigate'?'./index.html':r;
 e.respondWith(caches.open(V).then(async c=>{const g=await c.match(q,{ignoreSearch:true}),n=fetch(q,{cache:'no-cache'}).then(x=>{if(x.ok)c.put(q,x.clone());return x});if(g){e.waitUntil(n.catch(()=>{}));return g}return n}))});
