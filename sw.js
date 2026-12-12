const C='ep-v1';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
const net=fetch(r).then(async x=>{if(x.ok)await(await caches.open(C)).put(r,x.clone());return x});
e.waitUntil(net.catch(()=>{}));
e.respondWith(caches.match(r,{ignoreSearch:r.mode=='navigate'}).then(c=>c||net))});
